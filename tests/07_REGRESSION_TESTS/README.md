# 07_REGRESSION_TESTS

- Company category: `07_REGRESSION_TESTS`
- 狀態摘要：適用（部分已實作，尚無專用回歸套件）
- Applicability: Applicable (partially implemented)
- Runner: `npm test`
- Last result: PASS for existing regression-style tests (as part of `npm test`, 2027-01-02); no dedicated regression suite
- Exclusion reason: —
- Evidence: Full 255-file Vitest suite runs on every PR/main via `verify:baseline`; regression-style tests include `xmux.registry.test.tsx`, `xmux.layoutPersistence.test.ts`, `xmux.browser-url-chrome.test.tsx`, `chat.input.test.tsx`, `auth.*.test.ts`, `migrate.*.test.ts`.
- Notes: Add a named regression subset and a triage rule for fixed bugs; capture reproduced bugs as failing-then-passing tests near code or under `tests/07_REGRESSION_TESTS/` (index card + linked test).

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
