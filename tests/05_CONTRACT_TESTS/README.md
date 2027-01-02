# 05_CONTRACT_TESTS

- Company category: `05_CONTRACT_TESTS`
- 狀態摘要：適用（已實作，介面與邊界合約測試）
- Applicability: Applicable (implemented)
- Runner: `npm test`
- Last result: PASS (as part of `npm test`, 2027-01-02)
- Exclusion reason: —
- Evidence: `supabase.migrations.rls-contract.test.ts`, `capabilities.registry.test.ts`, `capabilities.stateMachine.test.ts`, `bridge.access-policy.test.ts`, `xmux.terminal-boundaries.test.ts`, `browser-bounds.test.ts`, `executionPolicy.test.ts`, `engineerCommandsAllowlist.test.ts`.
- Notes: Covers app-level bridge/API/capability contracts. No live external-provider (Anthropic/OpenAI/Gemini) contract tests; adapters are tested via local/mock schemas.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
