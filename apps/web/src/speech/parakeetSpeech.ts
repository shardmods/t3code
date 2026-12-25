import {
  throwIfVoiceTranscriptionAborted,
  VoiceTranscriptionError,
  type VoiceInputFailure,
} from "@t3tools/client-runtime/voice-input";
import { translatableMessage } from "@t3tools/client-runtime/errors";
import { msg } from "gt-react";
import { useSyncExternalStore } from "react";

import { createBrowserPcmCapture } from "./browserPcmCapture";
import {
  PARAKEET_BYTES,
  PARAKEET_CACHE,
  PARAKEET_CACHE_PREFIX,
  PARAKEET_VERIFIED_KEY,
} from "./parakeetModel";

/** A product name, shown untranslated. */
export const PARAKEET_LABEL = "Parakeet Ultra";

// The loaded model holds over a gigabyte, so it is dropped after a pause and reloaded from disk.
const UNLOAD_AFTER_MS = 10 * 60_000;

type ParakeetState = {
  /** Unsupported until the browser proves it has a GPU to run on. */
  readonly phase: "unsupported" | "missing" | "downloading" | "ready";
  readonly downloaded: number;
  readonly total: number;
  readonly error: string | null;
};

type WorkerReply =
  | { readonly type: "progress"; readonly downloaded: number }
  | { readonly type: "done"; readonly id: number; readonly text?: string }
  | { readonly type: "failed"; readonly id: number; readonly message: string };

const UNSUPPORTED: ParakeetState = {
  phase: "unsupported",
  downloaded: 0,
  total: PARAKEET_BYTES,
  error: null,
};
let state = UNSUPPORTED;
let probe: Promise<void> | undefined;
const listeners = new Set<() => void>();

function publish(change: Partial<ParakeetState>) {
  state = { ...state, ...change };
  listeners.forEach((notify) => notify());
}

const isSaved = async (cache: string) =>
  (await (await caches.open(cache)).match(PARAKEET_VERIFIED_KEY)) !== undefined;

const olderCaches = async () =>
  (await caches.keys()).filter(
    (name) => name.startsWith(PARAKEET_CACHE_PREFIX) && name !== PARAKEET_CACHE,
  );

async function removeOlderModels() {
  await Promise.all((await olderCaches()).map((name) => caches.delete(name)));
}

async function probeSupport() {
  // The desktop app has Apple Speech or its own local engine instead.
  if (window.desktopBridge || !window.isSecureContext || !("gpu" in navigator)) return;
  const gpu = navigator.gpu as { requestAdapter(): Promise<object | null> };
  if (!(await gpu.requestAdapter())) return;
  const saved = await isSaved(PARAKEET_CACHE);
  publish({ phase: saved ? "ready" : "missing" });
  if (saved) await removeOlderModels();
  // Someone who already uses an older model gets its replacement without asking again.
  else if ((await Promise.all((await olderCaches()).map(isSaved))).includes(true))
    await downloadParakeet();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  probe ??= probeSupport().catch(() => {});
  return () => {
    listeners.delete(listener);
  };
}

export const readParakeet = () => state;

/** Parakeet running in this tab, where the browser can use the GPU. */
export function useParakeet() {
  return useSyncExternalStore(subscribe, readParakeet, () => UNSUPPORTED);
}

let worker: Worker | undefined;
let nextId = 0;
let unloadTimer: ReturnType<typeof setTimeout> | undefined;
const pending = new Map<
  number,
  { readonly resolve: (text: string) => void; readonly reject: (error: Error) => void }
>();

function stopWorker(error: Error) {
  clearTimeout(unloadTimer);
  worker?.terminate();
  worker = undefined;
  const waiting = [...pending.values()];
  pending.clear();
  for (const { reject } of waiting) reject(error);
}

function startWorker() {
  const started = new Worker("/parakeet/worker.js", { type: "module" });
  started.onmessage = ({ data }: MessageEvent<WorkerReply>) => {
    if (data.type === "progress") {
      if (state.phase === "downloading") publish({ downloaded: data.downloaded });
      return;
    }
    const request = pending.get(data.id);
    pending.delete(data.id);
    if (data.type === "done") request?.resolve(data.text ?? "");
    else request?.reject(new Error(data.message));
    if (pending.size === 0)
      unloadTimer = setTimeout(() => stopWorker(new Error("Unloaded.")), UNLOAD_AFTER_MS);
  };
  started.onerror = (event) =>
    stopWorker(new Error(event.message || "The speech model stopped working."));
  return started;
}

function ask(
  request: { readonly type: "download" | "load" } | { type: "transcribe"; pcm: Float32Array },
) {
  clearTimeout(unloadTimer);
  worker ??= startWorker();
  const id = nextId++;
  const reply = Promise.withResolvers<string>();
  pending.set(id, reply);
  // oxlint-disable-next-line unicorn/require-post-message-target-origin -- Workers do not accept a target origin
  worker.postMessage({ ...request, id });
  return reply.promise;
}

export async function downloadParakeet() {
  if (state.phase !== "missing") return;
  publish({ phase: "downloading", downloaded: 0, error: null });
  try {
    await ask({ type: "download" });
    publish({ phase: "ready" });
    await removeOlderModels();
  } catch (error) {
    // Cancelling already moved on. Finished parts stay saved, so the next try resumes.
    if (readParakeet().phase === "downloading")
      publish({ phase: "missing", error: error instanceof Error ? error.message : String(error) });
  }
}

export function cancelParakeetDownload() {
  if (state.phase !== "downloading") return;
  publish({ phase: "missing" });
  stopWorker(new Error("Cancelled."));
}

export async function removeParakeet() {
  stopWorker(new Error("Removed."));
  await caches.delete(PARAKEET_CACHE);
  if (state.phase === "ready") publish({ phase: "missing", downloaded: 0 });
}

/** Loads the saved model ahead of the first words. */
export function prewarmParakeet() {
  if (state.phase === "ready") void ask({ type: "load" }).catch(() => {});
}

/** Records like the environment path, then transcribes in this tab. Audio never leaves it. */
export function createParakeetVoiceInputPlatform(input: {
  readonly hasAudioConsent: () => boolean;
  readonly getMicrophoneId: () => string | Promise<string>;
  readonly onLevel: (level: number) => void;
  readonly onError: (failure: VoiceInputFailure) => void;
}) {
  return createBrowserPcmCapture(input, async () => {
    // The model loads while the person talks; transcribing waits for it.
    prewarmParakeet();
    return {
      locale: "auto",
      transcribe: async (uri, { signal }) => {
        const pcm = new Float32Array(await (await fetch(uri, { signal })).arrayBuffer());
        throwIfVoiceTranscriptionAborted(signal);
        if (!input.hasAudioConsent())
          throw new VoiceTranscriptionError({
            code: "cancelled",
            ...translatableMessage(msg("Voice transcription was cancelled.")),
          });
        const aborted = Promise.withResolvers<never>();
        const onAbort = () => aborted.reject(signal.reason);
        signal.addEventListener("abort", onAbort, { once: true });
        try {
          return await Promise.race([ask({ type: "transcribe", pcm }), aborted.promise]);
        } catch (cause) {
          throwIfVoiceTranscriptionAborted(signal);
          // The browser can evict the saved model. The next press then downloads it again.
          if (!(await isSaved(PARAKEET_CACHE))) publish({ phase: "missing", downloaded: 0 });
          throw new VoiceTranscriptionError({
            code: "transcription-failed",
            message: cause instanceof Error ? cause.message : String(cause),
            cause,
          });
        } finally {
          signal.removeEventListener("abort", onAbort);
        }
      },
    };
  });
}
