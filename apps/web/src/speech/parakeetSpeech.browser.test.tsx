import { expect, it, vi } from "vite-plus/test";

import { render, stubGlobal } from "../../test/render";
import { PARAKEET_CACHE, PARAKEET_VERIFIED_KEY } from "./parakeetModel";

type Request = { readonly type: string; readonly id: number; readonly pcm?: Float32Array };
let workers: FakeWorker[] = [];
let instances = 0;

class FakeWorker {
  onmessage: ((event: { data: unknown }) => void) | null = null;
  requests: Request[] = [];
  terminated = false;
  constructor() {
    workers.push(this);
  }
  postMessage(request: Request) {
    this.requests.push(request);
  }
  terminate() {
    this.terminated = true;
  }
  reply(data: unknown) {
    this.onmessage?.({ data });
  }
}

/** A fresh copy of the module, with an empty model cache unless `saved`. */
async function open(options: { readonly gpu: boolean; readonly saved?: boolean }) {
  workers = [];
  const stubbedWorker = stubGlobal("Worker", FakeWorker);
  const requestAdapter = vi.fn(async () => (options.gpu ? {} : null));
  Object.defineProperty(navigator, "gpu", { configurable: true, value: { requestAdapter } });
  await caches.delete(PARAKEET_CACHE);
  if (options.saved)
    await (await caches.open(PARAKEET_CACHE)).put(PARAKEET_VERIFIED_KEY, new Response("ok"));
  // The query gives each test its own module state; the browser never reloads a plain URL.
  const speech = (await import(
    /* @vite-ignore */ `./parakeetSpeech.ts?instance=${instances++}`
  )) as typeof import("./parakeetSpeech");
  // The adapter check starts with the first component that reads the state.
  const Probe = () => speech.useParakeet().phase;
  const screen = await render(<Probe />, { router: false, locale: false });
  await vi.waitFor(() => expect(requestAdapter).toHaveBeenCalledOnce());
  if (options.gpu)
    await vi.waitFor(() => expect(speech.readParakeet().phase).not.toBe("unsupported"));
  return {
    speech,
    async [Symbol.asyncDispose]() {
      await screen[Symbol.asyncDispose]();
      stubbedWorker[Symbol.dispose]();
      Reflect.deleteProperty(navigator, "gpu");
      await caches.delete(PARAKEET_CACHE);
    },
  };
}

it("is not offered without a GPU", async () => {
  await using parakeet = await open({ gpu: false });
  const { speech } = parakeet;
  expect(speech.readParakeet().phase).toBe("unsupported");
});

it("downloads once, reports progress, and explains a failure", async () => {
  await using parakeet = await open({ gpu: true });
  const { speech } = parakeet;
  expect(speech.readParakeet().phase).toBe("missing");
  const failed = speech.downloadParakeet();
  workers[0]!.reply({ type: "progress", downloaded: 5 });
  expect(speech.readParakeet()).toMatchObject({ phase: "downloading", downloaded: 5 });
  workers[0]!.reply({ type: "failed", id: 0, message: "Offline" });
  await failed;
  expect(speech.readParakeet()).toMatchObject({ phase: "missing", error: "Offline" });

  const retried = speech.downloadParakeet();
  workers[0]!.reply({ type: "done", id: 1 });
  await retried;
  expect(speech.readParakeet()).toMatchObject({ phase: "ready", error: null });
});

it("cancels a download without reporting an error", async () => {
  await using parakeet = await open({ gpu: true });
  const { speech } = parakeet;
  const download = speech.downloadParakeet();
  speech.cancelParakeetDownload();
  await download;
  expect(workers[0]!.terminated).toBe(true);
  expect(speech.readParakeet()).toMatchObject({ phase: "missing", error: null });
});

it("transcribes a recording in the worker, and asks for a new download once the browser evicts it", async () => {
  await using parakeet = await open({ gpu: true, saved: true });
  const { speech } = parakeet;
  expect(speech.readParakeet().phase).toBe("ready");
  const platform = speech.createParakeetVoiceInputPlatform({
    hasAudioConsent: () => true,
    getMicrophoneId: () => "",
    onLevel: () => {},
    onError: () => {},
  });
  const { signal } = new AbortController();
  const prepared = await platform.transcriber.prepare({ signal });
  const uri = URL.createObjectURL(new Blob([Float32Array.of(0.5, -0.5)]));

  const heard = prepared.transcribe(uri, { signal });
  await vi.waitFor(() => expect(workers[0]!.requests.at(-1)?.type).toBe("transcribe"));
  const request = workers[0]!.requests.at(-1)!;
  expect([...request.pcm!]).toEqual([0.5, -0.5]);
  workers[0]!.reply({ type: "done", id: request.id, text: "hello" });
  await expect(heard).resolves.toBe("hello");

  await caches.delete(PARAKEET_CACHE);
  const evicted = prepared.transcribe(uri, { signal });
  await vi.waitFor(() => expect(workers[0]!.requests.at(-1)!.id).toBeGreaterThan(request.id));
  workers[0]!.reply({ type: "failed", id: workers[0]!.requests.at(-1)!.id, message: "Evicted" });
  await expect(evicted).rejects.toMatchObject({ code: "transcription-failed" });
  expect(speech.readParakeet().phase).toBe("missing");
});
