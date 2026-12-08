#!/usr/bin/env bash
# Serve the House of Knowledge on localhost:4321.
# Idempotent: if the port is already serving this directory, it says so.

set -euo pipefail

PORT="${PORT:-4321}"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LOG="${TMPDIR:-/tmp}/hok-server.log"

if curl -sf -o /dev/null "http://127.0.0.1:${PORT}/index.html"; then
  echo "Already serving on http://127.0.0.1:${PORT}"
  exit 0
fi

if ss -ltn 2>/dev/null | grep -q ":${PORT} "; then
  echo "Port ${PORT} is in use by another process. Set PORT=<n> and retry." >&2
  exit 1
fi

nohup python3 -m http.server "${PORT}" --bind 127.0.0.1 --directory "${ROOT}" >"${LOG}" 2>&1 &
sleep 1

if curl -sf -o /dev/null "http://127.0.0.1:${PORT}/index.html"; then
  echo "Serving ${ROOT} on http://127.0.0.1:${PORT}  (log: ${LOG})"
else
  echo "Server did not come up. See ${LOG}" >&2
  exit 1
fi
