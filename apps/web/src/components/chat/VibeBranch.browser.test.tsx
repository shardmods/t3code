import { scopedThreadKey } from "@t3tools/client-runtime/environment";
import { EnvironmentId, MessageId, ProviderThreadId, RunId, ThreadId } from "@t3tools/contracts/baseSchemas";
import { expect, it, vi } from "vite-plus/test";
import { render } from "../../../test/render";
import { makeThreadFixture, makeThreadProjectionFixture } from "../../test-fixtures";
import { useComposerDraftStore } from "../../composerDraftStore";
import { useTimelineRewind } from "./useTimelineRewind";
import { EMPTY_VIBE_CUSTOM_THREAD_STATE, useVibeCustomStore } from "./vibeCustomStore";

const mocks = vi.hoisted(() => ({
  dispatch: vi.fn(async (_request: { input: { threadId?: ThreadId; targetThreadId?: ThreadId; runId?: RunId } }) => ({ _tag: "Success" })),
}));
vi.mock(import("../../state/entities"), async (original) => ({
  ...(await original()),
  waitForThreadShell: async () => true,
}));
vi.mock("../../state/session", async (original) => ({
  ...await original<typeof import("../../state/session")>(),
  readEnvironmentScope: () => true,
  readPreparedConnection: () => ({ httpBaseUrl: "http://localhost" }),
}));
vi.mock("../../state/use-atom-command", () => ({ useAtomCommand: () => mocks.dispatch }));

const environmentId = EnvironmentId.make("vibe-test");
const threadId = ThreadId.make("original");
const ref = { environmentId, threadId };
const key = scopedThreadKey(ref);
const source = makeThreadFixture({ environmentId, id: threadId });
const projection = makeThreadProjectionFixture();
const runs = [1, 2, 3].map((ordinal) => ({
  id: RunId.make("run-" + ordinal), userMessageId: MessageId.make("msg-" + ordinal),
  threadId, ordinal, providerInstanceId: source.providerInstanceId, modelSelection: source.modelSelection,
  providerThreadId: ProviderThreadId.make("provider"), status: "completed" as const,
  rootNodeId: null, activeAttemptId: null, requestedAt: projection.thread.createdAt,
  startedAt: null, completedAt: null, checkpointId: null, contextHandoffId: null,
}));
const prefill = { ...EMPTY_VIBE_CUSTOM_THREAD_STATE, reasoningPrefill: "Thought", replyPrefill: "Opening " };

function Edit({ index, finish, retry=false }: { retry?:boolean; index: number; finish: (err?: unknown) => void }) {
  const { branchVibeTurn } = useTimelineRewind({
    environmentId, routeThreadRef: ref, routeThreadKey: key, currentRouteThreadKeyRef: { current: key },
    activeThread: source, serverProjection: { ...projection, runs, turnItems: [], visibleTurnItems: [] },
    timelineMessages: [], phase: "ready", isSendBusy: false, isRevertingCheckpoint: false,
    supportsConversationRollback: true, activeEnvironmentUnavailable: false,
    activeEnvironmentUnavailableLabel: null, promptRef: { current: "" }, composerRef: {current: null},
    composerDraftTarget: ref, setThreadError: () => {},
  });
  const run = runs[index]!;
  return <button type="button" onClick={() => void branchVibeTurn({
    message: { id: run.userMessageId, role: "user", text: "Edited prompt", runId: run.id,
      createdAt: "", updatedAt: "", streaming: false },
    prefill,retry,
  }).then(() => finish(), finish)}>Edit</button>;
}

for (const index of [0, 1]) {
  it(`prepares a separate draft before turn ${index + 1} without rewinding the source`, async () => {
    const done = Promise.withResolvers<void>();
    vi.stubGlobal("fetch", async () => Response.json({state: prefill}));
    try {
      mocks.dispatch.mockClear();
      await using screen = await render(<Edit index={index} finish={(e) => e ? done.reject(e) : done.resolve()} />, {
        router: `/${environmentId}/${threadId}`,
      });
      await screen.getByRole("button", { name: "Edit" }).click();
      await done.promise;
      expect(mocks.dispatch).toHaveBeenCalledTimes(1);
      const {input} = mocks.dispatch.mock.calls[0]![0];
      const id = (input.targetThreadId ?? input.threadId)!;
      expect(id).not.toBe(threadId);
      expect(input.runId).toBe(index ? runs[0]!.id : undefined);
      expect(useComposerDraftStore.getState().getComposerDraft({environmentId, threadId:id})?.prompt).toBe("Edited prompt");
      expect(useVibeCustomStore.getState().threadStates[id]?.replyPrefill).toBe("Opening ");
      expect(screen.router!.state.location.pathname).toBe(`/${environmentId}/${id}`);
    } finally {
      vi.unstubAllGlobals();
    }
  });
}

it("starts a retry only in the fork and saves its prefill before sending", async()=>{
 const done=Promise.withResolvers<void>();
 const snapshots:{threadId:string;messageId:string;patch:typeof prefill}[]=[];
 vi.stubGlobal("fetch",async(_:unknown,init:RequestInit)=>{
   const data=JSON.parse(String(init.body));
   if(data.messageId)snapshots.push(data);
   return Response.json({state:prefill});
 });
 try{
  mocks.dispatch.mockClear();
  await using screen=await render(<Edit index={1} retry finish={e=>e?done.reject(e):done.resolve()}/>,{router:'/'+environmentId+'/'+threadId});
  await screen.getByRole("button",{name:"Edit"}).click();
  await done.promise;
  expect(mocks.dispatch).toHaveBeenCalledTimes(2);
  const fork=mocks.dispatch.mock.calls[0]![0].input.targetThreadId!;
  expect(fork).not.toBe(threadId);
  expect(snapshots[0]).toMatchObject({threadId:fork,patch:{reasoningPrefill:"Thought",replyPrefill:"Opening "}});
  expect(mocks.dispatch.mock.calls[1]![0].input).toMatchObject({threadId:fork,message:{messageId:snapshots[0]!.messageId,text:"Edited prompt"}});
  expect(screen.router!.state.location.pathname).toBe('/'+environmentId+'/'+fork);
 }finally{vi.unstubAllGlobals();}
});
