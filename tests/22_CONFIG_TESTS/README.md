# 22_CONFIG_TESTS

- Company category: `22_CONFIG_TESTS`
- 狀態摘要：適用（已實作）
- Applicability: Applicable (implemented)
- Runner: `npm test`; `npm run verify:baseline` static checks; `npm run tauri:build` release secret check
- Last result: PASS for config/contract tests (as part of `npm test`, 2027-01-02); baseline static checks and release secret check not run in this pass
- Exclusion reason: —
- Evidence: `supabase.publicConfig.test.ts`, `migrate.v2-to-v3.test.ts` through `migrate.v9-to-v10.test.ts`, `storage.migrate.test.ts`, `keys.envParser.test.ts`, `keys.envImportModal.test.tsx`, `backendProfiles.test.ts`, `capabilities.registry.test.ts`, `projectSetup.test.ts`, `launcherProfile.test.ts`, `documentationSiteManifest.test.ts`.
- Notes: No cross-OS env/config matrix; `scripts/check-release-secrets.mjs` only runs during `tauri:build`.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
