# 27_CANARYING

- Company category: `27_CANARYING`
- 狀態摘要：不適用（排除）
- Applicability: N/A (excluded)
- Runner: —
- Last result: Excluded — not a pass
- Exclusion reason: No production fleet/canary channel; releases are desktop Tauri builds.
- Evidence: Release path is `npm run tauri:build`; no deployment/canary infrastructure.
- Notes: If beta channel builds are introduced, add staged rollout metrics in Phase 4.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
