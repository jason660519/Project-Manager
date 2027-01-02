# 15_LINT_TESTS

- Company category: `15_LINT_TESTS`
- 狀態摘要：適用（尚未接入）
- Applicability: Applicable (not wired)
- Runner: — (no lint script)
- Last result: Not configured — not a pass
- Exclusion reason: No `lint` npm script, ESLint config, or CI lint step, even though `eslint` and `eslint-config-next` are devDependencies.
- Evidence: `package.json` devDependencies include `eslint` ^9 and `eslint-config-next` ^16.5.3; scripts have no `lint`.
- Notes: Phase 1: add ESLint flat config + `npm run lint`, then add to `verify:baseline` and CI.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
