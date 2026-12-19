import type { ServerResponse } from "node:http";
import {
  automaticPrefixModel,
  validToolInput,
  type VibeReview,
  type VibeStepKind,
  type VibeTurnPrefill,
} from "@t3tools/shared/vibePrefill";

const retry = Symbol("retry");
type Decision = string | null | typeof retry;

type Session = {
  view: VibeReview;
  abort: AbortController;
  resolve?: (text: Decision) => void;
  busy: boolean;
};
const sessions = new Map<string, Session>();
export const currentReview = (thread: string) => sessions.get(thread);
export const readReview = (thread: string) => sessions.get(thread)?.view ?? null;

function stop(s: Session) {
  s.view.stopped = true;
  s.view.pending = null;
  s.abort.abort();
  s.resolve?.(null);
  delete s.resolve;
}

export function startReview(thread: string, settings: VibeTurnPrefill) {
  const previous = sessions.get(thread);
  if (previous) stop(previous);
  sessions.delete(thread);
  if (settings.stepByStep)
    sessions.set(thread, {
      view: { pending: null, history: [], stopped: false },
      abort: new AbortController(),
      busy: false,
    });
}

export function decideReview(thread: string, id: unknown, action: unknown, edit: unknown) {
  const s = sessions.get(thread);
  const step = s?.view.pending;
  if (!s || !step || step.id !== id || !s.resolve) return "This step is no longer current.";
  if (action === "stop") {
    stop(s);
    return null;
  }
  if (action === "retry") {
    s.view.pending = null;
    s.resolve(retry);
    delete s.resolve;
    return null;
  }
  if (action !== "approve" && action !== "edit") return "Unknown decision.";
  const value = action === "edit" ? edit : step.text;
  if (typeof value !== "string" || !value.trim()) return "Enter a replacement.";
  if (step.tool && !validToolInput(value)) return "Arguments must be a JSON object.";
  s.view.history.push({
    kind: step.kind,
    number: step.number,
    tool: step.tool,
    edited: value !== step.text,
  });
  if (s.view.history.length > 100) s.view.history.shift();
  s.view.pending = null;
  s.resolve(value);
  delete s.resolve;
  return null;
}

function ask(s: Session, kind: VibeStepKind, text: string, tool: string | null = null, seed = "") {
  if (s.view.stopped || s.resolve) throw Error("Review unavailable");
  return new Promise<Decision>((resolve) => {
    s.resolve = resolve;
    s.view.pending = {
      id: crypto.randomUUID(),
      number: (s.view.history.at(-1)?.number ?? 0) + 1,
      kind,
      seed,
      tool,
      text,
    };
  });
}

type Part =
  | { type: "text"; text: string }
  | { type: "thinking"; thinking: { type: "text"; text: string }[] };
type Call = { id: string; type: "function"; function: { name: string; arguments: string } };
type Completion = {
  id: string;
  created: number;
  model: string;
  usage?: unknown;
  choices: [
    {
      finish_reason: string;
      message: { role: "assistant"; content: Part[] | string | null; tool_calls?: Call[] };
    },
  ];
};
type Input = {
  model: string;
  stream: boolean;
  stream_options?: unknown;
  messages: {
    role: string;
    content: unknown;
    prefix?: boolean;
    tool_calls?: Call[];
    tool_call_id?: string;
    name?: string;
  }[];
  tools?: { function: { name: string } }[];
};

const thinking = (text: string): Part => ({ type: "thinking", thinking: [{ type: "text", text }] });

type Prefix = { seed: string; opener: string; echoThought: boolean; echoReply: boolean };

