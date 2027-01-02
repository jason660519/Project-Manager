# 25_LOAD_TESTS

- Company category: `25_LOAD_TESTS`
- 狀態摘要：適用（尚未實作）
- Applicability: Applicable (not implemented)
- Runner: —
- Last result: Not implemented — not a pass
- Exclusion reason: No load test for many workspaces, panes, terminal tabs, or concurrent browser panes.
- Evidence: Phase 2 candidate: stress xmux workspace/pane counts and layout resize throughput.
- Notes: Design a bounded load matrix (e.g., 20 workspaces, 8-16 tabs) with measurable latency/memory targets in `tests/XMUX_STABILITY_PLAN.md`.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
