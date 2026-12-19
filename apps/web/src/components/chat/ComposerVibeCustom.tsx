import { automaticPrefixModel, nativePrefixModels } from "@t3tools/shared/vibePrefill";
import {
  BrainIcon,
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  PencilIcon,
  PinIcon,
  PlusIcon,
  RefreshCwIcon,
  SparklesIcon,
  TextCursorInputIcon,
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
  type VibeCustomProfile,
} from "./vibeCustomStore";

const KNOWN_VIBE_TOOLS: ReadonlyArray<string> = [
  "bash",
  "read_file",
  "write_file",
  "edit",
  "wait",
  "skill",
  "search_tool_functions",
  "run_typescript",
];

function suggestCloneName(baseName: string, existingNames: ReadonlySet<string>): string {
  const first = `${baseName}-copy`;
  if (!existingNames.has(first)) return first;
  for (let i = 2; i < 100; i++) {
    const candidate = `${baseName}-${i}`;
    if (!existingNames.has(candidate)) return candidate;
  }
  return `${baseName}-${Date.now().toString().slice(-4)}`;
}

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

/**
 * Profile picker pill in the composer footer for Mistral Vibe threads.
 * Lists every profile from ~/.vibe-custom/profiles/* plus Default (Vibe) and inline system-prompt editing.
 */
