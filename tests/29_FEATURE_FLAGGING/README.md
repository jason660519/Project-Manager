# 29_FEATURE_FLAGGING

- Company category: `29_FEATURE_FLAGGING`
- 狀態摘要：不適用（排除，尚未實作）
- Applicability: N/A (excluded; not implemented)
- Runner: —
- Last result: Excluded — not a pass
- Exclusion reason: No feature-flag system; capability gating and config fields are not feature flags.
- Evidence: No flag provider/dependency in `package.json`.
- Notes: If flags are added, add flag-state tests and remove flag-gated dead paths after rollout.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
