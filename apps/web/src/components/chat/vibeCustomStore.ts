import { turnPrefill, type VibeTurnPrefill, type VibeNativePrefixModel } from "@t3tools/shared/vibePrefill";
import { create } from "zustand";

export type VibePrefillUiOption = "drawer" | "popover" | "inline";

export interface VibeCustomProfile {
  readonly name: string;
  readonly prompt: string;
  readonly promptFile: string | null;
  readonly tools: ReadonlyArray<string>;
  readonly model: string;
  readonly promptPreview: string;
}

export interface VibeCustomThreadState {
  readonly profileName: string | null;
  readonly systemPromptOverride: string | null;
  readonly reasoningPrefill: string;
  readonly replyPrefill: string;
  readonly stepByStep?: boolean;
  readonly reasoningPrefillPinned: boolean;
  readonly nativePrefixEnabled: boolean;
  readonly nativePrefixModel: VibeNativePrefixModel;
  readonly uiOption: VibePrefillUiOption;
  readonly lastInjectedPrefill: string | null;
  readonly lastInjectedAt: number | null;
}

export const EMPTY_VIBE_CUSTOM_THREAD_STATE: VibeCustomThreadState = {
  profileName: null,
  systemPromptOverride: null,
  reasoningPrefill: "",
  replyPrefill: "",
  stepByStep: false,
  reasoningPrefillPinned: false,
  nativePrefixEnabled: false,
  nativePrefixModel: "mistral-medium-latest",
  uiOption: "drawer",
  lastInjectedPrefill: null,
  lastInjectedAt: null,
};

export function isMistralVibeSelection(
  instanceId: string | null | undefined,
  model: string | null | undefined,
): boolean {
  const id = (instanceId ?? "").toLowerCase();
  const slug = (model ?? "").toLowerCase();
  return (
    id.includes("vibe") ||
    id.includes("mistral") ||
    slug.startsWith("mistral-") ||
    slug.startsWith("magistral-")
  );
}

export function isMistralLarge4Model(model: string | null | undefined): boolean {
  const slug = (model ?? "").toLowerCase();
  return slug.includes("mistral-large-4") || slug === "mistral-large-latest";
}

interface VibeCustomStoreState {
  profiles: ReadonlyArray<VibeCustomProfile>;
  profilesLoaded: boolean;
  profilesLoading: boolean;
  uiOption: VibePrefillUiOption;
  threadStates: Record<string, VibeCustomThreadState>;
  loadedThreadIds: Record<string, boolean>;
  drawerOpenByThread: Record<string, boolean>;
  setDrawerOpen: (threadId: string, open: boolean) => void;
  toggleDrawerOpen: (threadId: string) => void;
  setUiOption: (threadId: string, uiOption: VibePrefillUiOption) => void;
  loadProfiles: (force?: boolean) => Promise<void>;
  loadThreadState: (threadId: string) => Promise<void>;
  patchThreadState: (
    threadId: string,
    patch: Partial<VibeCustomThreadState>,
    options?: { debounceMs?: number },
  ) => void;
  flushThreadState: (threadId: string) => Promise<void>;
  consumeOneShotLocalPrefill: (threadId: string) => void;
  saveProfile: (input: {
    name: string;
    prompt: string;
    tools?: ReadonlyArray<string>;
    model?: string;
  }) => Promise<VibeCustomProfile>;
}

const pendingTimers = new Map<string, ReturnType<typeof setTimeout>>();
const pendingPatches = new Map<string, Partial<VibeCustomThreadState>>();

const writes = new Map<string, Promise<VibeCustomThreadState | null>>();

function sendThreadPatch(threadId: string, patch: Partial<VibeCustomThreadState>) {
  const current = (writes.get(threadId) ?? Promise.resolve()).then(() => writePatch(threadId, patch));
  writes.set(threadId, current);
  void current.finally(() => {
    if (writes.get(threadId) === current) writes.delete(threadId);
  });
  return current;
}

