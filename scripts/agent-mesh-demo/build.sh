#!/usr/bin/env bash
# Rebuilds public/apps/agent-mesh: the real agent-mesh web app, on a made-up run, with no server.
# Usage: scripts/agent-mesh-demo/build.sh <agent-mesh checkout> [git ref]
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
out=$here/../../public/apps/agent-mesh
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
git -C "$1" archive "${2:-origin/main}" web proto shared/themes release/VERSION | tar x -C "$work"
cp "$here"/demo-*.ts* "$work/web/src/"
cp "$here"/{demo.html,vite.demo.config.ts} "$work/web/"
cd "$work/web"
pnpm install --frozen-lockfile --ignore-scripts
pnpm exec vite build -c vite.demo.config.ts
rm -rf "$out"
mkdir -p "$out"
cp -r dist-demo/. "$out/"
mv "$out/demo.html" "$out/index.html"
