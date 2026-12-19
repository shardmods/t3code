import "~/index.css";
import { MessageId, RunId } from "@t3tools/contracts/baseSchemas";
import { expect, it, vi } from "vite-plus/test";
import { page } from "vite-plus/test/browser";
import { render } from "../../../test/render";
import { VibeEditButton, VibeEditHost, type VibeBranchDraft } from "./VibeTurnEditor";

const messageId = MessageId.make("original");
const runId = RunId.make("one");
const pair = {
  reasoningPrefill: "Original thought", replyPrefill: "First line\nSecond line ",
  reasoningPrefillPinned: true, nativePrefixEnabled: false, nativePrefixModel: "mistral-medium-latest",
};
for (const kind of ["user", "thought", "reply"] as const) {
  it(`edits the ${kind} without losing the other fields or sending from the original`, async () => {
    const branch = vi.fn(async (_draft: VibeBranchDraft) => {});
    vi.stubGlobal("fetch", async () => Response.json({ prefill: pair }));
    try {
      await using screen = await render(
        <VibeEditHost enabled threadId="source" branch={branch} resolve={() => ({
          id: messageId, runId, role: "user", text: "Prompt", streaming: false, createdAt: "", updatedAt: "",
        })}>
          <VibeEditButton target={kind === "user" ? {kind, messageId} : {kind, runId, text: "Existing answer"}} />
        </VibeEditHost>, { router: false },
      );
      await screen.getByRole("button", {name:kind==="thought"?"Edit thought":kind==="reply"?"Edit reply":"Rewrite in a branch"}).click();
      const field = (name: string) => page.getByRole("textbox", { name });
      await expect.element(field("Your message")).toHaveValue("Prompt");
      await expect.element(field("Thought")).toHaveValue(kind === "thought" ? "Existing answer" : pair.reasoningPrefill);
      await expect.element(field("Reply opener")).toHaveValue(kind === "reply" ? "Existing answer" : pair.replyPrefill);
      await field(kind === "user" ? "Your message" : kind === "thought" ? "Thought" : "Reply opener").fill("New text");
      await page.getByRole("button", {name: "Open branch"}).click();
      await expect.poll(() => branch.mock.calls.length).toBe(1);
      const draft = branch.mock.calls[0]![0];
      expect(draft.message.text).toBe(kind === "user" ? "New text" : "Prompt");
      expect(draft.prefill).toEqual({
        ...pair,
        ...(kind === "thought" ? {reasoningPrefill: "New text"} : {}),
        ...(kind === "reply" ? {replyPrefill: "New text"} : {}),
      });
    } finally {
      vi.unstubAllGlobals();
    }
  });
}

it("retries the chosen thought with the original prompt and reply opener",async()=>{
 const branch=vi.fn(async(_draft:VibeBranchDraft)=>{});
 vi.stubGlobal("fetch",async()=>Response.json({prefill:pair}));
 try{
  await using screen=await render(<VibeEditHost enabled threadId="source" branch={branch} resolve={()=>({
    id:messageId,runId,role:"user",text:"Prompt",streaming:false,createdAt:"",updatedAt:""
  })}><VibeEditButton target={{kind:"thought",runId,text:"Selected"}}/></VibeEditHost>,{router:false});
  await screen.getByRole("button",{name:"Retry from thought"}).click();
  await expect.poll(()=>branch.mock.calls.length).toBe(1);
  expect(branch.mock.calls[0]![0]).toMatchObject({retry:true,message:{text:"Prompt"},prefill:{reasoningPrefill:"Selected",replyPrefill:pair.replyPrefill}});
 }finally{vi.unstubAllGlobals();}
});
