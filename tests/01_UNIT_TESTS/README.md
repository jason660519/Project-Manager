# 01_UNIT_TESTS

- Company category: `01_UNIT_TESTS`
- 狀態摘要：適用（已實作，測試保留在程式碼旁）
- Applicability: Applicable (implemented; tests stay near code per GOV-003)
- Runner: `npm test` (Vitest); Rust `cargo test --manifest-path src-tauri/Cargo.toml` (not wired)
- Last result: PASS — `npm test` (2027-01-02): 255 files / 1603 passed / 1 skipped / exit 0
- Exclusion reason: —
- Evidence: Existing near-code tests: `__tests__/` (226 files), `lib/i18n/__tests__/` (2), `.project-manager/features/*/tests/` (27). `src-tauri/src/` contains 49 `#[test]`/`#[tokio::test]` attributes, but `verify:baseline` runs `cargo check` only.
- Notes: No tests were moved into `tests/01_UNIT_TESTS/` in this pass. New pure-logic tests should live next to the module they test and be listed here.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
