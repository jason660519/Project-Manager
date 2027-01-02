# 12_PENETRATION_TESTS

- Company category: `12_PENETRATION_TESTS`
- 狀態摘要：部分適用（僅邊界與安全測試，無滲透測試）
- Applicability: Partial (boundary/security tests only; no penetration test)
- Runner: `npm test`; `node scripts/check-release-secrets.mjs` (release build)
- Last result: PASS for boundary/security unit tests (as part of `npm test`, 2027-01-02); no penetration test run
- Exclusion reason: No penetration-test scope or tooling; live pen test not performed.
- Evidence: `executionPolicy.test.ts`, `engineerCommandsAllowlist.test.ts`, `ai-assistants.terminal-boundaries.test.ts`, `xmux.terminal-boundaries.test.ts`, `bridge.access-policy.test.ts`, `auth.*.test.ts`, `keys.p0-*.test.tsx`, `admin.auditLogs.test.tsx`.
- Notes: Covers command allow/deny and key-handling boundaries at unit level; does not replace a security review/pentest of Tauri capabilities, FS access, or native browser webview.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
