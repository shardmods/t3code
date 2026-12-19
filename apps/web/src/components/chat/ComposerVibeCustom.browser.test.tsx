import "~/index.css";

import { expect, it, vi } from "vite-plus/test";
import { page } from "vite-plus/test/browser";

import { render } from "../../../test/render";
import { ComposerVibePrefillBanner, ComposerVibeThoughtControl } from "./ComposerVibeCustom";
import { EMPTY_VIBE_CUSTOM_THREAD_STATE, useVibeCustomStore } from "./vibeCustomStore";

for (const model of ["mistral-5-0-flash", "mistral-5-nano", "mistral-large-4-0"]) {
  it(`keeps prefill usable on a narrow composer with ${model}`, async () => {
    vi.stubGlobal("fetch", async () => Response.json({}));
    try {
      useVibeCustomStore.setState({
        threadStates: {
          [model]: { ...EMPTY_VIBE_CUSTOM_THREAD_STATE, uiOption: "popover", nativePrefixEnabled: true },
        },
        drawerOpenByThread: {},
      });
      await using screen = await render(
        <div style={{ width: 300 }} data-testid="narrow">
          <ComposerVibePrefillBanner threadId={model} selectedModel={model} currentEffort="high" />
          <ComposerVibeThoughtControl threadId={model} size="sm" />
        </div>,
        { router: false },
      );
      await page.getByRole("button", { name: "Thought and reply prefill" }).click();
      expect(screen.container.querySelector("select") !== null).toBe(model === "mistral-large-4-0");
      await page.getByRole("textbox", { name: "Thought" }).fill("Use blue");
      await page.getByRole("textbox", { name: "Reply opener" }).fill("Color: ");
      await page.getByRole("button", { name: "Pin prefill for future turns" }).click();
      const mode = page.getByRole("switch", { name: "Step-by-step" });
      await mode.click();
      await expect.element(mode).toHaveAttribute("aria-checked", "true");
      useVibeCustomStore.getState().consumeOneShotLocalPrefill(model);
      await page.getByRole("button", { name: /Pinned/ }).click();
      await expect.element(mode).toHaveAttribute("aria-checked", "true");
      const panel = page.getByTestId("narrow").element();
      expect(panel.scrollWidth).toBeLessThanOrEqual(panel.clientWidth);
      await page.getByRole("button", { name: "Collapse prefill" }).click();
      await page.getByRole("button", { name: /Pinned/ }).click();
      await expect.element(page.getByRole("textbox", { name: "Reply opener" })).toHaveValue("Color: ");
      await page.getByRole("button", { name: "Clear", exact: true }).click();
      await expect.element(page.getByRole("textbox", { name: "Thought" })).toHaveValue("");
    } finally {
      vi.unstubAllGlobals();
      useVibeCustomStore.setState(useVibeCustomStore.getInitialState(), true);
    }
  });
}