function revisedRequest(input: Input, prefix: Prefix, value: string): Input {
  const messages = input.messages.slice();
  const native =
    messages.at(-1)?.prefix ||
    automaticPrefixModel(input.model) ||
    input.model === "mistral-medium-latest" ||
    input.model === "deepseek-v4-1-flash-1017";
  const content: Part[] = [thinking(value)];
  if (prefix.opener) content.push({ type: "text", text: prefix.opener });
  if (native) {
    if (messages.at(-1)?.prefix) messages.pop();
    messages.push({ role: "assistant", prefix: true, content });
  } else {
    // Same assistant/tool boundary as ordinary non-native prefill.
    if (prefix.seed || prefix.opener) messages.splice(-2);
    const id = "pre" + crypto.randomUUID().slice(0, 6);
    messages.push(
      {
        role: "assistant",
        content,
        tool_calls: [{ id, type: "function", function: { name: "think", arguments: "{}" } }],
      },
      { role: "tool", tool_call_id: id, name: "think", content: "" },
    );
  }
  return { ...input, messages };
}

async function reviewCompletion(
  s: Session,
  input: Input,
  prefix: Prefix,
  send: (body: Input) => Promise<Completion>,
) {
  const before = s.view.history.at(-1)?.number ?? 0;
  // A retry rejects the entire unexecuted batch. Only approved thoughts can be
  // replayed as an assistant prefix. Never carry over a pending tool call.
  function discardBatch() {
    s.view.history = s.view.history.filter(
      (item) => item.number <= before || item.kind === "thought",
    );
  }
  let replacement = "";
  generate: for (;;) {
    if (s.view.stopped) return null;
    const request = replacement ? revisedRequest(input, prefix, replacement) : input;
    const native = request.messages.at(-1)?.prefix;
    const result = await send(request);
    if (result.choices.length !== 1) throw Error("Expected one response");
    const message = result.choices[0].message;
    const parts = Array.isArray(message.content)
      ? message.content
      : message.content
        ? [{ type: "text" as const, text: message.content }]
        : [];
    const approved: Part[] = [];
    let opener = native ? prefix.opener : "";
    const approvedThought = () =>
      approved
        .flatMap((part) =>
          part.type === "thinking" ? part.thinking.map((chunk) => chunk.text) : [],
        )
        .join("");
    function retryGeneration() {
      const thought = approvedThought();
      if (thought && thought !== prefix.seed) replacement = thought;
      discardBatch();
    }
    let echo = native ? replacement || prefix.seed : "";
    for (const part of parts) {
      if (part.type === "text") {
        const seed = opener && part.text.startsWith(opener) ? opener : "";
        opener = "";
        const proposed = part.text.slice(seed.length);
        if (proposed.trim()) {
          const value = await ask(s, "response", proposed, null, seed);
          if (value === null) return null;
          if (value === retry) {
            retryGeneration();
            continue generate;
          }
          part.text = seed + value;
        }
        approved.push(part);
        continue;
      }
      if (part.type !== "thinking") throw Error("Unknown content block");
      let text = part.thinking
        .map((chunk) => {
          if (typeof chunk.text !== "string") throw Error("Invalid thought");
          return chunk.text;
        })
        .join("");
      if (echo && text.startsWith(echo)) {
        approved.push(thinking(echo));
        text = text.slice(echo.length);
        echo = "";
      }
      if (!text.trim()) continue;
      const value = await ask(s, "thought", text, null, replacement || prefix.seed);
      if (value === null) return null;
      if (value === retry) {
        retryGeneration();
        continue generate;
      }
      if (value !== text) {
        replacement = [
          ...approved
            .filter((p) => p.type === "thinking")
            .flatMap((p) => p.thinking.map((t) => t.text)),
          value,
        ].join("\n");
        discardBatch();
        continue generate;
      }
      approved.push(
        text === part.thinking.map((chunk) => chunk.text).join("") ? part : thinking(value),
      );
    }

    if (prefix.echoReply && prefix.opener) {
      const index = approved.findIndex((p) => p.type === "text");
      approved.splice(index < 0 ? approved.length : index, 0, {
        type: "text",
        text: prefix.opener,
      });
    }
    if (replacement && (!native || echo)) approved.unshift(thinking(replacement));
    else if (!replacement && prefix.echoThought && prefix.seed)
      approved.unshift(thinking(prefix.seed));
    const calls = message.tool_calls ?? [];
    for (const call of calls) {
      const fn = call.function;
      if (!fn.name || !input.tools?.some((t) => t.function.name === fn.name))
        throw Error("Undeclared tool");
      const raw = typeof fn.arguments === "string" ? fn.arguments : JSON.stringify(fn.arguments);
      const value = await ask(s, "tool", raw, fn.name);
      if (value === null) return null;
      if (value === retry) {
        retryGeneration();
        continue generate;
      }
      fn.arguments = value;
    }
    if (s.view.stopped) return null;

    message.content = approved;
    return result;
  }
}

