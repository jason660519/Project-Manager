# 14_STATIC_ANALYSIS

- Company category: `14_STATIC_ANALYSIS`
- 狀態摘要：適用（已納入基線，本次未執行）
- Applicability: Applicable (implemented in verify:baseline; not run in this pass)
- Runner: `npm run verify:baseline` (typecheck, agents:check, docs:check, docs:site:check, audit-table-sheets, static-export-hygiene, native-dialogs, ui-i18n); pre-commit `verify:static-export` + `table:sheet:audit`
- Last result: Not run in this pass — not a pass (only `npm test` was executed)
- Exclusion reason: —
- Evidence: `scripts/verify-baseline.sh` steps; `.githooks/pre-commit`; `scripts/check-static-export-hygiene.mjs`, `scripts/check-native-dialogs.mjs`, `scripts/check-ui-i18n.mjs`, `scripts/audit-table-sheets.mjs`, `scripts/check-agents-drift.mjs`, `scripts/check-legacy-surfaces.mjs`.
- Notes: ESLint is installed (`eslint`, `eslint-config-next`) but has no script or CI step; see `15_LINT_TESTS`.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
