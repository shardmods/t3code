import { assert, it } from "@effect/vitest";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { vi } from "vitest";

import { rewriteMistralChatCompletionBody, updateVibeCustomThreadState } from "./vibeCustomProxy.ts";

for (const model of ["mistral-5-0-flash", "mistral-5-0-nano"] as const) {
  it(`routes native prefills to ${model} without duplicating its streamed prefixes`, () => {
    const home = mkdtempSync(join(tmpdir(), "vibe-prefix-"));
    vi.stubEnv("T3CODE_HOME", home);
    try {
      for (const [thought, reply, effort] of [
        ["Use blue", "", "high"],
        ["", "Color: ", "max"],
        ["Use blue", "Color: ", "medium"],
      ] as const) {
        updateVibeCustomThreadState(model, {
          nativePrefixEnabled: true,
          nativePrefixModel: model,
          reasoningPrefill: thought,
          replyPrefill: reply,
        });
        const user = { role: "user", content: "Pick a color" };
        const request = Buffer.from(
          JSON.stringify({
            model: "mistral-large-4-0",
            metadata: { call_type: "main_call" },
            messages: [user],
            reasoning_effort: effort,
          }),
        );
        const result = rewriteMistralChatCompletionBody(request, model);
        const body = JSON.parse(result.body.toString());
        assert.equal(body.model, model);
        assert.equal(body.reasoning_effort, effort === "medium" ? "low" : effort);
        const content = thought
          ? [
              { type: "thinking", thinking: [{ type: "text", text: thought }] },
              ...(reply ? [{ type: "text", text: reply }] : []),
            ]
          : reply;
        assert.deepEqual(body.messages, [user, { role: "assistant", prefix: true, content }]);
        assert.isFalse(result.echoPrefillThinking);
        assert.isFalse(result.echoReplyPrefill);
        assert.isFalse(rewriteMistralChatCompletionBody(request, model).modified);
      }
    } finally {
      vi.unstubAllEnvs();
      rmSync(home, { recursive: true, force: true });
    }
  });
}

it("prefers the current Mistral 5 model over disabled or stale routing settings", () => {
  const home = mkdtempSync(join(tmpdir(), "vibe-auto-"));
  vi.stubEnv("T3CODE_HOME", home);
  try {
    for (const variant of ["flash", "nano"]) {
      const canonical = `mistral-5-0-${variant}`;
      for (const model of [canonical, `mistral-5-${variant}`, `mistral-${variant}-5-0`]) {
        for (const enabled of [false, true]) {
          updateVibeCustomThreadState(model, {
            nativePrefixEnabled: enabled,
            nativePrefixModel: "mistral-medium-latest",
            reasoningPrefill: "Use blue",
            replyPrefill: "Color: ",
            reasoningPrefillPinned: true,
          });
          const request = Buffer.from(
            JSON.stringify({ model, tools: [], messages: [{ role: "user", content: "Pick" }] }),
          );
          for (let turn = 0; turn < 2; turn++) {
            const result = rewriteMistralChatCompletionBody(request, model);
            const body = JSON.parse(result.body.toString());
            assert.equal(body.model, canonical);
            assert.equal(body.messages.length, 2);
            assert.isTrue(body.messages[1].prefix);
            assert.isFalse(result.echoPrefillThinking);
            assert.isFalse(result.echoReplyPrefill);
          }
        }
      }
    }
  } finally {
    vi.unstubAllEnvs();
    rmSync(home, { recursive: true, force: true });
  }
});

it("recalls exact pairs by message and keeps queued turns separate from a later draft", async () => {
  const home = mkdtempSync(join(tmpdir(), "vibe-pairs-"));
  vi.stubEnv("T3CODE_HOME", home);
  try {
    const { beginVibeTurn, saveTurnPrefill, readTurnPrefill } = await import("./vibeCustomProxy.ts");
    const first = { reasoningPrefill: "First", replyPrefill: "A:\n " };
    const second = { reasoningPrefill: "Second", replyPrefill: "B: " };
    saveTurnPrefill("test", "1", first);
    saveTurnPrefill("test", "2", second);
    updateVibeCustomThreadState("test", { reasoningPrefill: "Next", replyPrefill: "C: " });
    const input = Buffer.from(JSON.stringify({
      model: "mistral-5-0-flash", tools: [], messages: [{ role: "user", content: "Same question" }],
    }));
    for (const [key, expected] of [["2", second], ["1", first]] as const) {
      beginVibeTurn("test", key);
      const result = rewriteMistralChatCompletionBody(input, "test");
      assert.equal(result.injectedPrefill, expected.reasoningPrefill);
      assert.equal(result.injectedReplyPrefill, expected.replyPrefill);
      assert.isFalse(rewriteMistralChatCompletionBody(input, "test").modified);
      assert.equal(readTurnPrefill("test", key)?.replyPrefill, expected.replyPrefill);
      assert.isNull(readTurnPrefill("other", key));
    }
    beginVibeTurn("test", "new");
    assert.equal(rewriteMistralChatCompletionBody(input, "test").injectedReplyPrefill, "C: ");
  } finally {
    vi.unstubAllEnvs();
    rmSync(home, { recursive: true, force: true });
  }
});