function replyText(result: Completion) {
  const content = result.choices[0].message.content;
  return Array.isArray(content)
    ? content.flatMap((p) => (p.type === "text" ? [p.text] : [])).join("")
    : (content ?? "");
}

export async function serveReview(
  s: Session,
  url: URL,
  headers: Record<string, string | string[]>,
  body: Buffer,
  res: ServerResponse,
  prefix: Prefix,
) {
  if (s.busy) {
    res.writeHead(409);
    res.end("Another step is pending");
    return;
  }
  s.busy = true;
  const input: Input = JSON.parse(body.toString());

  const stream = input.stream;
  let upstreamEvents: string | undefined;
  let originalArgs: string[] = [];
  let originalText = "";
  const output = (value: unknown) => res.write("data: " + JSON.stringify(value) + "\n\n");
  const disconnect = () => {
    if (!res.writableEnded) stop(s);
  };
  res.once("close", disconnect);
  if (stream)
    res.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-cache" });
  const heartbeat = stream ? setInterval(() => res.write(": waiting\n\n"), 5000) : null;
  try {
    const result = await reviewCompletion(s, input, prefix, async (request) => {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          ...Object.fromEntries(Object.entries(headers).map(([k, v]) => [k, String(v)])),
        },
        body: JSON.stringify(request),
        signal: s.abort.signal,
        redirect: "error",
      });
      if (!response.ok) throw Error("Mistral HTTP " + response.status);
      // Keep only the latest attempt. A rejected thought invalidates its entire stream.
      upstreamEvents = undefined;
      if (!response.headers.get("content-type")?.includes("text/event-stream")) {
        return (await response.json()) as Completion;
      }
      upstreamEvents = await response.text();
      const parsed = collectStream(upstreamEvents);
      originalText = replyText(parsed);
      originalArgs =
        parsed.choices[0].message.tool_calls?.map((call) => call.function.arguments) ?? [];
      return parsed;
    });
    if (res.destroyed) return;
    if (
      stream &&
      result &&
      upstreamEvents &&
      replyText(result) === originalText &&
      !prefix.echoThought &&
      !prefix.echoReply
    ) {
      const edits = new Map<number, string>();
      result.choices[0].message.tool_calls?.forEach((call, index) => {
        if (call.function.arguments !== originalArgs[index])
          edits.set(index, call.function.arguments);
      });
      res.end(edits.size ? replaceToolArguments(upstreamEvents, edits) : upstreamEvents);
      return;
    }
    const data: Completion = result ?? {
      id: crypto.randomUUID(),
      model: input.model,
      created: Math.floor(Date.now() / 1000),
      choices: [
        {
          finish_reason: "stop",
          message: { role: "assistant", content: "Stopped during review." },
        },
      ],
    };
    const { id, model, created, usage } = data;
    const { message, finish_reason } = data.choices[0];
    if (!stream) {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ ...data, choices: [{ index: 0, message, finish_reason }] }));
      return;
    }
    const base = { id, model, created, object: "chat.completion.chunk" };
    const delta = (value: unknown) =>
      output({ ...base, choices: [{ index: 0, delta: value, finish_reason: null }] });
    delta({ role: "assistant", content: "" });
    if (Array.isArray(message.content)) {
      for (const part of message.content)
        delta({ content: part.type === "text" ? part.text : [part] });
    } else if (message.content) delta({ content: message.content });
    if (message.tool_calls?.length)
      delta({ tool_calls: message.tool_calls.map((call, index) => ({ ...call, index })) });
    output({ ...base, usage, choices: [{ index: 0, delta: {}, finish_reason }] });
    res.end("data: [DONE]\n\n");
  } catch (error) {
    if (res.destroyed) return;
    const message =
      error instanceof Error && /^Mistral HTTP \d+$/.test(error.message)
        ? error.message
        : "Step review interrupted";
    if (stream) {
      output({ error: { message } });
      res.end();
    } else {
      res.writeHead(502);
      res.end(message);
    }
  } finally {
    if (heartbeat) clearInterval(heartbeat);
    res.off("close", disconnect);
    s.busy = false;
  }
}

