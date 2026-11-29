#!/usr/bin/env bash
# Copy the maple library build from the tree-d checkout into static/maple/.
# Build it there first: (cd ../tree-d && npm run check)
set -euo pipefail
cd "$(dirname "$0")/.."
src="${TREE_DIR:-../tree-d}/dist-lib"
[ -f "$src/maple-tree.js" ] || { echo "no $src/maple-tree.js: run npm run build:lib in tree-d" >&2; exit 1; }
rm -rf static/maple
mkdir -p static/maple
# maple-tree-lab.css is only for mode: 'lab', which the site does not use
cp "$src/maple-tree.js" static/maple/
cp -R "$src/chunks" static/maple/
rev=$(git -C "$src/.." rev-parse --short HEAD 2>/dev/null || echo unknown)
echo "tree-d $rev" > static/maple/VERSION
echo "static/maple/ <- $src (tree-d $rev)"
