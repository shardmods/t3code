import {
  BrainIcon,
  CheckIcon,
  PencilIcon,
  PinIcon,
  PlusIcon,
  RefreshCwIcon,
  SparklesIcon,
  XIcon,
} from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "~/lib/utils";
import { Button } from "../ui/button";
import { Popover, PopoverPopup, PopoverTrigger } from "../ui/popover";
import { ComposerBanner } from "./ComposerBanner";
import { ComposerControl, type ComposerControlSize } from "./ComposerControl";
import {
  EMPTY_VIBE_CUSTOM_THREAD_STATE,
  isMistralLarge4Model,
  useVibeCustomStore,
  type VibePrefillUiOption,
} from "./vibeCustomStore";

const UI_OPTIONS: ReadonlyArray<{ id: VibePrefillUiOption; label: string }> = [
  { id: "drawer", label: "Drawer" },
  { id: "popover", label: "Popover" },
  { id: "inline", label: "Inline" },
];

export function useEnsureVibeCustomSynced(threadId: string | null, enabled: boolean) {
  const loadProfiles = useVibeCustomStore((s) => s.loadProfiles);
  const loadThreadState = useVibeCustomStore((s) => s.loadThreadState);

  useEffect(() => {
    if (!enabled) return;
    void loadProfiles();
    if (threadId) {
      void loadThreadState(threadId);
    }
  }, [enabled, threadId, loadProfiles, loadThreadState]);
}

