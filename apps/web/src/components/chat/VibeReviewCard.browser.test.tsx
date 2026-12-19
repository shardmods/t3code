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

it("can retry a response without approving it and then approve the replacement",async()=>{
 const actions:string[]=[];
 vi.stubGlobal("fetch",async(_:unknown,init:RequestInit)=>{
   if(init.method==="POST") actions.push(JSON.parse(String(init.body)).action);
   return Response.json({history:[],pending:actions.length>=2?null:{number:1,id:"s"+actions.length,kind:"response",tool:null,text:actions.length?"New answer":"First answer",seed:""}});
 });
 try{
  await using screen=await render(<div style={{width:300}}><VibeReviewCard threadId="t" running/></div>,{router:false});
  await expect.element(screen.getByText("First answer")).toBeVisible();
  await page.getByRole("button",{name:"Retry"}).click();
  await expect.element(screen.getByText("New answer")).toBeVisible();
  await page.getByRole("button",{name:"Approve"}).click();
  expect(actions).toEqual(["retry","approve"]);
 }finally{vi.unstubAllGlobals();}
});