async function writePatch(
  threadId: string,
  patch: Partial<VibeCustomThreadState>,
): Promise<VibeCustomThreadState | null> {
  try {
    const res = await fetch("/api/vibe-custom/state", {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ threadId, patch }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { state?: VibeCustomThreadState };
    return data.state ?? null;
  } catch {
    return null;
  }
}

export const useVibeCustomStore = create<VibeCustomStoreState>((set, get) => ({
  profiles: [],
  profilesLoaded: false,
  profilesLoading: false,
  uiOption: "drawer",
  threadStates: {},
  loadedThreadIds: {},
  drawerOpenByThread: {},

  setDrawerOpen: (threadId, open) =>
    set((state) => ({
      drawerOpenByThread: { ...state.drawerOpenByThread, [threadId]: open },
    })),

  toggleDrawerOpen: (threadId) =>
    set((state) => ({
      drawerOpenByThread: {
        ...state.drawerOpenByThread,
        [threadId]: !state.drawerOpenByThread[threadId],
      },
    })),

  setUiOption: (threadId, uiOption) => {
    set((state) => {
      const current = state.threadStates[threadId] ?? {
        ...EMPTY_VIBE_CUSTOM_THREAD_STATE,
        uiOption,
      };
      return {
        uiOption,
        threadStates: {
          ...state.threadStates,
          [threadId]: { ...current, uiOption },
        },
        drawerOpenByThread: { ...state.drawerOpenByThread, [threadId]: true },
      };
    });
    void sendThreadPatch(threadId, { uiOption });
  },

  loadProfiles: async (force = false) => {
    const state = get();
    if (!force && (state.profilesLoaded || state.profilesLoading)) return;
    set({ profilesLoading: true });
    try {
      const res = await fetch("/api/vibe-custom/profiles", {
        credentials: "include",
        cache: "no-store",
      });
      if (!res.ok) {
        set({ profilesLoading: false });
        return;
      }
      const data = (await res.json()) as {
        profiles?: ReadonlyArray<VibeCustomProfile>;
        uiOption?: VibePrefillUiOption;
      };
      set((prev) => ({
        profiles: data.profiles ?? prev.profiles,
        uiOption: data.uiOption ?? prev.uiOption,
        profilesLoaded: true,
        profilesLoading: false,
      }));
    } catch {
      set({ profilesLoading: false });
    }
  },

  loadThreadState: async (threadId) => {
    if (!threadId) return;
    if (get().loadedThreadIds[threadId]) return;
    set((prev) => ({
      loadedThreadIds: { ...prev.loadedThreadIds, [threadId]: true },
    }));
    try {
      const res = await fetch(
        `/api/vibe-custom/state?threadId=${encodeURIComponent(threadId)}`,
        { credentials: "include", cache: "no-store" },
      );
      if (!res.ok) return;
      const data = (await res.json()) as {
        state?: VibeCustomThreadState;
        profiles?: ReadonlyArray<VibeCustomProfile>;
      };
      set((prev) => {
        const nextState = data.state ?? prev.threadStates[threadId] ?? EMPTY_VIBE_CUSTOM_THREAD_STATE;
        return {
          profiles: data.profiles ?? prev.profiles,
          profilesLoaded: data.profiles ? true : prev.profilesLoaded,
          uiOption: nextState.uiOption ?? prev.uiOption,
          threadStates: {
            ...prev.threadStates,
            [threadId]: nextState,
          },
          drawerOpenByThread:
            prev.drawerOpenByThread[threadId] === undefined &&
            (nextState.reasoningPrefill.trim().length > 0 ||
              (nextState.replyPrefill ?? "").trim().length > 0)
              ? { ...prev.drawerOpenByThread, [threadId]: true }
              : prev.drawerOpenByThread,
        };
      });
    } catch {
      // Non-fatal
    }
  },

  patchThreadState: (threadId, patch, options) => {
    if (!threadId) return;
    set((prev) => {
      const current = prev.threadStates[threadId] ?? {
        ...EMPTY_VIBE_CUSTOM_THREAD_STATE,
        uiOption: prev.uiOption,
      };
      const next: VibeCustomThreadState = {
        ...current,
        ...patch,
      };
      return {
        uiOption: patch.uiOption ?? prev.uiOption,
        threadStates: {
          ...prev.threadStates,
          [threadId]: next,
        },
      };
    });

    const merged = { ...(pendingPatches.get(threadId) ?? {}), ...patch };
    pendingPatches.set(threadId, merged);

    const existingTimer = pendingTimers.get(threadId);
    if (existingTimer) clearTimeout(existingTimer);

    const delay = options?.debounceMs ?? 0;
    if (delay > 0) {
      const timer = setTimeout(() => {
        pendingTimers.delete(threadId);
        const toSend = pendingPatches.get(threadId);
        pendingPatches.delete(threadId);
        if (toSend) {
          void sendThreadPatch(threadId, toSend);
        }
      }, delay);
      pendingTimers.set(threadId, timer);
    } else {
      pendingTimers.delete(threadId);
      pendingPatches.delete(threadId);
      void sendThreadPatch(threadId, merged);
    }
  },

  flushThreadState: async (threadId) => {
    const existingTimer = pendingTimers.get(threadId);
    if (existingTimer) {
      clearTimeout(existingTimer);
      pendingTimers.delete(threadId);
    }
    const toSend = pendingPatches.get(threadId);
    pendingPatches.delete(threadId);
    if (toSend) {
      await sendThreadPatch(threadId, toSend);
    } else {
      await writes.get(threadId);
    }
  },

  consumeOneShotLocalPrefill: (threadId) => {
    const current = get().threadStates[threadId];
    const hasAny =
      current?.stepByStep || Boolean(current?.reasoningPrefill.trim()) ||
      Boolean((current?.replyPrefill ?? "").trim());
    if (current?.stepByStep && current.reasoningPrefillPinned) get().setDrawerOpen(threadId, false);
    if (!current || current.reasoningPrefillPinned || !hasAny) {
      return;
    }
    void sendThreadPatch(threadId, { stepByStep: false, reasoningPrefill: "", replyPrefill: "" });
    set((prev) => ({
      threadStates: {
        ...prev.threadStates,
        [threadId]: {
          ...current,
          lastInjectedPrefill: current.reasoningPrefill.trim() || current.replyPrefill.trim(),
          lastInjectedAt: Date.now(),
          stepByStep: false,
          reasoningPrefill: "",
          replyPrefill: "",
        },
      },
      drawerOpenByThread: {
        ...prev.drawerOpenByThread,
        [threadId]: false,
      },
    }));
  },

  saveProfile: async (input) => {
    const res = await fetch("/api/vibe-custom/profiles", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    const data = (await res.json()) as {
      profile?: VibeCustomProfile;
      profiles?: ReadonlyArray<VibeCustomProfile>;
      error?: string;
    };
    if (!res.ok || !data.profile) {
      throw new Error(data.error || "Failed to save profile");
    }
    set({
      profiles: data.profiles ?? get().profiles,
      profilesLoaded: true,
    });
    return data.profile;
  },
}));

export async function prepareVibeMessage(
  threadId: string,
  messageId: string,
  draft: VibeCustomThreadState,
) {
  await useVibeCustomStore.getState().flushThreadState(threadId);
  const response = await fetch("/api/vibe-custom/state", {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ threadId, messageId, patch: turnPrefill(draft) }),
  });
  if (!response.ok) throw new Error("Could not save the prefills for this message.");
}

export async function readVibeMessage(threadId: string, messageId: string) {
  const response = await fetch("/api/vibe-custom/state?" + new URLSearchParams({ threadId, messageId }), {
    credentials: "include", cache: "no-store",
  });
  if (!response.ok) throw new Error("Could not load this message’s prefills.");
  const data = (await response.json()) as { prefill: VibeTurnPrefill | null };
  return data.prefill;
}

export async function seedVibeBranch(
  threadId: string,
  source: VibeCustomThreadState,
  values: VibeTurnPrefill,
) {
  const state = await sendThreadPatch(threadId, {
    profileName: source.profileName,
    systemPromptOverride: source.systemPromptOverride,
    ...turnPrefill(values),
  });
  if (!state) throw new Error("Could not save the branch’s prefills.");
  useVibeCustomStore.setState((s) => ({
    threadStates: { ...s.threadStates, [threadId]: state },
    loadedThreadIds: { ...s.loadedThreadIds, [threadId]: true },
    drawerOpenByThread: { ...s.drawerOpenByThread, [threadId]: true },
  }));
}
