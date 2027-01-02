# 19_FUZZ_TESTS

- Company category: `19_FUZZ_TESTS`
- 狀態摘要：適用（尚未實作）
- Applicability: Applicable (not implemented)
- Runner: —
- Last result: Not implemented — not a pass
- Exclusion reason: No fuzz harness or fuzzing library installed.
- Evidence: High-value candidates: persisted layout snapshots (`lib/xmux/layoutPersistence.ts`), selected-element payloads (`lib/xmux/selectedElementSnippet.ts`), workspace path inputs (`lib/xmux/workspacePaths.ts`), terminal API command bodies (`app/api/xmux/terminal/route.ts`), migration inputs (`lib/storage/migrate.ts`).
- Notes: Phase 2: add deterministic fuzz/property tests with corpus examples and crash-only assertions for parsers and persistence.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
