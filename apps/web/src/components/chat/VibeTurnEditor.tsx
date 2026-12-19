import type { RunId, MessageId } from "@t3tools/contracts/baseSchemas";
import { turnPrefill, type VibeTurnPrefill } from "@t3tools/shared/vibePrefill";
import { BrainIcon, GitForkIcon, MessageSquareIcon, PencilIcon, TextCursorInputIcon } from "lucide-react";
import { createContext, use, useState, type ReactNode } from "react";
import { useStableCallback } from "../../hooks/useStableCallback";
import type { ChatMessage } from "../../types";
import { Button } from "../ui/button";
import { Dialog, DialogPopup, DialogTitle, DialogDescription } from "../ui/dialog";
import { cn } from "~/lib/utils";
import { readVibeMessage, useVibeCustomStore, EMPTY_VIBE_CUSTOM_THREAD_STATE } from "./vibeCustomStore";

export type EditTarget =
  | { kind: "user"; messageId: MessageId }
  | { kind: "thought" | "reply"; runId: RunId; text: string };

export interface VibeBranchDraft {
  retry?: boolean;
  message: ChatMessage;
  prefill: VibeTurnPrefill;
}

const EditContext = createContext<((target: EditTarget, retry?: boolean) => void) | null>(null);

export function useVibeEditing() { return use(EditContext) !== null; }

export function VibeEditButton({ target }: { target: EditTarget }) {
  const edit = use(EditContext);
  if (!edit) return null;
  const label = target.kind === "user" ? "Rewrite in a branch" :
    target.kind === "thought" ? "Edit thought" : "Edit reply";
  return (
    <>
    {target.kind==="thought" && <Button type="button" size="xs" variant="outline"
      title="Regenerate in a new branch using this thought" aria-label="Retry from thought"
      onClick={(event)=>{event.stopPropagation();edit(target,true);}}>
      <GitForkIcon className="size-3"/> Retry from here
    </Button>}
    <Button type="button" size="xs" variant="ghost" title={label} aria-label={label}
      onClick={(event) => {
        event.stopPropagation();
        edit(target);
      }}>
      <PencilIcon className="size-3" />
      {target.kind === "thought" && label}
    </Button>
    </>
  );
}

export function VibeEditHost({ enabled, children, threadId, resolve, branch }: {
  enabled: boolean;
  children: ReactNode;
  threadId: string;
  resolve: (target: EditTarget) => ChatMessage | undefined;
  branch: (draft: VibeBranchDraft) => Promise<void>;
}) {
  const [editor, setEditor] = useState<{
    target: EditTarget;
    message: ChatMessage;
    prefill: VibeTurnPrefill;
    legacy: boolean;
  } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function edit(target: EditTarget, retry=false) {
    if (busy) return;
    setError("");
    setBusy(true);
    try {
      const message = resolve(target);
      if (!message) throw new Error("Load the original prompt in this thread before editing the turn.");
      const saved = await readVibeMessage(threadId, message.id);
      const current = useVibeCustomStore.getState().threadStates[threadId];
      const prefill = saved ?? turnPrefill(current ?? EMPTY_VIBE_CUSTOM_THREAD_STATE);
      if (retry && target.kind === "thought") {
        await branch({message, retry:true, prefill:{...prefill, reasoningPrefill:target.text,
          replyPrefill:saved?.replyPrefill ?? ""}});
        return;
      }
      setEditor({
        target, message, legacy: !saved,
        prefill: {
          ...prefill,
          ...(target.kind === "thought" ? { reasoningPrefill: target.text } : {}),
          ...(target.kind === "reply" ? { replyPrefill: target.text } : {}),
        },
      });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not open the turn.");
    } finally {
      setBusy(false);
    }
  }

  const openEditor = useStableCallback(edit);

  function close() {
    if (busy) return;
    setEditor(null);
    setError("");
  }

  async function save() {
    if (!editor || busy) return;
    setBusy(true);
    setError("");
    try {
      await branch(editor);
      setEditor(null);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not open a branch.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <EditContext value={enabled ? openEditor : null}>
      {children}
      {(editor || error || busy) && (
        <Dialog open onOpenChange={(open) => { if (!open) close(); }}>
          <DialogPopup className="flex max-h-[88dvh] max-w-2xl flex-col gap-0 overflow-hidden" showCloseButton={!busy}>
            <div className="px-5 pt-5 pb-3">
              <DialogTitle className="text-base font-semibold">Edit turn</DialogTitle>
              <DialogDescription className="mt-1 text-xs text-muted-foreground">
                Review in a new branch before sending. The original stays intact.
              </DialogDescription>
            </div>
            {editor && (
              <div className="min-h-0 space-y-3 overflow-y-auto px-5 pb-4">
                {editor.legacy && <p className="text-xs text-muted-foreground">No saved pair for this turn. Check both fields before continuing.</p>}
                {(["user", "thought", "reply"] as const).map((kind) => {
                  const selected = editor.target.kind === kind;
                  const Icon = kind === "user" ? MessageSquareIcon : kind === "thought" ? BrainIcon : TextCursorInputIcon;
                  const field = kind === "thought" ? "reasoningPrefill" : "replyPrefill";
                  return (
                    <label key={kind} className="block space-y-1.5">
                      <span className="flex items-center gap-2 text-xs font-medium">
                        <Icon className="size-3.5 text-muted-foreground" />
                        {kind === "user" ? "Your message" : kind === "thought" ? "Thought" : "Reply opener"}
                      </span>
                      <textarea
                        autoFocus={selected}
                        disabled={busy}
                        rows={selected ? 6 : 2}
                        className={cn("block w-full resize-y rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm leading-relaxed outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/10", selected && "bg-background")}
                        value={kind === "user" ? editor.message.text : editor.prefill[field]}
                        placeholder={kind === "reply" ? "The model continues after these words…" : kind === "user" ? "Your prompt…" : "Optional"}
                        onChange={(event) => {
                          const text = event.target.value;
                          setEditor(kind === "user"
                            ? { ...editor, message: { ...editor.message, text } }
                            : { ...editor, prefill: { ...editor.prefill, [field]: text } });
                        }}
                      />
                    </label>
                  );
                })}
              </div>
            )}
            {error && <p role="alert" className="px-5 pb-3 text-sm text-destructive">{error}</p>}
            <div className="flex justify-end gap-2 border-t border-border/60 px-5 py-3">
              <Button type="button" variant="ghost" disabled={busy} onClick={close}>Cancel</Button>
              <Button type="button" disabled={!editor || busy || (!editor.message.text.trim() && !editor.message.attachments?.length)} onClick={save}>
                <GitForkIcon className="size-4" />
                {busy ? "Preparing…" : "Open branch"}
              </Button>
            </div>
          </DialogPopup>
        </Dialog>
      )}
    </EditContext>
  );
}