// Preserve the normal upstream stream and its options. Hold all deltas until
// review so even a partially streamed tool call cannot reach the executor.
// Only edit the argument fragments for the selected call. Preserve provider
// framing, thinking metadata and the relative order of text and tool deltas.
function replaceToolArguments(raw: string, edits: Map<number, string>) {
  const started = new Set<number>();
  return raw.replace(/^data:([^\r\n]*)/gm, (line, data: string) => {
    if (!data.trim() || data.trim() === "[DONE]") return line;
    const frame = JSON.parse(data);
    let changed = false;
    for (const chunk of frame.choices[0]?.delta?.tool_calls ?? []) {
      const index = chunk.index ?? 0;
      const value = edits.get(index);
      if (value === undefined || !chunk.function) continue;
      chunk.function.arguments = started.has(index) ? "" : value;
      started.add(index);
      changed = true;
    }
    return changed ? "data: " + JSON.stringify(frame) : line;
  });
}

function collectStream(raw: string): Completion {
  const content: Part[] = [];
  const calls: Call[] = [];
  const result: Completion = {
    id: "",
    created: 0,
    model: "",
    choices: [{ finish_reason: "", message: { role: "assistant", content } }],
  };
  const choice = result.choices[0];
  let done = false;
  for (const line of raw.split(/\r\n|[\r\n]/)) {
    if (!line.startsWith("data:")) continue;
    const data = line.slice(5).trim();
    if (done) throw Error("Unexpected data after stream end");
    if (data === "[DONE]") {
      done = true;
      continue;
    }
    const frame = JSON.parse(data);
    if (frame.error || !Array.isArray(frame.choices) || frame.choices.length > 1)
      throw Error("Invalid response");
    result.id ||= frame.id;
    result.model ||= frame.model;
    result.created ||= frame.created;
    if (frame.usage) result.usage = frame.usage;
    const item = frame.choices[0];
    if (!item) continue;
    if (item.index && item.index !== 0) throw Error("Unexpected choice");
    if (item.finish_reason) choice.finish_reason = item.finish_reason;
    const delta = item.delta;
    if (!delta) continue;
    const parts: Part[] =
      typeof delta.content === "string"
        ? [{ type: "text", text: delta.content }]
        : (delta.content ?? []);
    for (const part of parts) {
      const last = content.at(-1);
      if (part.type === "text" && !part.text) continue;
      if (part.type === "thinking" && last?.type === "thinking")
        last.thinking.push(...part.thinking);
      else if (part.type === "text" && last?.type === "text") last.text += part.text;
      else content.push(part);
    }
    for (const chunk of delta.tool_calls ?? []) {
      const index = chunk.index ?? 0;
      if (!Number.isInteger(index) || index < 0 || index > calls.length)
        throw Error("Invalid tool index");
      const call = (calls[index] ??= {
        id: "",
        type: "function",
        function: { name: "", arguments: "" },
      });
      if (chunk.id && chunk.id !== "null") call.id = chunk.id;
      if (chunk.function?.name) call.function.name = chunk.function.name;
      call.function.arguments += chunk.function?.arguments ?? "";
    }
  }
  if (!choice.finish_reason || calls.some((call) => !call.id)) throw Error("Incomplete stream");
  if (calls.length) choice.message.tool_calls = calls;
  return result;
}
