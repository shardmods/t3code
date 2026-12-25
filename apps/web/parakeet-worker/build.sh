#!/usr/bin/env bash
# Rebuilds public/parakeet from worker.js. The output is committed so the app needs no new
# dependency, which keeps pnpm-lock.yaml identical to upstream.
set -euo pipefail
# /root/fork-ops/bin/parakeet-update.sh raises these two once the new versions pass its test.
ORT=1.31.1
PARAKEET_JS=1.4.4
here="$(cd "$(dirname "$0")" && pwd)"
out="$here/../public/parakeet"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
cd "$work"
echo '{"private":true}' > package.json
npm install --silent --no-audit --no-fund --ignore-scripts \
  onnxruntime-web@$ORT parakeet.js@$PARAKEET_JS esbuild@0.28.2
# Built from a copy, so a node_modules above this folder cannot supply another engine version.
mkdir -p "$out" parakeet-worker src/speech
cp "$here/worker.js" parakeet-worker/
cp "$here/../src/speech/parakeetModel.ts" src/speech/
./node_modules/.bin/esbuild parakeet-worker/worker.js --bundle --minify --format=esm --target=chrome124 \
  --legal-comments=inline --outfile="$out/worker.js"
cp node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.asyncify.wasm "$out/ort.wasm"
