#!/bin/sh
# Runs every test and prints each one's "errors:" line. An empty list means no page errors.
cd "$(dirname "$0")" || exit 1
[ -d node_modules/d3 ] || npm install --silent || exit 1
for t in call-ins roger-finishers hand-weapons whip spear tree fire-ants scenery-kills quick-finishes razor-hat selfie stampede harder-rules combat flow gangs waves daily bounty combos env-odds chain joystick block rarity; do
  printf '%-16s ' "$t"
  timeout 420 node "$t.js" 2>&1 | grep -o 'errors: \[[^]]*\]' | sort -u | tr '\n' ' '
  echo
done
