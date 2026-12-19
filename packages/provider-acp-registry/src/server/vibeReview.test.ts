import { it, expect, vi } from "vite-plus/test";
import { createServer } from "node:http";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  beginVibeTurn,
  saveTurnPrefill,
  ensureVibeCustomProxyStarted,
  readReview,
  decideReview,
} from "./vibeCustomProxy.ts";

it("holds the entire batch, discards tools after a thought edit, and gates the next completion", async () => {
  const home = mkdtempSync(join(tmpdir(), "vibe-step-"));
  const thread = "review-test";
  const requests: string[] = [];
  const server = createServer(async (req, res) => {
    let raw = "";
    for await (const chunk of req) raw += chunk;
    requests.push(raw);
    const round = requests.length;
    const thought = round === 1 ? "Original" : round === 2 ? "Revised" : "Check result";
    res.end(
      JSON.stringify({
        id: "test",
        created: 1,
        model: "mistral-5-0-flash",
        choices: [
          {
            finish_reason: "tool_calls",
            message: {
              role: "assistant",
              content: [{ type: "thinking", thinking: [{ type: "text", text: thought }] }],
              tool_calls: [1, 2].map((i) => ({
                id: "call" + i,
                type: "function",
                function: {
                  name: "lookup",
                  arguments: JSON.stringify({ city: round === 1 ? "Discard" : "Oslo" }),
                },
              })),
            },
          },
        ],
      }),
    );
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  if (!addr || typeof addr === "string") throw Error();
  vi.stubEnv("VIBE_CUSTOM_UPSTREAM", "http://127.0.0.1:" + addr.port);
  vi.stubEnv("T3CODE_HOME", home);
  try {
    saveTurnPrefill(thread, "one", { stepByStep: true, reasoningPrefill: "Start here" });
    beginVibeTurn(thread, "one");
    const port = await ensureVibeCustomProxyStarted();
    const send = (role: string) =>
      fetch("http://127.0.0.1:" + port + "/t/" + thread + "/v1/chat/completions", {
        method: "POST",
        headers: { authorization: "Bearer synthetic", "content-type": "application/json" },
        body: JSON.stringify({
          stream: true,
          model: "mistral-5-0-flash",
          tools: [{ function: { name: "lookup" } }],
          messages: [{ role, content: "test" }],
        }),
      }).then((r) => r.text());
    const wait = async (number: number) => {
      await vi.waitFor(() => expect(readReview(thread)?.pending?.number).toBe(number));
      return readReview(thread)!.pending!;
    };
    let received = false;
    const stream = send("user").then((text) => {
      received = true;
      return text;
    });
    const first = await wait(1);
    expect(first.seed).toBe("Start here");
    expect(requests[0]).toContain(first.seed);
    expect(decideReview(thread, first.id, "edit", "Revised")).toBeNull();
    const tool = await wait(2);
    expect(tool.tool).toBe("lookup");
    expect(requests[1]).toContain("Revised");
    expect(requests[1]).not.toContain("Discard");
    expect(decideReview(thread, first.id, "approve", null)).toBeTruthy();
    expect(decideReview(thread, tool.id, "edit", "[]")).toBeTruthy();
    expect(decideReview(thread, tool.id, "edit", '{"city":"Bergen"}')).toBeNull();
    const second = await wait(3);
    expect(received).toBe(false);
    expect(decideReview(thread, second.id, "approve", null)).toBeNull();
    const result = await stream;
    expect(result).toContain("Bergen");
    expect(result).toContain("Oslo");
    expect(result).not.toContain("Discard");
    const next = send("tool");
    const thought = await wait(4);
    expect(thought.text).toBe("Check result");
    expect(decideReview(thread, thought.id, "stop", null)).toBeNull();
    expect(await next).not.toContain("lookup");
    beginVibeTurn(thread, "ordinary");
    expect(readReview(thread)).toBeNull();
  } finally {
    server.closeAllConnections();
    server.close();
    vi.unstubAllEnvs();
    rmSync(home, { recursive: true, force: true });
  }
});

it("sends the identical native request in either mode, including the opener and stream options", async () => {
  const home = mkdtempSync(join(tmpdir(), "vibe-parity-"));
  const requests: string[] = [];
  const server = createServer(async (req, res) => {
    let raw = "";
    for await (const chunk of req) raw += chunk;
    requests.push(raw);
    res.setHeader("content-type", "text/event-stream");
    const send = (delta: unknown, finish_reason: string | null = null) =>
      res.write(
        "data: " +
          JSON.stringify({
            id: "test",
            model: "mistral-5-0-flash",
            created: 1,
            choices: [{ index: 0, delta, finish_reason }],
          }) +
          "\n\n",
      );
    for (const text of ["Start", " here"])
      send({ content: [{ type: "thinking", thinking: [{ type: "text", text }] }] });
    send({ content: "Color: " });
    send({
      tool_calls: [{ index: 0, id: "call1", function: { name: "lookup", arguments: '{"city":' } }],
    });
    send({ tool_calls: [{ index: 0, function: { arguments: '"Oslo"}' } }] });
    send({}, "tool_calls");
    res.end("data: [DONE]\n\n");
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  if (!addr || typeof addr === "string") throw Error();
  vi.stubEnv("VIBE_CUSTOM_UPSTREAM", "http://127.0.0.1:" + addr.port);
  vi.stubEnv("T3CODE_HOME", home);
  try {
    const port = await ensureVibeCustomProxyStarted();
    const responses: string[] = [];
    for (const mode of ["off", "approve", "edit"]) {
      const stepByStep = mode !== "off";
      const thread = "pair-" + mode;
      saveTurnPrefill(thread, "one", {
        stepByStep,
        reasoningPrefill: "Start here",
        replyPrefill: "Color: ",
      });
      beginVibeTurn(thread, "one");
      const response = fetch("http://127.0.0.1:" + port + "/t/" + thread + "/v1/chat/completions", {
        method: "POST",
        headers: { authorization: "Bearer synthetic", "content-type": "application/json" },
        body: JSON.stringify({
          stream: true,
          stream_options: { stream_tool_calls: true, include_usage: true },
          model: "mistral-5-0-flash",
          tools: [{ function: { name: "lookup" } }],
          messages: [{ role: "user", content: "test" }],
        }),
      }).then((r) => r.text());
      if (stepByStep) {
        await vi.waitFor(() => expect(readReview(thread)?.pending?.tool).toBe("lookup"));
        const step = readReview(thread)!.pending!;
        expect(step.text).toBe('{"city":"Oslo"}');
        expect(
          decideReview(thread, step.id, mode, mode === "edit" ? '{"city":"Bergen"}' : null),
        ).toBeNull();
      }
      const out = await response;
      responses.push(out);
      expect(out.split("Color: ")).toHaveLength(2);
    }
    expect(responses[1]).toBe(responses[0]);
    expect(responses[2]).not.toContain("Oslo");
    expect(responses[2]).toContain("Bergen");
    const nonToolEvents = (s: string) =>
      s.split("\n").filter((line) => !line.includes('"tool_calls":['));
    expect(nonToolEvents(responses[2]!)).toEqual(nonToolEvents(responses[0]!));
    expect(requests[1]).toBe(requests[0]);
    const sent = JSON.parse(requests[1]!);
    expect(sent.messages[0]).toEqual({ role: "user", content: "test" });
    expect(sent.messages[1].prefix).toBe(true);
    expect(sent.stream).toBe(true);
  } finally {
    server.closeAllConnections();
    server.close();
    vi.unstubAllEnvs();
    rmSync(home, { recursive: true, force: true });
  }
});

it("retries thoughts, replies and tools without releasing discarded batches", async () => {
  const thread = "retry-test";
  const home = mkdtempSync(join(tmpdir(), "vibe-retry-"));
  const requests: string[] = [];
  const server = createServer(async (req, res) => {
    let raw = "";
    for await (const chunk of req) raw += chunk;
    requests.push(raw);
    const n = requests.length;
    res.setHeader("content-type", "text/event-stream");
    const send = (delta: unknown, finish_reason: string | null = null) =>
      res.write(
        "data: " +
          JSON.stringify({
            id: "r" + n,
            model: "mistral-5-0-flash",
            created: 1,
            choices: [{ index: 0, delta, finish_reason }],
          }) +
          "\n\n",
      );
    send({
      content: [
        { type: "thinking", thinking: [{ type: "text", text: n === 1 ? "Wrong" : "Keep" }] },
      ],
    });
    send({ content: "Draft " + n });
    if (n < 4)
      send({
        tool_calls: [{ id: "call" + n, index: 0, function: { name: "lookup", arguments: "{}" } }],
      });
    send({}, n < 4 ? "tool_calls" : "stop");
    res.end("data: [DONE]\n\n");
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  if (!addr || typeof addr === "string") throw Error();
  vi.stubEnv("VIBE_CUSTOM_UPSTREAM", "http://127.0.0.1:" + addr.port);
  vi.stubEnv("T3CODE_HOME", home);
  try {
    saveTurnPrefill(thread, "msg", { stepByStep: true });
    beginVibeTurn(thread, "msg");
    const port = await ensureVibeCustomProxyStarted();
    let released = false;
    const response = fetch("http://127.0.0.1:" + port + "/t/" + thread + "/v1/chat/completions", {
      method: "POST",
      headers: { authorization: "Bearer synthetic", "content-type": "application/json" },
      body: JSON.stringify({
        model: "mistral-5-0-flash",
        stream: true,
        tools: [{ function: { name: "lookup" } }],
        messages: [{ role: "user", content: "prompt" }],
      }),
    })
      .then((r) => r.text())
      .then((raw) => {
        released = true;
        return raw;
      });
    async function decide(kind: string, text: string, action: string) {
      await vi.waitFor(() => expect(readReview(thread)?.pending?.text).toBe(text));
      const step = readReview(thread)!.pending!;
      expect(step.kind).toBe(kind);
      expect(released).toBe(false);
      expect(decideReview(thread, step.id, action, "Replaced")).toBeNull();
      expect(decideReview(thread, step.id, "approve", null)).toBeTruthy();
    }
    await decide("thought", "Wrong", "retry");
    await decide("thought", "Keep", "approve");
    await decide("response", "Draft 2", "retry");
    await decide("response", "Draft 3", "approve");
    await decide("tool", "{}", "retry");
    await decide("response", "Draft 4", "edit");
    const out = await response;
    expect(out).toContain("Replaced");
    expect(out).not.toMatch(/Wrong|Draft|lookup/);
    expect(requests[0]).toBe(requests[1]);
    expect(requests[2]).toContain("Keep");
    expect(requests[3]).not.toContain("Draft");
    expect(readReview(thread)?.history.map((x) => x.kind)).toEqual(["thought", "response"]);
  } finally {
    server.closeAllConnections();
    server.close();
    vi.unstubAllEnvs();
    rmSync(home, { recursive: true, force: true });
  }
});
