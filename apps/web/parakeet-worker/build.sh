#!/usr/bin/env bash
# Rebuilds public/parakeet from worker.js. The output is committed so the app needs no new
# dependency, which keeps pnpm-lock.yaml identical to upstream.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
out="$here/../public/parakeet"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
cd "$work"
echo '{"private":true}' > package.json
npm install --silent --no-audit --no-fund --ignore-scripts=false \
  onnxruntime-web@1.31.1 parakeet.js@1.4.4 esbuild@0.28.2
mkdir -p "$out"
NODE_PATH="$work/node_modules" ./node_modules/.bin/esbuild "$here/worker.js" --bundle --minify --format=esm --target=chrome124 \
  --legal-comments=inline --outfile="$out/worker.js"
cp node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.asyncify.wasm "$out/ort.wasm"
