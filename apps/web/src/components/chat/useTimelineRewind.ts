import type { VibeBranchDraft } from "./VibeTurnEditor";
import { EMPTY_VIBE_CUSTOM_THREAD_STATE, isMistralVibeSelection, readVibeMessage, prepareVibeMessage, seedVibeBranch, useVibeCustomStore } from "./vibeCustomStore";
import { useMessages, msg } from "gt-react";
import { thrownErrorMessage } from "@t3tools/client-runtime/errors";

import type { EnvironmentThreadShell, ThreadStructure } from "@t3tools/client-runtime/state/shell";
import type { ComposerThreadTarget } from "../../composerDraftStore";
import type { ComposerHandleRef } from "../../composerHandleContext";
import type { SessionPhase } from "../../types";
import { useStableCallback } from "../../hooks/useStableCallback";
import { AuthOrchestrationOperateScope } from "@t3tools/contracts/auth";
import type { EnvironmentId, MessageId, ThreadId, RunId } from "@t3tools/contracts/baseSchemas";
import type { ScopedThreadRef } from "@t3tools/contracts/environment";
import { scopeThreadRef } from "@t3tools/client-runtime/environment";
import { useNavigate, useRouter } from "@tanstack/react-router";
import {
  isAtomCommandInterrupted,
  squashAtomCommandFailure,
} from "@t3tools/client-runtime/state/runtime";
import { readLocalApi } from "../../localApi";
import { findRevertCheckpoint } from "@t3tools/client-runtime/state/thread-checkpoints";
import { type ChatMessage } from "../../types";
import { newMessageId, newThreadId } from "~/lib/utils";
import { buildThreadRouteParams } from "../../threadRoutes";
import { useComposerDraftStore } from "../../composerDraftStore";
import { threadEnvironment } from "../../state/threads";
import { waitForThreadShell } from "../../state/entities";
import { openRevertConfirm } from "./ChatOverlayHosts";
import { assetEnvironment } from "../../state/assets";
import { readEnvironmentScope } from "../../state/session";
import { useAtomCommand } from "../../state/use-atom-command";
import { useOrchestrationCommand } from "../../state/use-orchestration-command";
import { useAtomQueryRunner } from "../../state/use-atom-query-runner";
import { rewindToMessage } from "./chatViewSend";
import { startAttachmentUpload, awaitAttachmentUploads, getUploadedAttachments } from "../../lib/attachmentUploadQueue";
import { makeThreadErrorSetter, withMessageContext } from "../ChatView.logic";
interface TimelineRewindInput {
  readonly environmentId: EnvironmentId;
  readonly routeThreadRef: ScopedThreadRef;
  readonly routeThreadKey: string;
  readonly currentRouteThreadKeyRef: { readonly current: string | null };
  readonly serverProjection: Pick<ThreadStructure, "checkpoints" | "checkpointScopes"> | null;
  readonly activeThread: EnvironmentThreadShell | undefined;
  readonly timelineMessages: ReadonlyArray<ChatMessage>;
  readonly phase: SessionPhase;
  readonly isSendBusy: boolean;
  readonly isRevertingCheckpoint: boolean;
  readonly supportsConversationRollback: boolean;
  readonly activeEnvironmentUnavailable: boolean;
  readonly activeEnvironmentUnavailableLabel: string | null;
  readonly promptRef: { current: string };
  readonly composerRef: ComposerHandleRef;
  readonly composerDraftTarget: ComposerThreadTarget;
  readonly setThreadError: ReturnType<typeof makeThreadErrorSetter>;
}

/**
 * Going back in a thread's timeline: reverting to an earlier turn (restoring that message into
 * the composer) and forking a new thread from a run.
 */
