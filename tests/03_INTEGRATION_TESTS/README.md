# 03_INTEGRATION_TESTS

- Company category: `03_INTEGRATION_TESTS`
- 狀態摘要：適用（部分已實作；Supabase 與 Tauri E2E 可選）
- Applicability: Applicable (implemented; partly opt-in)
- Runner: `npm test` (route/bridge integration); `npm run test:supabase-rls` (opt-in); `npm run e2e:pilot:smoke` (macOS)
- Last result: PASS for Vitest route/bridge integration subset (as part of `npm test`, 2027-01-02); live Supabase RLS and Tauri E2E not run in this pass
- Exclusion reason: —
- Evidence: Vitest: `xmux.terminal-boundaries.test.ts`, `supabase.migrations.rls-contract.test.ts`, `editor.list-files-route.test.ts`, `chat.route.test.ts`, `githubSyncRoute.test.ts`, `bridge.*.test.ts`, `capabilities.*.test.ts`. Supabase: `infra/supabase/tests/` has 10 `.test.sql` files plus helpers/fixtures (13 files total); `scripts/test-supabase-rls.mjs` is opt-in via `PM_SUPABASE_RLS_INTEGRATION=1` and needs `psql` or Docker.
- Notes: `__tests__/supabase.rls-integration.test.ts` included 1 skipped test in the `npm test` run. Wire the live RLS runner into CI in Phase 1.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
