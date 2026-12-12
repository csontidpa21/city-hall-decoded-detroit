#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
if [[ -z "${ANTHROPIC_API_KEY:-}" ]]; then
  read -r -s -p 'Claude API key (hidden): ' ANTHROPIC_API_KEY
  printf '\n'
fi
if [[ -z "${TAVILY_API_KEY:-}" ]]; then
  read -r -s -p 'Tavily API key (hidden): ' TAVILY_API_KEY
  printf '\n'
fi
if [[ -z "$ANTHROPIC_API_KEY" || -z "$TAVILY_API_KEY" ]]; then
  printf 'Both keys are required for live mode.\n' >&2
  exit 1
fi
export ANTHROPIC_API_KEY TAVILY_API_KEY
exec node server.mjs