export function ComposerVibeProfileControl(props: {
  readonly threadId: string;
  readonly size: ComposerControlSize;
  readonly hidden?: boolean;
}) {
  const { threadId, size, hidden = false } = props;
  const profiles = useVibeCustomStore((s) => s.profiles);
  const profilesLoading = useVibeCustomStore((s) => s.profilesLoading);
  const loadProfiles = useVibeCustomStore((s) => s.loadProfiles);
  const saveProfile = useVibeCustomStore((s) => s.saveProfile);
  const patchThreadState = useVibeCustomStore((s) => s.patchThreadState);
  const threadState = useVibeCustomStore(
    (s) => s.threadStates[threadId] ?? EMPTY_VIBE_CUSTOM_THREAD_STATE,
  );

  const [open, setOpen] = useState(false);
  const [editorMode, setEditorMode] = useState<null | "edit" | "clone" | "new">(null);
  const [sourceProfileName, setSourceProfileName] = useState<string | null>(null);
  const [draftPrompt, setDraftPrompt] = useState("");
  const [draftTools, setDraftTools] = useState<string[]>(["bash"]);
  const [profileNameInput, setProfileNameInput] = useState("");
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

  const openEditorForProfile = (profile: VibeCustomProfile, mode: "edit" | "clone") => {
    const existingNames = new Set(profiles.map((p) => p.name));
    setSourceProfileName(profile.name);
    setDraftPrompt(profile.prompt);
    setDraftTools([...profile.tools]);
    setProfileNameInput(
      mode === "clone" ? suggestCloneName(profile.name, existingNames) : profile.name,
    );
    setSaveError(null);
    setEditorMode(mode);
  };

  const openNewEditor = () => {
    setSourceProfileName(threadState.profileName);
    setDraftPrompt(threadState.systemPromptOverride ?? activeProfile?.prompt ?? "");
    setDraftTools(activeProfile ? [...activeProfile.tools] : ["bash"]);
    setProfileNameInput(threadState.profileName ?? "");
    setSaveError(null);
    setEditorMode("new");
  };

  const toggleDraftTool = (tool: string) => {
    setDraftTools((prev) =>
      prev.includes(tool) ? prev.filter((item) => item !== tool) : [...prev, tool],
    );
  };

  const applyThreadOverride = () => {
    patchThreadState(threadId, {
      systemPromptOverride: draftPrompt.trim() ? draftPrompt : null,
    });
    setEditorMode(null);
    setOpen(false);
  };

  const handleSaveAsProfile = async () => {
    const cleanName = profileNameInput.trim().toLowerCase();
    if (!cleanName) {
      setSaveError("Enter a profile name (e.g. rp5).");
      return;
    }
    if (editorMode === "clone" && profiles.some((p) => p.name === cleanName)) {
      setSaveError(`vibe-${cleanName} already exists — pick a new name for the clone.`);
      return;
    }
    setSaving(true);
    setSaveError(null);
    try {
      const saved = await saveProfile({
        name: cleanName,
        prompt: draftPrompt,
        tools: draftTools,
      });
      patchThreadState(threadId, {
        profileName: saved.name,
        systemPromptOverride: null,
      });
      setEditorMode(null);
      setOpen(false);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Failed to save profile");
    } finally {
      setSaving(false);
    }
  };

  const toolChoices = Array.from(new Set([...KNOWN_VIBE_TOOLS, ...draftTools]));

  return (
    <Popover
      open={open && !hidden}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (nextOpen) {
          setEditorMode(null);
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
            title="Select, clone, or edit Mistral Vibe profile / system prompt"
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
        className={cn(
          "max-w-[calc(100vw-2rem)] p-2.5",
          editorMode !== null ? "w-[30rem]" : "w-96",
        )}
      >
        {editorMode !== null ? (
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-foreground">
                {editorMode === "clone" && sourceProfileName
                  ? `Clone vibe-${sourceProfileName}`
                  : editorMode === "edit" && sourceProfileName
                    ? `Edit vibe-${sourceProfileName}`
                    : "New Vibe profile / System prompt"}
              </span>
              <button
                type="button"
                onClick={() => setEditorMode(null)}
                className="rounded px-1.5 py-0.5 text-[11px] text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                Back
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="shrink-0 font-mono text-xs text-muted-foreground">vibe-</span>
              <input
                type="text"
                value={profileNameInput}
                onChange={(e) => {
                  setProfileNameInput(e.target.value);
                  setSaveError(null);
                }}
                autoFocus={editorMode === "clone"}
                placeholder="profile-name (lowercase, digits, - or _)"
                className="h-7 min-w-0 flex-1 rounded-md border border-border bg-background px-2 font-mono text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-medium text-muted-foreground">System prompt</span>
              <textarea
                value={draftPrompt}
                onChange={(e) => setDraftPrompt(e.target.value)}
                rows={10}
                placeholder="Write or edit the system prompt for Mistral Vibe…"
                className="min-h-40 max-h-96 w-full resize-y rounded-lg border border-border bg-background px-2.5 py-2 font-mono text-xs leading-relaxed text-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-medium text-muted-foreground">
                Allowed tools ({draftTools.length === 0 ? "none" : draftTools.length})
              </span>
              <div className="flex flex-wrap gap-1">
                {toolChoices.map((tool) => {
                  const enabled = draftTools.includes(tool);
                  return (
                    <button
                      key={tool}
                      type="button"
                      onClick={() => toggleDraftTool(tool)}
                      className={cn(
                        "rounded-md border px-1.5 py-0.5 font-mono text-[10.5px] transition-colors",
                        enabled
                          ? "border-primary/50 bg-primary/15 text-primary"
                          : "border-border/70 bg-background/50 text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {tool}
                    </button>
                  );
                })}
              </div>
            </div>

            {saveError ? <p className="text-[11px] text-destructive">{saveError}</p> : null}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-1">
                {hasOverride ? (
                  <Button
                    type="button"
                    size="xs"
                    variant="ghost"
                    onClick={() => {
                      patchThreadState(threadId, { systemPromptOverride: null });
                      setEditorMode(null);
                    }}
                  >
                    Reset override
                  </Button>
                ) : null}
                <Button
                  type="button"
                  size="xs"
                  variant="outline"
                  onClick={applyThreadOverride}
                >
                  This thread only
                </Button>
              </div>
              <Button
                type="button"
                size="xs"
                disabled={saving}
                onClick={() => void handleSaveAsProfile()}
              >
                {editorMode === "clone" ? (
                  <>
                    <CopyIcon className="size-3" />
                    Save clone &amp; select
                  </>
                ) : (
                  <>
                    <CheckIcon className="size-3" />
                    Save profile &amp; select
                  </>
                )}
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
                  onClick={openNewEditor}
                  className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] text-muted-foreground hover:bg-accent hover:text-foreground"
                  title="Create a new profile or custom thread prompt"
                >
                  <PlusIcon className="size-3" />
                  New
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

            <div className="max-h-72 space-y-0.5 overflow-y-auto">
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
                  <div
                    key={profile.name}
                    className={cn(
                      "group flex w-full items-start gap-1.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-accent",
                      selected && "bg-accent/70",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        patchThreadState(threadId, {
                          profileName: profile.name,
                          systemPromptOverride: null,
                        });
                        setOpen(false);
                      }}
                      className="min-w-0 flex-1 text-left"
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-medium text-foreground">
                          vibe-{profile.name}
                        </span>
                        <span className="rounded bg-muted px-1 py-0.25 text-[10px] text-muted-foreground">
                          {profile.tools.length > 0 ? profile.tools.join(", ") : "no tools"}
                        </span>
                        {selected ? (
                          <CheckIcon className="size-3 shrink-0 text-primary" />
                        ) : null}
                      </div>
                      <div className="line-clamp-1 text-[11px] text-muted-foreground">
                        {profile.promptPreview || "(empty prompt)"}
                      </div>
                    </button>
                    <div className="flex shrink-0 items-center gap-0.5 pt-0.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openEditorForProfile(profile, "clone");
                        }}
                        className="rounded p-1 text-muted-foreground hover:bg-background/80 hover:text-foreground"
                        title={`Clone vibe-${profile.name}`}
                        aria-label={`Clone vibe-${profile.name}`}
                      >
                        <CopyIcon className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openEditorForProfile(profile, "edit");
                        }}
                        className="rounded p-1 text-muted-foreground hover:bg-background/80 hover:text-foreground"
                        title={`Edit vibe-${profile.name}`}
                        aria-label={`Edit vibe-${profile.name}`}
                      >
                        <PencilIcon className="size-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}

              {profiles.length === 0 ? (
                <div className="px-2 py-2 text-[11px] text-muted-foreground">
                  No profiles found in ~/.vibe-custom/profiles. Click New to create one.
                </div>
              ) : null}
            </div>
          </div>
        )}
      </PopoverPopup>
    </Popover>
  );
}

