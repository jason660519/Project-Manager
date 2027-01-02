# 23_TAP_COMPARE

- Company category: `23_TAP_COMPARE`
- 狀態摘要：不適用（排除）
- Applicability: N/A (excluded)
- Runner: —
- Last result: Excluded — not a pass
- Exclusion reason: Local desktop app; no production traffic capture or replay layer.
- Evidence: No traffic capture/proxy/replay infrastructure in repo.
- Notes: If remote backend traffic is profiled later, compare sanitized request contracts rather than user traffic.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
