import {
  BrainIcon,
  CheckIcon,
  CopyIcon,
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
  type VibeCustomProfile,
  type VibeNativePrefixModel,
  type VibePrefillUiOption,
} from "./vibeCustomStore";

const NATIVE_PREFIX_MODELS: ReadonlyArray<{ id: VibeNativePrefixModel; label: string }> = [
  { id: "mistral-5-0-flash", label: "Mistral 5 Flash" },
  { id: "mistral-5-0-nano", label: "Mistral 5 Nano" },
  { id: "mistral-medium-latest", label: "Medium 3.5" },
  { id: "deepseek-v4-1-flash-1017", label: "DeepSeek V4.1" },
];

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

  const hasAnyPrefill =
    threadState.reasoningPrefill.trim().length > 0 ||
    (threadState.replyPrefill ?? "").trim().length > 0;
  const nativePrefixOn = Boolean(threadState.nativePrefixEnabled);
  const nativePrefixModel = threadState.nativePrefixModel ?? "mistral-medium-latest";
  const normalizedEffort = (currentEffort ?? "").toLowerCase();
  const showLowEffortNudge =
    !nativePrefixOn &&
    isMistralLarge4Model(selectedModel) &&
    hasAnyPrefill &&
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
            className="inline-flex flex-wrap items-center rounded-md border border-border/70 bg-background/60 p-0.5 text-[11px]"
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

          {hasAnyPrefill ? (
            <button
              type="button"
              onClick={() =>
                patchThreadState(threadId, {
                  reasoningPrefill: "",
                  replyPrefill: "",
                  reasoningPrefillPinned: false,
                })
              }
              className="rounded px-1.5 py-0.5 text-[11px] text-muted-foreground hover:bg-accent hover:text-foreground"
              title="Clear thought and reply prefill"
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

      <div className="flex items-center gap-2">
        <span className="shrink-0 text-[11px] font-medium text-muted-foreground">
          Start reply with
        </span>
        <input
          type="text"
          value={threadState.replyPrefill ?? ""}
          onChange={(e) =>
            patchThreadState(
              threadId,
              { replyPrefill: e.target.value },
              { debounceMs: 180 },
            )
          }
          placeholder='optional, e.g. "Actually yes, "'
          className="h-7 min-w-0 flex-1 rounded-md border border-border/60 bg-background/50 px-2 text-xs text-foreground placeholder:text-muted-foreground/70 focus:border-primary/60 focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            role="switch"
            aria-checked={nativePrefixOn}
            onClick={() =>
              patchThreadState(threadId, {
                nativePrefixEnabled: !nativePrefixOn,
              })
            }
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-medium transition-colors",
              nativePrefixOn
                ? "border-primary/50 bg-primary/15 text-primary"
                : "border-border/70 bg-background/50 text-muted-foreground hover:text-foreground",
            )}
            title="Use the selected model for turns with a thought or reply prefill"
          >
            <span
              className={cn(
                "size-1.5 rounded-full",
                nativePrefixOn ? "bg-primary" : "bg-muted-foreground/50",
              )}
            />
            Native prefix: {nativePrefixOn ? "On" : "Off"}
          </button>

          {nativePrefixOn ? (
            <div
              className="inline-flex flex-wrap items-center rounded-md border border-border/70 bg-background/60 p-0.5 text-[11px]"
              role="group"
              aria-label="Native prefix model"
            >
              {NATIVE_PREFIX_MODELS.map((m) => (
                <button
                  key={m.id}
                  aria-pressed={nativePrefixModel === m.id}
                  type="button"
                  onClick={() =>
                    patchThreadState(threadId, {
                      nativePrefixModel: m.id,
                    })
                  }
                  className={cn(
                    "rounded px-2 py-0.5 transition-colors",
                    nativePrefixModel === m.id
                      ? "bg-primary/15 font-medium text-primary"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {m.label}
                </button>
              ))}
            </div>
          ) : (
            <span className="text-muted-foreground">
              Normal model (tool workaround on Large 4)
            </span>
          )}
        </div>
      </div>

      {showLowEffortNudge ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-primary/25 bg-primary/8 px-2.5 py-1.5 text-[11.5px] text-foreground/90">
          <span>
            Auto-using <strong>Low</strong> effort for this prefill on Mistral Large 4 (thread is{" "}
            <strong>{currentEffort}</strong>).
          </span>
          {onSwitchEffortLow ? (
            <Button
              type="button"
              size="xs"
              variant="outline"
              onClick={onSwitchEffortLow}
              className="h-6 px-2 text-[11px] font-medium"
            >
              Set thread to Low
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
  readonly hidden?: boolean;
}) {
  const { threadId, selectedModel, currentEffort, onSwitchEffortLow, size, hidden = false } = props;
  const uiOption = useVibeCustomStore((s) => s.uiOption);
  const drawerOpen = useVibeCustomStore((s) => Boolean(s.drawerOpenByThread[threadId]));
  const setDrawerOpen = useVibeCustomStore((s) => s.setDrawerOpen);
  const toggleDrawerOpen = useVibeCustomStore((s) => s.toggleDrawerOpen);
  const threadState = useVibeCustomStore(
    (s) => s.threadStates[threadId] ?? EMPTY_VIBE_CUSTOM_THREAD_STATE,
  );

  const hasPrefill =
    threadState.reasoningPrefill.trim().length > 0 ||
    (threadState.replyPrefill ?? "").trim().length > 0;
  const isActive = drawerOpen || hasPrefill;

  const triggerContents = (
    <>
      <BrainIcon className="size-3.5 shrink-0" />
      <span data-composer-control-label>Thought</span>
      {hasPrefill ? (
        <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
      ) : null}
    </>
  );

  if (uiOption !== "popover") {
    return (
      <ComposerControl
        size={size}
        aria-pressed={isActive}
        onClick={() => toggleDrawerOpen(threadId)}
        className={cn(
          isActive && "bg-primary/12 text-primary hover:bg-primary/18 hover:text-primary",
        )}
        title="Prefill Mistral reasoning / opening thought"
      >
        {triggerContents}
      </ComposerControl>
    );
  }

  return (
    <Popover
      open={drawerOpen && !hidden}
      onOpenChange={(nextOpen) => setDrawerOpen(threadId, nextOpen)}
    >
      <PopoverTrigger
        render={
          <ComposerControl
            size={size}
            aria-pressed={isActive}
            className={cn(
              isActive && "bg-primary/12 text-primary hover:bg-primary/18 hover:text-primary",
            )}
            title="Prefill Mistral reasoning / opening thought"
          />
        }
      >
        {triggerContents}
      </PopoverTrigger>
      <PopoverPopup side="top" align="end" className="w-96 max-w-[calc(100vw-2rem)] p-2">
        <PrefillEditorBody
          threadId={threadId}
          selectedModel={selectedModel}
          currentEffort={currentEffort}
          onSwitchEffortLow={onSwitchEffortLow}
          onHide={() => setDrawerOpen(threadId, false)}
          compact
        />
      </PopoverPopup>
    </Popover>
  );
}

/**
 * Attached drawer (Option A: "drawer") or collapsed pinned indicator strip (all modes).
 * Also renders Option C ("inline") fallback if mobile composer surface is collapsed.
 * Mounts inside <ComposerBanner.Column> right above the composer card.
 */
export function ComposerVibePrefillBanner(props: {
  readonly threadId: string;
  readonly selectedModel: string;
  readonly currentEffort: string | null;
  readonly onSwitchEffortLow?: (() => void) | undefined;
  readonly composerCollapsedMobile?: boolean;
}) {
  const {
    threadId,
    selectedModel,
    currentEffort,
    onSwitchEffortLow,
    composerCollapsedMobile = false,
  } = props;
  const uiOption = useVibeCustomStore((s) => s.uiOption);
  const drawerOpen = useVibeCustomStore((s) => Boolean(s.drawerOpenByThread[threadId]));
  const setDrawerOpen = useVibeCustomStore((s) => s.setDrawerOpen);
  const patchThreadState = useVibeCustomStore((s) => s.patchThreadState);
  const threadState = useVibeCustomStore(
    (s) => s.threadStates[threadId] ?? EMPTY_VIBE_CUSTOM_THREAD_STATE,
  );

  const hasPrefill =
    threadState.reasoningPrefill.trim().length > 0 ||
    (threadState.replyPrefill ?? "").trim().length > 0;
  const pinnedSummary = [
    threadState.reasoningPrefill.trim(),
    (threadState.replyPrefill ?? "").trim()
      ? `→ "${(threadState.replyPrefill ?? "").trim()}"`
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  // Option A expanded attached drawer (or Option C fallback when mobile composer is collapsed)
  if ((uiOption === "drawer" || (uiOption === "inline" && composerCollapsedMobile)) && drawerOpen) {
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

  // Collapsed pinned indicator (when editor is closed in ANY mode and a pinned prefill is active)
  if (hasPrefill && threadState.reasoningPrefillPinned && !drawerOpen) {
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
                {pinnedSummary}
              </span>
            </button>
            <button
              type="button"
              onClick={() =>
                patchThreadState(threadId, {
                  reasoningPrefill: "",
                  replyPrefill: "",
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
