// Parakeet Ultra (CC BY 4.0), one of T3's own speech models, exported for browsers with 8-bit weights.
// /root/fork-ops/bin/parakeet-update.sh rewrites the revision, sizes and checksums when a new export passes its test.
const REPOSITORY = "Olicorne/parakeet-tdt-0.6b-v3-ultra-onnx";
const REVISION = "1024c48eabd5238be40858ec784ddd2c67ab0a5a";

type ModelFile = { readonly path: string; readonly size: number; readonly sha256: string };

export const PARAKEET_FILES = [
  {
    path: "int8/encoder-model.int8.onnx",
    size: 649_431_593,
    sha256: "714047d70be4b612dce02e0ab2f9e0d6552f78adc421f408d154070796bc2dcf",
  },
  {
    path: "int8/decoder_joint-model.int8.onnx",
    size: 18_203_490,
    sha256: "667ffde2242a560923cba6bc7f69ef03d736f8a36ca9588f2e6f9fa818cf2fc1",
  },
  {
    path: "vocab.txt",
    size: 93_939,
    sha256: "d58544679ea4bc6ac563d1f545eb7d474bd6cfa467f0a6e2c1dc1c7d37e3c35d",
  },
] as const satisfies readonly ModelFile[];
export const PARAKEET_BYTES = PARAKEET_FILES.reduce((sum, { size }) => sum + size, 0);
export const PARAKEET_PART_BYTES = 16 * 1024 * 1024;

/** Tried in order. The second is this site's own relay, for networks that block Hugging Face. */
export const PARAKEET_SOURCES = [
  `https://huggingface.co/${REPOSITORY}/resolve/${REVISION}/`,
  `/speech-model/${REVISION}/`,
];

/** Every revision's cache starts with this, so a new model can find and replace the old one. */
export const PARAKEET_CACHE_PREFIX = "t3-parakeet-";
export const PARAKEET_CACHE = `${PARAKEET_CACHE_PREFIX}${REVISION.slice(0, 12)}`;
/** Saved once every file matched its checksum. */
export const PARAKEET_VERIFIED_KEY = "/parakeet/verified";
export const parakeetPartKey = (file: ModelFile, index: number) =>
  `/parakeet/${file.sha256}/${index}`;
