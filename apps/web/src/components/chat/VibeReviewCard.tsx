import { validToolInput, type VibeReview } from "@t3tools/shared/vibePrefill";
import { BrainIcon, WrenchIcon, MessageSquareIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ComposerBanner } from "./ComposerBanner";
import { cn } from "~/lib/utils";

const endpoint = "/api/vibe-custom/review";

export function VibeReviewCard({ threadId, running }: { threadId: string; running: boolean }) {
  const [review, setReview] = useState<VibeReview | null>(null);
  const [draft, setDraft] = useState<{ id: string; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [offline, setOffline] = useState(false);
  const revision = useRef(0);
  useEffect(() => {
    const controller = new AbortController();
    let timer: number | undefined;
    async function refresh() {
      const version = revision.current;
      try {
        const res = await fetch(endpoint + "?" + new URLSearchParams({ threadId }), {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!res.ok) throw Error();
        const view = (await res.json()) as VibeReview | null;
        if (!controller.signal.aborted && version === revision.current) {
          setReview(view);
          setOffline(false);
        }
      } catch {
        if (!controller.signal.aborted) setOffline(true);
      }
      if (!controller.signal.aborted && (running || review?.pending))
        timer = window.setTimeout(refresh, 1000);
    }
    void refresh();
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [threadId, running, review?.pending?.id]);
  const step = review?.pending;
  const stale = draft && draft.id !== step?.id;
  const invalid = draft && (!draft.text.trim() || (step?.tool && !validToolInput(draft.text)));
  async function decide(action: "approve" | "edit" | "retry" | "stop") {
    if (!step || busy || stale) return;
    setBusy(true);
    setError("");
    revision.current++;
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ threadId, id: step.id, action, text: draft?.text }),
      });
      const data = await res.json();
      if (!res.ok) throw Error(data.error || "Could not apply this decision.");
      setReview(data);
      setDraft(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not reach T3.");
    } finally {
      revision.current++;
      setBusy(false);
    }
  }
  if (!review && !draft && !(offline && running)) return null;
  if (!running && !draft && !step && !review?.history.length && !review?.stopped) return null;
  const response = step?.kind === "response";
  const Icon = step?.tool ? WrenchIcon : response ? MessageSquareIcon : BrainIcon;
  const secondary = "rounded-lg px-3 py-2 font-medium hover:bg-accent disabled:opacity-50";
  const primary =
    "rounded-lg bg-primary px-3 py-2 font-medium text-primary-foreground disabled:opacity-50";
  return (
    <ComposerBanner.Attachment>
      <ComposerBanner.Root className="px-3 py-2">
        <div
          className="flex min-w-0 flex-col gap-2 text-xs"
          onKeyDown={(e) => {
            e.stopPropagation();
            if (e.nativeEvent.isComposing || busy) return;
            if (e.key === "Escape") setDraft(null);
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && !invalid && !offline && !stale) {
              e.preventDefault();
              void decide(draft ? "edit" : "approve");
            }
          }}
        >
          {review && review.history.length > 0 && (
            <details className="text-muted-foreground">
              <summary className="cursor-pointer">
                {review.stopped ? "Stopped · " : ""}
                {review.history.at(-1)?.number} reviewed
              </summary>
              <div className="mt-1 max-h-24 overflow-auto">
                {review.history.map((item) => (
                  <div key={item.number}>
                    Step {item.number} · {item.tool ?? (item.kind === "response" ? "Response" : "Thought")} ·{" "}
                    {item.edited ? "Edited" : "Approved"}
                  </div>
                ))}
              </div>
            </details>
          )}
          {offline && running && <div role="alert">Can’t reach step review. Reconnecting…</div>}
          {stale ? (
            <div className="space-y-2">
              <p>This step changed while you were editing.</p>
              <textarea readOnly className="w-full" value={draft.text} />
              <button
                type="button"
                className={secondary}
                onClick={() => void navigator.clipboard.writeText(draft.text)}
              >
                Copy my edit
              </button>
              <button
                type="button"
                className={secondary}
                onClick={() => {
                  setDraft(null);
                  setError("");
                }}
              >
                Dismiss
              </button>
            </div>
          ) : step ? (
            <>
              <div className="flex items-center gap-2 font-medium" role="status">
                <Icon className="size-4 shrink-0 text-primary" />
                <span className="truncate">
                  Step {step.number} · {step.tool ? "Tool call · " + step.tool : response ? "Response" : "Thought"}
                </span>
                <span className="ml-auto shrink-0 text-muted-foreground">Paused</span>
              </div>
              <div className="max-h-[34dvh] overflow-auto rounded-xl border border-border/70 bg-background/70 p-3 text-[13px] leading-5">
                {step.seed && (
                  <div className="mb-2 border-l-2 border-primary/50 pl-2 whitespace-pre-wrap wrap-anywhere text-muted-foreground">
                    <span className="font-medium text-primary">{response ? "Reply opener" : "Your thought"} · </span>
                    {step.seed}
                  </div>
                )}
                {draft ? (
                  <textarea
                    autoFocus
                    aria-label={step.tool ? "Tool arguments" : response ? "Replacement response" : "Replacement thought"}
                    className={cn(
                      "block min-h-24 w-full resize-y bg-transparent outline-none [field-sizing:content]",
                      step.tool && "font-mono",
                    )}
                    value={draft.text}
                    disabled={busy}
                    onChange={(e) => setDraft({ ...draft, text: e.target.value })}
                  />
                ) : (
                  <div
                    className={cn("whitespace-pre-wrap wrap-anywhere", step.tool && "font-mono")}
                  >
                    {step.text}
                  </div>
                )}
              </div>
              {draft && (
                <p className="text-muted-foreground">
                  {invalid
                    ? step.tool
                      ? "Enter a valid JSON object."
                      : response ? "Enter a response." : "Enter a thought."
                    : step.tool
                      ? "Only these arguments will be sent to Vibe."
                      : response ? "Your edit will replace the proposed response." : "Mistral will generate a new response from your edit."}
                </p>
              )}
              {error && (
                <p role="alert" className="text-destructive">
                  {error}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-1 [&_button]:px-2">
                <button
                  type="button"
                  className={cn(secondary, "mr-auto text-destructive")}
                  disabled={busy}
                  onClick={() => void decide("stop")}
                >
                  Stop
                </button>
                {!draft && <button type="button" disabled={busy || offline} className={secondary}
                  title="Discard this proposal and regenerate the pending response"
                  onClick={()=>void decide("retry")}>Retry</button>}
                <button
                  type="button"
                  className={cn(secondary, "border border-border")}
                  disabled={busy}
                  onClick={() => {
                    setError("");
                    setDraft(draft ? null : { id: step.id, text: step.text });
                  }}
                >
                  {draft ? "Discard edit" : "Edit"}
                </button>
                <button
                  type="button"
                  className={primary}
                  disabled={busy || !!invalid || offline}
                  onClick={() => void decide(draft ? "edit" : "approve")}
                >
                  {draft ? "Apply edit" : "Approve"}
                </button>
              </div>
            </>
          ) : (
            !review?.history.length && (
              <div role="status">
                {review?.stopped
                  ? "Stopped during review"
                  : running
                    ? "Step-by-step · Waiting for Mistral…"
                    : "Step-by-step"}
              </div>
            )
          )}
        </div>
      </ComposerBanner.Root>
    </ComposerBanner.Attachment>
  );
}
