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
