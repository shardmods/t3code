import type { ServerResponse } from "node:http";
import {
  automaticPrefixModel,
  validToolInput,
  type VibeReview,
  type VibeTurnPrefill,
} from "@t3tools/shared/vibePrefill";

type Session = {
  view: VibeReview;
  seed: string;
  opener: string;
  abort: AbortController;
  resolve?: (text: string | null) => void;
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
      seed: settings.reasoningPrefill,
      opener: settings.replyPrefill,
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
  if (action !== "approve" && action !== "edit") return "Unknown decision.";
  const value = action === "edit" ? edit : step.text;
  if (typeof value !== "string" || !value.trim()) return "Enter a replacement.";
  if (step.tool && !validToolInput(value)) return "Arguments must be a JSON object.";
  s.view.history.push({ number: step.number, tool: step.tool, edited: value !== step.text });
  if (s.view.history.length > 100) s.view.history.shift();
  s.view.pending = null;
  s.resolve(value);
  delete s.resolve;
  return null;
}

function ask(s: Session, tool: string | null, text: string) {
  if (s.view.stopped || s.resolve) throw Error("Review unavailable");
  return new Promise<string | null>((resolve) => {
    s.resolve = resolve;
    s.view.pending = {
      id: crypto.randomUUID(),
      number: (s.view.history.at(-1)?.number ?? 0) + 1,
      seed: tool ? "" : s.seed,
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
  messages: { role: string; content: unknown; prefix?: boolean }[];
  tools?: { function: { name: string } }[];
};

const thinking = (text: string): Part => ({ type: "thinking", thinking: [{ type: "text", text }] });

export async function reviewCompletion(
  s: Session,
  input: Input,
  send: (body: Input) => Promise<Completion>,
) {
  const messages = input.messages.map((message) => ({ ...message }));
  const last = messages.findLast((message) => message.role === "user");
  // A native M5 thinking prefix is closed. Supply the starting point as context
  // so the first proposal is newly generated, then use native replay for edits.
  if (last && (s.seed.trim() || s.opener)) {
    const note =
      (s.seed.trim() ? "\n\nStarting thought for this turn (continue from here):\n" + s.seed : "") +
      (s.opener
        ? "\n\nBegin the final reply with this exact opening, then continue it: " +
          JSON.stringify(s.opener)
        : "");
    last.content = Array.isArray(last.content)
      ? [...last.content, { type: "text", text: note }]
      : String(last.content ?? "") + note;
  }
  let replacement = "";
  for (;;) {
    if (s.view.stopped) return null;
    const next = messages.slice();
    const native = automaticPrefixModel(input.model);
    if (replacement)
      next.push(
        native
          ? { role: "assistant", prefix: true, content: [thinking(replacement)] }
          : { role: "user", content: "Continue from this corrected thought:\n" + replacement },
      );
    const result = await send({ ...input, messages: next, stream: false });
    if (result.choices.length !== 1) throw Error("Expected one response");
    const message = result.choices[0].message;
    const parts = Array.isArray(message.content)
      ? message.content
      : message.content
        ? [{ type: "text" as const, text: message.content }]
        : [];
    const approved: Part[] = [];
    let regenerate = false;
    let echo = native ? replacement : "";
    for (const part of parts) {
      if (part.type === "text") {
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
      const value = await ask(s, null, text);
      if (value === null) return null;
      if (value !== text) {
        replacement = [
          ...approved
            .filter((p) => p.type === "thinking")
            .flatMap((p) => p.thinking.map((t) => t.text)),
          value,
        ].join("\n");
        regenerate = true;
        break;
      }
      approved.push(
        text === part.thinking.map((chunk) => chunk.text).join("") ? part : thinking(value),
      );
    }
    if (regenerate) continue;
    if (replacement && (!native || echo)) approved.unshift(thinking(replacement));
    const calls = message.tool_calls ?? [];
    for (const call of calls) {
      const fn = call.function;
      if (!fn.name || !input.tools?.some((t) => t.function.name === fn.name))
        throw Error("Undeclared tool");
      const raw = typeof fn.arguments === "string" ? fn.arguments : JSON.stringify(fn.arguments);
      const value = await ask(s, fn.name, raw);
      if (value === null) return null;
      fn.arguments = value;
    }
    if (s.view.stopped) return null;
    if (!calls.length && s.opener) {
      const first = approved.find((p) => p.type === "text");
      if (first) {
        if (!first.text.startsWith(s.opener)) first.text = s.opener + first.text;
      } else approved.push({ type: "text", text: s.opener });
      s.opener = "";
    }
    s.seed = "";
    message.content = approved;
    return result;
  }
}

export async function serveReview(
  s: Session,
  url: URL,
  headers: Record<string, string | string[]>,
  body: Buffer,
  res: ServerResponse,
) {
  if (s.busy) {
    res.writeHead(409);
    res.end("Another step is pending");
    return;
  }
  s.busy = true;
  const input: Input = JSON.parse(body.toString());
  delete input.stream_options;
  const stream = input.stream;
  const output = (value: unknown) => res.write("data: " + JSON.stringify(value) + "\n\n");
  const disconnect = () => {
    if (!res.writableEnded) stop(s);
  };
  res.once("close", disconnect);
  if (stream)
    res.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-cache" });
  const heartbeat = stream ? setInterval(() => res.write(": waiting\n\n"), 5000) : null;
  try {
    const result = await reviewCompletion(s, input, async (request) => {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          ...Object.fromEntries(Object.entries(headers).map(([k, v]) => [k, String(v)])),
          accept: "application/json",
        },
        body: JSON.stringify(request),
        signal: s.abort.signal,
        redirect: "error",
      });
      if (!response.ok) throw Error("Mistral HTTP " + response.status);
      return (await response.json()) as Completion;
    });
    if (res.destroyed) return;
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
