#!/usr/bin/env bash
# Point this repo's git hooks at .githooks/ (version-controlled, no Husky dependency).
# Usage:
#   bash scripts/install-githooks.sh          explicit install (fails outside a git worktree)
#   bash scripts/install-githooks.sh --auto   npm prepare lifecycle mode: skip safely
#                                             when git/worktree is unavailable or in CI
set -euo pipefail

MODE="manual"
if [[ "${1:-}" == "--auto" ]]; then
  MODE="auto"
fi

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

skip_or_fail() {
  if [[ "$MODE" == "auto" ]]; then
    echo "githooks auto-install skipped: $1 (run 'npm run githooks:install' manually if needed)"
    exit 0
  fi
  echo "githooks install failed: $1" >&2
  exit 1
}

if ! command -v git >/dev/null 2>&1; then
  skip_or_fail "git is not available in PATH"
fi

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  skip_or_fail "not inside a git worktree ($ROOT)"
fi

if [[ "$MODE" == "auto" ]]; then
  if [[ "${PM_SKIP_GITHOOKS_INSTALL:-}" == "1" ]]; then
    skip_or_fail "PM_SKIP_GITHOOKS_INSTALL=1"
  fi
  if [[ -n "${CI:-}" || -n "${GITHUB_ACTIONS:-}" ]]; then
    skip_or_fail "CI environment detected"
  fi
fi

for hook in .githooks/pre-commit .githooks/pre-push; do
  if [[ ! -f "$hook" ]]; then
    skip_or_fail "missing hook file: $hook"
  fi
done

chmod +x .githooks/pre-commit .githooks/pre-push
git config core.hooksPath .githooks

echo "Installed git hooks → .githooks (core.hooksPath=$(git config core.hooksPath))"
echo "Pre-commit runs: npm run verify:static-export (when .ts/.tsx files are staged)"
echo "Pre-push runs: npm run verify:baseline by default (full local baseline)"
echo "  Lighter opt-out: PM_PRE_PUSH_QUICK=1 git push (runs verify:quick)"
echo "  Skip hook: PM_SKIP_PRE_PUSH_VERIFY=1 git push (document why in the PR)"
