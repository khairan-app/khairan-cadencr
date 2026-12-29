#!/bin/sh
# Copies what CadencR installs (tab.json, icon.svg, dist/) into <dir>/<tab id> and prints that
# folder. CadencR requires a tab's folder to be named after its id, which the repository's own
# folder is not. Run `npm run build` first.
# The registry wants the license and the documentation in the package, and `registry pack-tab`
# refuses any other file next to tab.json, so they go into dist/. So do the licenses of what is built
# into the tab: Vite lists the npm packages (vite.config.ts), but neither what tab-kit itself bundles
# (Radix, the Inter font…), nor Tailwind's styles, nor the code Vite adds.
set -eu

out="${1:?usage: scripts/stage.sh <dir>}"
if [ ! -f dist/index.html ]; then
  echo "dist/index.html is missing: run npm run build first" >&2
  exit 1
fi

id="$(node -p "require('./tab.json').id")"
stage="$out/$id"
rm -rf "$stage"
mkdir -p "$stage"
cp tab.json icon.svg "$stage/"
cp -R dist "$stage/dist"
cp LICENSE README.md README.fr.md "$stage/dist/"
cp node_modules/@cadencr/tab-kit/dist/THIRD_PARTY_LICENSES.txt "$stage/dist/licenses/tab-kit.txt"
cp node_modules/tailwindcss/LICENSE "$stage/dist/licenses/tailwindcss.txt"
cp node_modules/vite/LICENSE.md "$stage/dist/licenses/vite.md"
echo "$stage"
