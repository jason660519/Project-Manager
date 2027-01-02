# 34_CHAOS_TESTING

- Company category: `34_CHAOS_TESTING`
- 狀態摘要：適用（尚未實作）
- Applicability: Applicable (not implemented)
- Runner: —
- Last result: Not implemented — not a pass
- Exclusion reason: No fault-injection/chaos harness for PTY kill, renderer crash/reload, corrupt storage, or bridge failure.
- Evidence: Phase 2 candidates: kill shell mid-session, corrupt `pm.xmux.layout.snapshots`, reload WebView, fail native browser command.
- Notes: Start with deterministic fault-injection tests in Vitest/tauri-pilot, then nightly chaos.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
