# 17_COVERAGE_TESTS

- Company category: `17_COVERAGE_TESTS`
- 狀態摘要：適用（尚未設定）
- Applicability: Applicable (not configured)
- Runner: —
- Last result: Not configured — not a pass
- Exclusion reason: No Vitest coverage provider in devDependencies, no coverage report/threshold, and no coverage artifact in CI.
- Evidence: `vitest.config.ts` has no `coverage` block; `package.json` has no coverage package/script.
- Notes: Phase 1: add `@vitest/coverage-v8`, `npm run test:coverage`, publish per-PR coverage, then set thresholds (start with reporting-only, then gate xmux core modules).

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