export function ComposerVibeThoughtControl({
  threadId,
  size,
}: {
  readonly threadId: string;
  readonly size: ComposerControlSize;
}) {
  const open = useVibeCustomStore((s) => Boolean(s.drawerOpenByThread[threadId]));
  const toggle = useVibeCustomStore((s) => s.toggleDrawerOpen);
  const step = useVibeCustomStore((s) => s.threadStates[threadId]?.stepByStep);
  const active = useVibeCustomStore((s) => {
    const state = s.threadStates[threadId];
    return Boolean(state?.stepByStep || state?.reasoningPrefill.trim() || state?.replyPrefill?.trim());
  });

  return (
    <ComposerControl
      size={size}
      aria-expanded={open}
      aria-label="Thought and reply prefill"
      onClick={() => toggle(threadId)}
      className={cn((open || active) && "bg-primary/10 text-primary")}
      title="Thought and reply prefill"
    >
      <BrainIcon className="size-3.5 shrink-0" />
      <span data-composer-control-label>Prefill{step ? " · Step" : ""}</span>
      {active && <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />}
    </ComposerControl>
  );
}

export function ComposerVibePrefillBanner({
  threadId,
  selectedModel,
  currentEffort,
  onSwitchEffortLow,
}: {
  readonly threadId: string;
  readonly selectedModel: string;
  readonly currentEffort: string | null;
  readonly onSwitchEffortLow?: (() => void) | undefined;
}) {
  const open = useVibeCustomStore((s) => Boolean(s.drawerOpenByThread[threadId]));
  const setOpen = useVibeCustomStore((s) => s.setDrawerOpen);
  const patch = useVibeCustomStore((s) => s.patchThreadState);
  const state = useVibeCustomStore(
    (s) => s.threadStates[threadId] ?? EMPTY_VIBE_CUSTOM_THREAD_STATE,
  );
  const pinned = state.reasoningPrefillPinned;
  const thought = state.reasoningPrefill;
  const reply = state.replyPrefill ?? "";
  const summary = [thought.trim(), reply.trim()].filter(Boolean).join("  →  ");
  if (!open && !summary && !state.stepByStep) return null;

  const clear = () =>
    patch(threadId, { reasoningPrefill: "", replyPrefill: "", stepByStep: false, reasoningPrefillPinned: false });
  const pinLabel = pinned ? "Unpin prefill" : "Pin prefill for future turns";
  const iconButton =
    "inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring";
  const field =
    "w-full min-w-0 bg-transparent text-[13px] leading-5 text-foreground outline-none placeholder:text-muted-foreground/70";
  const automatic = automaticPrefixModel(selectedModel);
  const showLow = !state.stepByStep && !automatic && !state.nativePrefixEnabled && isMistralLarge4Model(selectedModel)
    && summary && currentEffort && currentEffort.toLowerCase() !== "low";

  return (
    <ComposerBanner.Attachment data-vibe-prefill-drawer={open}>
      <ComposerBanner.Root className="px-3 py-1.5">
        {!open ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOpen(threadId, true)}
              className="flex min-w-0 flex-1 items-center gap-2 py-1 text-left"
            >
              {pinned ? <PinIcon className="size-3.5 shrink-0 text-primary" /> : <BrainIcon className="size-3.5 shrink-0" />}
              <span className="shrink-0 font-medium">{pinned ? "Pinned" : "Next reply"}</span>
              <span className="truncate text-muted-foreground">{state.stepByStep ? "Step-by-step · " : ""}{summary}</span>
            </button>
            <button type="button" className={iconButton} aria-label="Clear prefill" onClick={clear}>
              <XIcon className="size-3.5" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-1" onKeyDown={(event) => {
            if (event.key === "Escape" && !event.nativeEvent.isComposing) {
              event.stopPropagation();
              setOpen(threadId, false);
            }
          }}>
            <div className="flex items-center gap-1 pb-1">
              <span className="mr-auto flex items-center gap-1.5 text-xs font-medium">
                {pinned ? "Pinned" : "This turn"}
                {automatic && !state.stepByStep && <span className="text-muted-foreground font-normal">· Native</span>}
              </span>
              {summary && (
                <button type="button" onClick={clear} className="px-1.5 text-muted-foreground hover:text-foreground">
                  Clear
                </button>
              )}
              <button
                type="button"
                aria-label={pinLabel}
                title={pinLabel}
                aria-pressed={pinned}
                onClick={() => patch(threadId, { reasoningPrefillPinned: !pinned })}
                className={cn(iconButton, pinned && "bg-primary/10 text-primary")}
              >
                <PinIcon className={cn("size-3.5", pinned && "fill-current")} />
              </button>
              <button type="button" className={iconButton} aria-label="Collapse prefill" onClick={() => setOpen(threadId, false)}>
                <ChevronDownIcon className="size-4" />
              </button>
            </div>
            <button type="button" role="switch" aria-label="Step-by-step" aria-checked={!!state.stepByStep}
              className={cn("mb-1 flex w-full items-center gap-3 rounded-xl border border-border/60 px-3 py-2 text-left", state.stepByStep && "border-primary/35 bg-primary/5")}
              onClick={()=>patch(threadId,{stepByStep:!state.stepByStep})}>
              <span className="flex-1">
                <span className="block text-xs font-medium">Step-by-step</span>
                <span className="block text-xs text-muted-foreground">Review each thought and tool call before continuing.</span>
              </span>
              <span className={cn("flex h-5 w-9 shrink-0 items-center rounded-full bg-muted-foreground/30 p-0.5",state.stepByStep && "bg-primary")}>
                <span className={cn("size-4 rounded-full bg-background shadow-sm transition-transform",state.stepByStep && "translate-x-4")}/>
              </span>
            </button>
            <div className="grid min-w-0 grid-cols-1 gap-2 pb-2 @lg:grid-cols-2">
              {(["reasoningPrefill", "replyPrefill"] as const).map((key) => {
                const isThought = key === "reasoningPrefill";
                const Icon = isThought ? BrainIcon : TextCursorInputIcon;
                return (
                  <label key={key} className="flex min-w-0 flex-col gap-1 rounded-xl border border-border/60 bg-background/55 px-3 py-2 focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10">
                    <span className="flex items-center gap-1.5 text-xs font-medium">
                      <Icon className="size-3.5 text-muted-foreground" />
                      {isThought ? "Thought" : "Reply opener"}
                    </span>
                    <textarea
                      value={isThought ? thought : reply}
                      rows={2}
                      onChange={(event) => patch(threadId, { [key]: event.target.value }, { debounceMs: 180 })}
                      placeholder={isThought ? "Start the thought…" : "Start the reply…"}
                      className={cn(field, "min-h-10 max-h-[20dvh] resize-y [field-sizing:content]")}
                    />
                  </label>
                );
              })}
            </div>
            {!automatic && (
              <div className="flex flex-wrap items-center gap-2 pb-1 text-muted-foreground">
                <select
                  aria-label="Prefill model"
                  className="max-w-full rounded-md border border-border/70 bg-background px-1.5 py-1 text-xs"
                  value={state.nativePrefixEnabled ? state.nativePrefixModel : ""}
                  onChange={(e) => {
                    const model = nativePrefixModels.find((m) => m.id === e.target.value);
                    patch(threadId, model
                      ? { nativePrefixEnabled: true, nativePrefixModel: model.id }
                      : { nativePrefixEnabled: false });
                  }}
                >
                  <option value="">Current model</option>
                  <optgroup label="Native prefix">
                    {nativePrefixModels.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
                  </optgroup>
                </select>
                {showLow && (
                  <>
                    <span>Low effort for this turn</span>
                    {onSwitchEffortLow && (
                      <button type="button" className="hover:text-foreground underline" onClick={onSwitchEffortLow}>
                        Set thread to Low
                      </button>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </ComposerBanner.Root>
    </ComposerBanner.Attachment>
  );
}
