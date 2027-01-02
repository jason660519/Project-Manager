# 41_AUDITING

- Company category: `41_AUDITING`
- 狀態摘要：適用（部分：稽核/存取測試與 RLS）
- Applicability: Applicable (partial)
- Runner: `npm test`; `npm run test:supabase-rls` (opt-in); `node scripts/check-release-secrets.mjs`; `npm run table:sheet:audit` in baseline
- Last result: PASS for unit-level audit/access tests (as part of `npm test`, 2027-01-02); live RLS SQL, release secret check, and baseline table audit not run in this pass
- Exclusion reason: No persistent client-side audit log; admin audit logs are Supabase-backed.
- Evidence: `admin.auditLogs.test.tsx`, `mobileRemoteAudit.test.ts`, `auth.auditLogs.test.ts`, `bridge.access-policy.test.ts`, `supabase.migrations.rls-contract.test.ts`; live SQL in `infra/supabase/tests/`.
- Notes: Phase 1: run Supabase RLS SQL in CI (ephemeral Postgres) and include `check-release-secrets` in release workflow.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
