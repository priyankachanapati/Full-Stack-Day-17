#!/bin/bash
# Day 17: runs the VS Code debugging session (driver extension in vscode-driver/) in a separate VS Code profile and
# photographs the VS Code window at each step. Usage: capture-vscode.sh <out-dir> <vscode-user-data-dir> <extensions-dir>
# The token for GET /dashboard comes from logging in with the throwaway SEED_PASSWORD in backend/.env.debug.
set -euo pipefail
HERE=$(cd "$(dirname "$0")" && pwd); CODE_DIR=$(cd "$HERE/../../01-Code" && pwd)
OUT=$(mkdir -p "$1" && cd "$1" && pwd); DATA=$2; EXT=$3
STATE="$HERE/vscode-driver/state"; mkdir -p "$STATE"; find "$STATE" -name '*.ready' -o -name '*.done' | xargs rm -f
nohup "/Applications/Visual Studio Code.app/Contents/MacOS/Code" --new-window --user-data-dir "$DATA" \
  --extensions-dir "$EXT" --extensionDevelopmentPath="$HERE/vscode-driver" "$CODE_DIR" > "$STATE/code.log" 2>&1 &
CODE_PID=$!
window() { uv run -q --with pyobjc-framework-Quartz python "$HERE/vscode-driver/find_window.py" "Extension Development Host"; }
for name in 01-breakpoints-set 02-server-running 03-paused-in-route 04-conditional-breakpoint-watch 05-continued-500-traceback 06-stopped; do
  for _ in $(seq 600); do [ -f "$STATE/$name.ready" ] && break; sleep 0.2; done
  [ -f "$STATE/$name.ready" ] || { echo "timeout at $name"; tail -5 "$STATE/driver.log"; exit 1; }
  sleep 0.5; screencapture -x -o -l "$(window)" "$OUT/vscode-$name.png"; echo "saved vscode-$name.png"
  if [ "$name" = 02-server-running ]; then
    ( set -a; source "$CODE_DIR/backend/.env.debug"; set +a
      TOKEN=$(curl -sf 127.0.0.1:8060/token -d username=chen@example.com --data-urlencode "password=$SEED_PASSWORD" \
        | python3 -c 'import json,sys; print(json.load(sys.stdin)["access_token"])')
      curl -s -m 120 -o "$OUT/dashboard-response.json" -w "GET /dashboard -> HTTP %{http_code}\n" \
        -H "Authorization: Bearer $TOKEN" 127.0.0.1:8060/dashboard > "$OUT/dashboard-status.txt" ) &
  fi
  touch "$STATE/$name.done"
done
sleep 2; cat "$OUT/dashboard-status.txt" 2>/dev/null || true
kill "$CODE_PID" 2>/dev/null || true  # only the VS Code instance started here
