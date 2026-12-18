import "~/index.css";
import { expect, it, vi } from "vite-plus/test";
import { page } from "vite-plus/test/browser";
import { render } from "../../../test/render";
import { VibeReviewCard } from "./VibeReviewCard";

it("lets a narrow composer replace a tool proposal without submitting the original", async () => {
  const decisions: unknown[] = [];
  vi.stubGlobal("fetch", async (_: unknown, init: RequestInit) => {
    if (init.method === "POST") decisions.push(JSON.parse(String(init.body)));
    return Response.json({
      history: [],
      pending: decisions.length
        ? null
        : { number: 2, id: "s", tool: "lookup", text: '{"city":"Oslo"}', seed: "" },
    });
  });
  try {
    await using screen = await render(
      <div style={{ width: 300 }} data-testid="narrow">
        <VibeReviewCard threadId="t" running />
      </div>,
      { router: false },
    );
    await page.getByRole("button", { name: "Edit" }).click();
    const input = page.getByRole("textbox", { name: "Tool arguments" });
    await input.fill("[]");
    const submit = page.getByRole("button", { name: "Apply edit" });
    await expect.element(submit).toBeDisabled();
    await input.fill('{"city":"Bergen"}');
    const panel = page.getByTestId("narrow").element();
    expect(panel.scrollWidth).toBeLessThanOrEqual(panel.clientWidth);
    expect(decisions).toHaveLength(0);
    await submit.click();
    expect(decisions).toEqual([
      { threadId: "t", id: "s", action: "edit", text: '{"city":"Bergen"}' },
    ]);
    expect(screen.container).toBeTruthy();
  } finally {
    vi.unstubAllGlobals();
  }
});
