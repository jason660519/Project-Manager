# 26_SOAK_TESTS

- Company category: `26_SOAK_TESTS`
- 狀態摘要：適用（尚未實作）
- Applicability: Applicable (not implemented)
- Runner: —
- Last result: Not implemented — not a pass
- Exclusion reason: No long-running soak harness for PTY/terminal/browser panes or leak detection.
- Evidence: `__tests__/keys.arena-runner-stress.test.ts` is a unit-level stress test only, not a soak run.
- Notes: Phase 2: add multi-hour xmux soak measuring RSS, handles, listeners, PTY leaks, and uncaught errors.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
