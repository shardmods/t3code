// Runs Parakeet Ultra inside the tab. build.sh bundles this into public/parakeet/worker.js.
import * as ort from "onnxruntime-web/webgpu";
import { JsPreprocessor } from "parakeet.js/mel";
import { ParakeetModel } from "parakeet.js/parakeet";
import {
  PARAKEET_BYTES as TOTAL_BYTES,
  PARAKEET_CACHE as CACHE,
  PARAKEET_FILES as FILES,
  PARAKEET_PART_BYTES as PART_BYTES,
  PARAKEET_SOURCES as SOURCES,
  PARAKEET_VERIFIED_KEY as VERIFIED_KEY,
  parakeetPartKey as partKey,
} from "../src/speech/parakeetModel.ts";

ort.env.wasm.wasmPaths = { wasm: new URL("./ort.wasm", self.location.href).href };
ort.env.wasm.numThreads = globalThis.crossOriginIsolated ? 0 : 1;
ort.env.logLevel = "error";
// parakeet.js logs every transcription's timings.
console.log = console.table = () => {};

const LONG_AUDIO_SECONDS = 60;
const PARALLEL_PARTS = 4;
const PART_ATTEMPTS = 4;

let source = 0;
let model;

async function fetchPart(file, start, end) {
  let failure;
  for (let attempt = 0; attempt < PART_ATTEMPTS; attempt++) {
    const used = source;
    try {
      const response = await fetch(SOURCES[used] + file.path, {
        headers: { range: `bytes=${start}-${end - 1}` },
        credentials: SOURCES[used].startsWith("/") ? "same-origin" : "omit",
      });
      if (response.status !== 206)
        throw new Error(`The model download returned ${response.status}.`);
      const bytes = await response.arrayBuffer();
      if (bytes.byteLength !== end - start) throw new Error("The model download was cut short.");
      return bytes;
    } catch (error) {
      failure = error;
      // A network that blocks one host blocks every part, so all parts move on together.
      if (source === used) source = (used + 1) % SOURCES.length;
      await new Promise((resolve) => setTimeout(resolve, 500 * 2 ** attempt));
    }
  }
  throw failure;
}

async function download() {
  const cache = await caches.open(CACHE);
  if (await cache.match(VERIFIED_KEY)) return;
  await navigator.storage?.persist?.();
  const parts = FILES.flatMap((file) =>
    Array.from({ length: Math.ceil(file.size / PART_BYTES) }, (_, index) => ({
      file,
      key: partKey(file, index),
      start: index * PART_BYTES,
      end: Math.min(file.size, (index + 1) * PART_BYTES),
    })),
  );
  const saved = new Set((await cache.keys()).map(({ url }) => new URL(url).pathname));
  const missing = parts.filter(({ key }) => !saved.has(key));
  let downloaded = TOTAL_BYTES - missing.reduce((sum, { start, end }) => sum + end - start, 0);
  const report = () => postMessage({ type: "progress", downloaded, total: TOTAL_BYTES });
  report();
  await Promise.all(
    Array.from({ length: PARALLEL_PARTS }, async () => {
      for (let part = missing.shift(); part; part = missing.shift()) {
        const bytes = await fetchPart(part.file, part.start, part.end);
        await cache.put(part.key, new Response(bytes));
        downloaded += bytes.byteLength;
        report();
      }
    }),
  );
  for (const file of FILES) {
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", await read(cache, file)));
    const sha256 = Array.from(digest, (byte) => byte.toString(16).padStart(2, "0")).join("");
    if (sha256 !== file.sha256) {
      await caches.delete(CACHE);
      throw new Error("The downloaded model was damaged. Try again.");
    }
  }
  await cache.put(VERIFIED_KEY, new Response("ok"));
}

async function read(cache, file) {
  const bytes = new Uint8Array(file.size);
  for (let index = 0; index * PART_BYTES < file.size; index++) {
    const part = await cache.match(partKey(file, index));
    if (!part) {
      await caches.delete(CACHE);
      throw new Error("The browser removed part of the speech model. Download it again.");
    }
    bytes.set(new Uint8Array(await part.arrayBuffer()), index * PART_BYTES);
  }
  return bytes;
}

/** Each line is a token and its id. "▁" marks the start of a word. */
function readTokenizer(vocabulary) {
  const id2token = [];
  for (const line of vocabulary.split("\n")) {
    const [token, id] = line.trim().split(" ");
    if (id !== undefined) id2token[Number(id)] = token;
  }
  return {
    id2token,
    blankId: id2token.indexOf("<blk>"),
    decode: (ids) =>
      ids
        .map((id) => id2token[id] ?? "")
        .join("")
        .replaceAll("▁", " ")
        .trim(),
  };
}

async function load() {
  await navigator.locks.request(CACHE, download);
  const cache = await caches.open(CACHE);
  const [encoder, decoder, vocabulary] = FILES;
  const options = { graphOptimizationLevel: "all", logSeverityLevel: 3 };
  const provider = self.name === "wasm" ? "wasm" : "webgpu";
  const encoderSession = await ort.InferenceSession.create(await read(cache, encoder), {
    ...options,
    executionProviders: [provider],
  });
  // One tiny step per token: the round trip to the GPU costs more than the math.
  const joinerSession = await ort.InferenceSession.create(await read(cache, decoder), {
    ...options,
    executionProviders: ["wasm"],
  });
  const loaded = new ParakeetModel({
    tokenizer: readTokenizer(new TextDecoder().decode(await read(cache, vocabulary))),
    encoderSession,
    joinerSession,
    preprocessor: new JsPreprocessor({ nMels: 128 }),
    ort,
    nMels: 128,
  });
  // Compiles the GPU shaders now instead of during the first dictation.
  await loaded.transcribe(new Float32Array(16_000), 16_000);
  return loaded;
}

async function transcribe(pcm) {
  const loaded = await (model ??= load());
  if (pcm.length < 1_600) return "";
  if (pcm.length <= LONG_AUDIO_SECONDS * 16_000)
    return (await loaded.transcribe(pcm, 16_000)).utterance_text;
  return (await loaded.transcribeLongAudio(pcm, 16_000, { chunkLengthS: LONG_AUDIO_SECONDS })).text;
}

const describe = (error) => (error instanceof Error ? error.message : String(error));

// Requests run one at a time: a session cannot run twice at once.
let queue = Promise.resolve();
self.onmessage = ({ data }) => {
  queue = queue.then(async () => {
    try {
      if (data.type === "download") await navigator.locks.request(CACHE, download);
      else if (data.type === "load") await (model ??= load());
      const text = data.type === "transcribe" ? await transcribe(data.pcm) : undefined;
      postMessage({ type: "done", id: data.id, text });
    } catch (error) {
      model = undefined;
      postMessage({ type: "failed", id: data.id, message: describe(error) });
    }
  });
};