export function useTimelineRewind(input: TimelineRewindInput) {
  const m = useMessages();
  const {
    environmentId,
    routeThreadRef,
    routeThreadKey,
    currentRouteThreadKeyRef,
    serverProjection,
    activeThread,
    timelineMessages,
    phase,
    isSendBusy,
    isRevertingCheckpoint,
    supportsConversationRollback,
    activeEnvironmentUnavailable,
    activeEnvironmentUnavailableLabel,
    promptRef,
    composerRef,
    composerDraftTarget,
    setThreadError,
  } = input;
  const navigate = useNavigate();
  const router = useRouter();
  const createAttachmentAssetUrl = useAtomQueryRunner(assetEnvironment.createUrl, {
    reportFailure: false,
    refresh: true,
  });

  const revertThreadCheckpoint = useOrchestrationCommand(threadEnvironment.revertCheckpoint, {
    reportFailure: false,
  });
  const forkThreadFromRun = useAtomCommand(threadEnvironment.forkFromRun, {
    reportFailure: false,
  });

  const createThread = useAtomCommand(threadEnvironment.create, { reportFailure: false });
  const startTurn = useOrchestrationCommand(threadEnvironment.startTurn, {reportFailure:false});
  const branchVibeTurn = useStableCallback(async ({ message, prefill, retry }: VibeBranchDraft) => {
    if (!activeThread || !serverProjection || activeEnvironmentUnavailable ||
        !readEnvironmentScope(environmentId, AuthOrchestrationOperateScope)) {
      throw new Error("Reconnect to the thread before opening a branch.");
    }
    const run = serverProjection.runs.find((candidate) => candidate.userMessageId === message.id);
    if (!run) throw new Error("Open this turn in its original thread to branch from it.");
    const previous = serverProjection.runs
      .filter((candidate) => candidate.ordinal < run.ordinal && candidate.providerThreadId &&
        ["completed", "interrupted", "failed", "cancelled"].includes(candidate.status))
      .sort((a, b) => b.ordinal - a.ordinal)[0];
    const base = run.freshContext ? null : previous
      ? { sourceThreadId: activeThread.id, runId: previous.id }
      : activeThread.forkedFrom?.type === "run"
        ? { sourceThreadId: activeThread.forkedFrom.threadId, runId: activeThread.forkedFrom.runId }
        : null;
    if (!run.freshContext && !base && run.ordinal > 1 && !serverProjection.runs.some((r) => r.ordinal === 1)) {
      throw new Error("Load the preceding turns before opening a branch.");
    }
    const targetThreadId = newThreadId();
    const ref = scopeThreadRef(environmentId, targetThreadId);
    const title = activeThread.title.slice(0, 110) + (retry ? " · retry" : " · edit");
    const result = base
      ? await forkThreadFromRun({ environmentId, input: { ...base, targetThreadId, title } })
      : await createThread({
          environmentId,
          input: {
            threadId: targetThreadId, title, projectId: activeThread.projectId,
            modelSelection: retry ? run.modelSelection : activeThread.modelSelection, runtimeMode: activeThread.runtimeMode,
            interactionMode: activeThread.interactionMode, branch: activeThread.branch,
            worktreePath: activeThread.worktreePath,
          },
        });
    if (result._tag === "Failure") throw squashAtomCommandFailure(result);
    if (!(await waitForThreadShell(ref))) throw new Error("The branch is still syncing. Check the sidebar.");
    const restored = await rewindToMessage({
      branch: true, message, environmentId, threadId: activeThread.id,
      draftTarget: ref, composerHasPendingAttachments: false, createAssetUrl: createAttachmentAssetUrl,
    });
    if (restored.error !== null) throw new Error(restored.error);
    const source = useVibeCustomStore.getState().threadStates[activeThread.id] ?? EMPTY_VIBE_CUSTOM_THREAD_STATE;
    await seedVibeBranch(targetThreadId, source, prefill);
    if (retry) {
      const draft = useComposerDraftStore.getState().getComposerDraft(ref);
      const images = [...(draft?.images ?? [])];
      const files = [...(draft?.files ?? [])];
      const originals = message.attachments ?? [];
      const copies = originals.map(original => original.type === "image" ? images.shift() : files.shift());
      const attachments = copies.filter(copy=>copy !== undefined);
      if (attachments.length !== originals.length) throw new Error("Could not restore all attachments.");
      for (const image of attachments) startAttachmentUpload({environmentId,image,draftTarget:ref});
      await awaitAttachmentUploads(attachments.map(a=>a.id));
      const uploaded = getUploadedAttachments({environmentId,images:attachments});
      if (!uploaded) throw new Error("Could not upload the branch attachments.");
      const ids = new Map(originals.map((a,i)=>[a.id,uploaded[i]!.id]));
      const context = message.context && {...message.context, records:message.context.records.map(record=>{
        if ((record.kind==="image" || record.kind==="file") && "attachmentId" in record) {
          return {...record, attachmentId:ids.get(record.attachmentId) ?? record.attachmentId};
        }
        return record;
      })};
      const messageId = newMessageId();
      await prepareVibeMessage(targetThreadId, messageId, {...source,...prefill});
      const started = await startTurn({environmentId,input:{
        threadId:targetThreadId, message:{messageId,role:"user",attachments:uploaded,
          ...withMessageContext({text:message.text,context})},
        modelSelection:run.modelSelection, runtimeMode:activeThread.runtimeMode,
        interactionMode:activeThread.interactionMode,
      }});
      if (started._tag === "Failure") throw squashAtomCommandFailure(started);
      useComposerDraftStore.getState().clearComposerContent(ref);
      useVibeCustomStore.getState().consumeOneShotLocalPrefill(targetThreadId);
    }
    if (currentRouteThreadKeyRef.current === routeThreadKey) {
      await navigate({ to: "/$environmentId/$threadId", params: buildThreadRouteParams(ref) });
    }
  });

  const onRevertToTurnCount = async (
    turnCount: number,
    messageId: MessageId,
    restoreFiles?: boolean,
  ) => {
    const localApi = readLocalApi();
    if (
      !localApi ||
      !activeThread ||
      isRevertingCheckpoint ||
      !readEnvironmentScope(environmentId, AuthOrchestrationOperateScope)
    )
      return;
    const message = timelineMessages.find((message) => message.id === messageId);
    if (!message || message.role !== "user") return;

    if (!supportsConversationRollback) {
      setThreadError(
        activeThread.id,
        m(
          msg(
            "This provider does not support reverting conversation history. Start a new thread instead.",
          ),
        ),
      );
      return;
    }
    if (activeEnvironmentUnavailable && activeEnvironmentUnavailableLabel) {
      setThreadError(
        activeThread.id,
        m(
          msg`Reconnect ${{ environment: activeEnvironmentUnavailableLabel }} before reverting checkpoints.`,
        ),
      );
      return;
    }
    if (phase === "running" || isSendBusy) {
      setThreadError(
        activeThread.id,
        m(msg("Interrupt the current turn before reverting checkpoints.")),
      );
      return;
    }
    if (restoreFiles === undefined) {
      openRevertConfirm(routeThreadKey, { turnCount, messageId });
      return;
    }

    const selection = activeThread.modelSelection;
    const saved = isMistralVibeSelection(selection.instanceId, selection.model)
      ? await readVibeMessage(activeThread.id, messageId).catch(() => undefined)
      : null;
    if (saved === undefined) {
      setThreadError(activeThread.id, "Could not restore the prefills. The conversation is unchanged.");
      return;
    }
    useComposerDraftStore.setState((store) => ({
      rewindingThreadKeys: new Set(store.rewindingThreadKeys).add(routeThreadKey),
    }));
    setThreadError(activeThread.id, null);
    const rewind = await rewindToMessage({
      message,
      environmentId,
      routeThreadRef,
      threadId: activeThread.id,
      turnCount,
      restoreFiles,
      // Keep the live checkpoint identity when command context refetches a bounded window.
      checkpoint: findRevertCheckpoint(serverProjection, turnCount),
      draftTarget: composerDraftTarget,
      composerHasPendingAttachments: composerRef.current?.hasPendingAttachments() === true,
      createAssetUrl: createAttachmentAssetUrl,
      revertThreadCheckpoint,
    });
    useComposerDraftStore.setState((store) => {
      const remaining = new Set(store.rewindingThreadKeys);
      remaining.delete(routeThreadKey);
      return { rewindingThreadKeys: remaining };
    });
    if (rewind.error !== null) {
      setThreadError(activeThread.id, rewind.error);
      return;
    }
    if (saved) {
      const store = useVibeCustomStore.getState();
      store.patchThreadState(activeThread.id, saved);
      store.setDrawerOpen(activeThread.id, Boolean(saved.reasoningPrefill || saved.replyPrefill));
    }
    if (currentRouteThreadKeyRef.current === routeThreadKey) {
      const nextPrompt = rewind.prompt;
      promptRef.current = nextPrompt;
      composerRef.current?.resetCursorState({ prompt: nextPrompt, cursor: nextPrompt.length });
      requestAnimationFrame(() => {
        if (currentRouteThreadKeyRef.current === routeThreadKey) composerRef.current?.focusAtEnd();
      });
    }
  };
  const onRevertToTurnCountStable = useStableCallback(onRevertToTurnCount);
  const onConfirmRevert = (turnCount: number, messageId: MessageId, restoreFiles: boolean) => {
    void onRevertToTurnCount(turnCount, messageId, restoreFiles);
  };
  const onConfirmRevertStable = useStableCallback(onConfirmRevert);

  const onForkFromRun = async (input: {
    readonly sourceThreadId: ThreadId;
    readonly runId: RunId;
  }) => {
    if (!activeThread || activeEnvironmentUnavailable) return;
    const sourcePathname = (router.state.resolvedLocation ?? router.state.location).pathname;
    const targetThreadId = newThreadId();
    const targetThreadRef = scopeThreadRef(environmentId, targetThreadId);
    const result = await forkThreadFromRun({
      environmentId,
      input: {
        sourceThreadId: input.sourceThreadId,
        targetThreadId,
        runId: input.runId,
        title: m(msg`${{ title: activeThread.title }} fork`),
      },
    });
    if (result._tag === "Failure") {
      if (!isAtomCommandInterrupted(result)) {
        const error = squashAtomCommandFailure(result);
        setThreadError(
          activeThread.id,
          thrownErrorMessage(error, m) ?? m(msg("Failed to fork this response.")),
        );
      }
      return;
    }
    const targetThreadReady = await waitForThreadShell(targetThreadRef);
    if (!targetThreadReady) {
      setThreadError(
        activeThread.id,
        m(
          msg(
            "The fork was created, but its thread data did not reach this client. Reconnect and try opening it from the sidebar.",
          ),
        ),
      );
      return;
    }
    // The source is the chat on screen; latestLocation also holds a pending navigation away from it.
    if (router.latestLocation.pathname !== sourcePathname) return;
    await navigate({
      to: "/$environmentId/$threadId",
      params: buildThreadRouteParams(targetThreadRef),
    });
  };
  const onForkFromRunStable = useStableCallback(onForkFromRun);
  const onRevertTimelineTurn = (targetTurnCount: number, messageId: MessageId) => {
    void onRevertToTurnCountStable(targetTurnCount, messageId);
  };
  const onRevertTimelineTurnStable = useStableCallback(onRevertTimelineTurn);
  return {
    branchVibeTurn,
    onConfirmRevertStable,
    onForkFromRunStable,
    onRevertTimelineTurnStable,
  };
}