function PrefillEditorBody(props: {
  readonly threadId: string;
  readonly selectedModel: string;
  readonly currentEffort: string | null;
  readonly onSwitchEffortLow?: (() => void) | undefined;
  readonly onHide?: (() => void) | undefined;
  readonly compact?: boolean;
}) {
  const { threadId, selectedModel, currentEffort, onSwitchEffortLow, onHide, compact = false } =
    props;
  const threadState = useVibeCustomStore(
    (s) => s.threadStates[threadId] ?? EMPTY_VIBE_CUSTOM_THREAD_STATE,
  );
  const uiOption = useVibeCustomStore((s) => s.uiOption);
  const patchThreadState = useVibeCustomStore((s) => s.patchThreadState);
  const setUiOption = useVibeCustomStore((s) => s.setUiOption);

  const normalizedEffort = (currentEffort ?? "").toLowerCase();
  const showLowEffortNudge =
    isMistralLarge4Model(selectedModel) &&
    threadState.reasoningPrefill.trim().length > 0 &&
    normalizedEffort !== "" &&
    normalizedEffort !== "low";

  return (
    <div className={cn("flex flex-col gap-2", compact ? "p-1" : "px-3 py-2")}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-primary">
          <BrainIcon className="size-3.5 shrink-0" />
          <span>Thought prefill</span>
          {threadState.reasoningPrefillPinned ? (
            <span className="rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
              Pinned
            </span>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Scope toggle: This turn vs Pin */}
          <div
            className="inline-flex items-center rounded-md border border-border/70 bg-background/60 p-0.5 text-[11px]"
            role="group"
            aria-label="Prefill scope"
          >
            <button
              type="button"
              onClick={() =>
                patchThreadState(threadId, { reasoningPrefillPinned: false })
              }
              className={cn(
                "rounded px-1.5 py-0.5 transition-colors",
                !threadState.reasoningPrefillPinned
                  ? "bg-accent font-medium text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              This turn
            </button>
            <button
              type="button"
              onClick={() =>
                patchThreadState(threadId, { reasoningPrefillPinned: true })
              }
              className={cn(
                "inline-flex items-center gap-1 rounded px-1.5 py-0.5 transition-colors",
                threadState.reasoningPrefillPinned
                  ? "bg-accent font-medium text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <PinIcon className="size-2.5" />
              Pin
            </button>
          </div>

          {/* Live layout option switcher */}
          <div
            className="inline-flex items-center rounded-md border border-border/70 bg-background/60 p-0.5 text-[10.5px]"
            role="group"
            aria-label="Prefill UI layout"
            title="Switch reasoning prefill UI style"
          >
            {UI_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setUiOption(threadId, opt.id)}
                className={cn(
                  "rounded px-1.5 py-0.5 transition-colors",
                  uiOption === opt.id
                    ? "bg-primary/15 font-medium text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {threadState.reasoningPrefill.trim().length > 0 ? (
            <button
              type="button"
              onClick={() =>
                patchThreadState(threadId, {
                  reasoningPrefill: "",
                  reasoningPrefillPinned: false,
                })
              }
              className="rounded px-1.5 py-0.5 text-[11px] text-muted-foreground hover:bg-accent hover:text-foreground"
              title="Clear thought prefill"
            >
              Clear
            </button>
          ) : null}

          {onHide ? (
            <button
              type="button"
              onClick={onHide}
              className="rounded p-0.5 text-muted-foreground hover:bg-accent hover:text-foreground"
              aria-label="Hide thought prefill"
            >
              <XIcon className="size-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      <textarea
        value={threadState.reasoningPrefill}
        onChange={(e) =>
          patchThreadState(
            threadId,
            { reasoningPrefill: e.target.value },
            { debounceMs: 180 },
          )
        }
        rows={compact ? 3 : 2}
        placeholder="Steer Mistral Large 4's opening thought for this reply…"
        className="w-full resize-none rounded-lg border border-border/60 bg-background/50 px-2.5 py-1.5 text-xs italic leading-relaxed text-foreground placeholder:text-muted-foreground/70 focus:border-primary/60 focus:outline-none"
      />

      {showLowEffortNudge ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-warning/35 bg-warning/10 px-2.5 py-1.5 text-[11.5px] text-foreground/90">
          <span>
            <strong>{currentEffort}</strong> effort re-thinks and can override prefills on Mistral
            Large 4.
          </span>
          {onSwitchEffortLow ? (
            <Button
              type="button"
              size="xs"
              variant="outline"
              onClick={onSwitchEffortLow}
              className="h-6 border-warning/50 px-2 text-[11px] font-medium text-warning hover:bg-warning/15"
            >
              Switch to Low
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Profile picker pill in the composer footer for Mistral Vibe threads.
 * Lists every profile from ~/.vibe-custom/profiles/* plus Default (Vibe) and inline system-prompt editing.
 */
export function ComposerVibeProfileControl(props: {
  readonly threadId: string;
  readonly size: ComposerControlSize;
}) {
  const { threadId, size } = props;
  const profiles = useVibeCustomStore((s) => s.profiles);
  const profilesLoading = useVibeCustomStore((s) => s.profilesLoading);
  const loadProfiles = useVibeCustomStore((s) => s.loadProfiles);
  const saveProfile = useVibeCustomStore((s) => s.saveProfile);
  const patchThreadState = useVibeCustomStore((s) => s.patchThreadState);
  const threadState = useVibeCustomStore(
    (s) => s.threadStates[threadId] ?? EMPTY_VIBE_CUSTOM_THREAD_STATE,
  );

  const [open, setOpen] = useState(false);
  const [editingPrompt, setEditingPrompt] = useState(false);
  const [draftPrompt, setDraftPrompt] = useState("");
  const [newProfileName, setNewProfileName] = useState("");
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const activeProfile = threadState.profileName
    ? profiles.find((p) => p.name === threadState.profileName) ?? null
    : null;
  const hasOverride =
    threadState.systemPromptOverride !== null && threadState.systemPromptOverride.trim().length > 0;
  const activeLabel = hasOverride
    ? threadState.profileName
      ? `${threadState.profileName}*`
      : "Custom prompt"
    : threadState.profileName ?? "Default";
  const isCustomActive = threadState.profileName !== null || hasOverride;

  const openEditor = () => {
    setDraftPrompt(
      threadState.systemPromptOverride ?? activeProfile?.prompt ?? "",
    );
    setNewProfileName(threadState.profileName ?? "");
    setSaveError(null);
    setEditingPrompt(true);
  };

  const applyThreadOverride = () => {
    patchThreadState(threadId, {
      systemPromptOverride: draftPrompt.trim() ? draftPrompt : null,
    });
    setEditingPrompt(false);
    setOpen(false);
  };

  const handleSaveAsProfile = async () => {
    const cleanName = newProfileName.trim().toLowerCase();
    if (!cleanName) {
      setSaveError("Enter a profile name (e.g. rp4).");
      return;
    }
    setSaving(true);
    setSaveError(null);
    try {
      const saved = await saveProfile({
        name: cleanName,
        prompt: draftPrompt,
        tools: activeProfile?.tools ?? ["bash"],
      });
      patchThreadState(threadId, {
        profileName: saved.name,
        systemPromptOverride: null,
      });
      setEditingPrompt(false);
      setOpen(false);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Failed to save profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Popover
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (nextOpen) {
          setEditingPrompt(false);
          void loadProfiles(true);
        }
      }}
    >
      <PopoverTrigger
        render={
          <ComposerControl
            size={size}
            aria-pressed={isCustomActive || open}
            className={cn(
              isCustomActive && "bg-primary/12 text-primary hover:bg-primary/18 hover:text-primary",
            )}
            title="Select Mistral Vibe profile / system prompt"
          />
        }
      >
        <SparklesIcon className="size-3.5 shrink-0" />
        <span data-composer-control-label className="max-w-28 truncate">
          {activeLabel}
        </span>
      </PopoverTrigger>
      <PopoverPopup
        side="top"
        align="start"
        className="w-84 max-w-[calc(100vw-2rem)] p-2"
      >
        {editingPrompt ? (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-foreground">
                System prompt{threadState.profileName ? ` (${threadState.profileName})` : ""}
              </span>
              <button
                type="button"
                onClick={() => setEditingPrompt(false)}
                className="rounded px-1.5 py-0.5 text-[11px] text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                Back
              </button>
            </div>
            <textarea
              value={draftPrompt}
              onChange={(e) => setDraftPrompt(e.target.value)}
              rows={7}
              placeholder="Write or edit the system prompt for Mistral Vibe…"
              className="w-full resize-y rounded-lg border border-border bg-background px-2.5 py-2 font-mono text-xs leading-relaxed text-foreground focus:border-primary focus:outline-none"
            />
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={newProfileName}
                onChange={(e) => setNewProfileName(e.target.value)}
                placeholder="profile name (optional, e.g. rp4)"
                className="h-7 min-w-0 flex-1 rounded-md border border-border bg-background px-2 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
              <Button
                type="button"
                size="xs"
                variant="outline"
                disabled={saving}
                onClick={() => void handleSaveAsProfile()}
                className="h-7 shrink-0 px-2 text-xs"
              >
                <PlusIcon className="size-3" />
                Save profile
              </Button>
            </div>
            {saveError ? <p className="text-[11px] text-destructive">{saveError}</p> : null}
            <div className="flex items-center justify-end gap-1.5 pt-1">
              <Button
                type="button"
                size="xs"
                variant="ghost"
                onClick={() => {
                  patchThreadState(threadId, { systemPromptOverride: null });
                  setEditingPrompt(false);
                }}
              >
                Reset override
              </Button>
              <Button type="button" size="xs" onClick={applyThreadOverride}>
                Use for this thread
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between px-1.5 pb-1">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                Vibe Profiles (~/.vibe-custom)
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={openEditor}
                  className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] text-muted-foreground hover:bg-accent hover:text-foreground"
                  title="Edit system prompt or create profile"
                >
                  <PencilIcon className="size-3" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => void loadProfiles(true)}
                  className="rounded p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
                  title="Reload profiles from disk"
                >
                  <RefreshCwIcon className={cn("size-3", profilesLoading && "animate-spin")} />
                </button>
              </div>
            </div>

            <div className="max-h-64 space-y-0.5 overflow-y-auto">
              {/* Default pass-through option */}
              <button
                type="button"
                onClick={() => {
                  patchThreadState(threadId, {
                    profileName: null,
                    systemPromptOverride: null,
                  });
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-start justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-accent",
                  threadState.profileName === null && !hasOverride && "bg-accent/70",
                )}
              >
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-medium text-foreground">Default (Vibe)</div>
                  <div className="truncate text-[11px] text-muted-foreground">
                    Use Mistral Vibe's built-in system prompt and tools
                  </div>
                </div>
                {threadState.profileName === null && !hasOverride ? (
                  <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-primary" />
                ) : null}
              </button>

              {profiles.map((profile) => {
                const selected = threadState.profileName === profile.name && !hasOverride;
                return (
                  <button
                    key={profile.name}
                    type="button"
                    onClick={() => {
                      patchThreadState(threadId, {
                        profileName: profile.name,
                        systemPromptOverride: null,
                      });
                      setOpen(false);
                    }}
                    className={cn(
                      "flex w-full items-start justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-accent",
                      selected && "bg-accent/70",
                    )}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-medium text-foreground">
                          vibe-{profile.name}
                        </span>
                        <span className="rounded bg-muted px-1 py-0.25 text-[10px] text-muted-foreground">
                          {profile.tools.length > 0 ? profile.tools.join(", ") : "no tools"}
                        </span>
                      </div>
                      <div className="line-clamp-1 text-[11px] text-muted-foreground">
                        {profile.promptPreview || "(empty prompt)"}
                      </div>
                    </div>
                    {selected ? (
                      <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-primary" />
                    ) : null}
                  </button>
                );
              })}

              {profiles.length === 0 ? (
                <div className="px-2 py-2 text-[11px] text-muted-foreground">
                  No profiles found in ~/.vibe-custom/profiles. Click Edit to create one.
                </div>
              ) : null}
            </div>
          </div>
        )}
      </PopoverPopup>
    </Popover>
  );
}

/**
 * Thought prefill trigger pill in the composer footer.
 * In "popover" mode it opens a Popover directly above the pill;
 * in "drawer" and "inline" modes it toggles the attached drawer or inline composer strip.
 */
export function ComposerVibeThoughtControl(props: {
  readonly threadId: string;
  readonly selectedModel: string;
  readonly currentEffort: string | null;
  readonly onSwitchEffortLow?: (() => void) | undefined;
  readonly size: ComposerControlSize;
}) {
  const { threadId, selectedModel, currentEffort, onSwitchEffortLow, size } = props;
  const uiOption = useVibeCustomStore((s) => s.uiOption);
  const drawerOpen = useVibeCustomStore((s) => Boolean(s.drawerOpenByThread[threadId]));
  const toggleDrawerOpen = useVibeCustomStore((s) => s.toggleDrawerOpen);
  const threadState = useVibeCustomStore(
    (s) => s.threadStates[threadId] ?? EMPTY_VIBE_CUSTOM_THREAD_STATE,
  );
  const [popoverOpen, setPopoverOpen] = useState(false);

  const hasPrefill = threadState.reasoningPrefill.trim().length > 0;
  const isActive =
    (uiOption === "popover" ? popoverOpen : drawerOpen) || hasPrefill;

  const triggerButton = (
    <ComposerControl
      size={size}
      aria-pressed={isActive}
      onClick={uiOption === "popover" ? undefined : () => toggleDrawerOpen(threadId)}
      className={cn(
        isActive && "bg-primary/12 text-primary hover:bg-primary/18 hover:text-primary",
      )}
      title="Prefill Mistral reasoning / opening thought"
    >
      <BrainIcon className="size-3.5 shrink-0" />
      <span data-composer-control-label>Thought</span>
      {hasPrefill ? (
        <span
          className="size-1.5 rounded-full bg-primary"
          aria-hidden="true"
        />
      ) : null}
    </ComposerControl>
  );

  if (uiOption !== "popover") {
    return triggerButton;
  }

  return (
    <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
      <PopoverTrigger render={triggerButton} />
      <PopoverPopup side="top" align="end" className="w-96 max-w-[calc(100vw-2rem)] p-2">
        <PrefillEditorBody
          threadId={threadId}
          selectedModel={selectedModel}
          currentEffort={currentEffort}
          onSwitchEffortLow={onSwitchEffortLow}
          onHide={() => setPopoverOpen(false)}
          compact
        />
      </PopoverPopup>
    </Popover>
  );
}

/**
 * Attached drawer (Option A: "drawer") or collapsed pinned indicator strip (for Drawer & Popover modes).
 * Mounts inside <ComposerBanner.Column> right above the composer card.
 */
export function ComposerVibePrefillBanner(props: {
  readonly threadId: string;
  readonly selectedModel: string;
  readonly currentEffort: string | null;
  readonly onSwitchEffortLow?: (() => void) | undefined;
}) {
  const { threadId, selectedModel, currentEffort, onSwitchEffortLow } = props;
  const uiOption = useVibeCustomStore((s) => s.uiOption);
  const drawerOpen = useVibeCustomStore((s) => Boolean(s.drawerOpenByThread[threadId]));
  const setDrawerOpen = useVibeCustomStore((s) => s.setDrawerOpen);
  const patchThreadState = useVibeCustomStore((s) => s.patchThreadState);
  const threadState = useVibeCustomStore(
    (s) => s.threadStates[threadId] ?? EMPTY_VIBE_CUSTOM_THREAD_STATE,
  );

  const hasPrefill = threadState.reasoningPrefill.trim().length > 0;

  // Option A expanded attached drawer
  if (uiOption === "drawer" && drawerOpen) {
    return (
      <ComposerBanner.Attachment data-vibe-prefill-drawer="true">
        <ComposerBanner.Root variant="default" className="p-0">
          <PrefillEditorBody
            threadId={threadId}
            selectedModel={selectedModel}
            currentEffort={currentEffort}
            onSwitchEffortLow={onSwitchEffortLow}
            onHide={() => setDrawerOpen(threadId, false)}
          />
        </ComposerBanner.Root>
      </ComposerBanner.Attachment>
    );
  }

  // Collapsed pinned indicator (when drawer/inline is hidden or popover is closed, and a pinned prefill is active)
  if (
    hasPrefill &&
    threadState.reasoningPrefillPinned &&
    (uiOption === "popover" || !drawerOpen)
  ) {
    return (
      <ComposerBanner.Attachment data-vibe-prefill-pinned-strip="true">
        <ComposerBanner.Root variant="info" className="px-3 py-1.5">
          <div className="flex w-full items-center justify-between gap-2 text-xs">
            <button
              type="button"
              onClick={() => setDrawerOpen(threadId, true)}
              className="flex min-w-0 flex-1 items-center gap-1.5 text-left"
            >
              <PinIcon className="size-3 shrink-0 text-primary" />
              <span className="shrink-0 font-medium text-primary">Pinned thought:</span>
              <span className="truncate italic text-muted-foreground">
                {threadState.reasoningPrefill.trim()}
              </span>
            </button>
            <button
              type="button"
              onClick={() =>
                patchThreadState(threadId, {
                  reasoningPrefill: "",
                  reasoningPrefillPinned: false,
                })
              }
              className="rounded p-0.5 text-muted-foreground hover:bg-accent hover:text-foreground"
              aria-label="Clear pinned thought"
            >
              <XIcon className="size-3.5" />
            </button>
          </div>
        </ComposerBanner.Root>
      </ComposerBanner.Attachment>
    );
  }

  return null;
}

/**
 * Option C ("inline"): renders directly inside the top of the rounded composer surface,
 * right above the main prompt editor.
 */
export function ComposerVibePrefillInlineStrip(props: {
  readonly threadId: string;
  readonly selectedModel: string;
  readonly currentEffort: string | null;
  readonly onSwitchEffortLow?: (() => void) | undefined;
}) {
  const { threadId, selectedModel, currentEffort, onSwitchEffortLow } = props;
  const uiOption = useVibeCustomStore((s) => s.uiOption);
  const drawerOpen = useVibeCustomStore((s) => Boolean(s.drawerOpenByThread[threadId]));
  const setDrawerOpen = useVibeCustomStore((s) => s.setDrawerOpen);

  if (uiOption !== "inline" || !drawerOpen) {
    return null;
  }

  return (
    <div
      data-vibe-prefill-inline="true"
      className="border-b border-dashed border-border/70 bg-muted/25 rounded-t-2xl"
    >
      <PrefillEditorBody
        threadId={threadId}
        selectedModel={selectedModel}
        currentEffort={currentEffort}
        onSwitchEffortLow={onSwitchEffortLow}
        onHide={() => setDrawerOpen(threadId, false)}
      />
    </div>
  );
}
