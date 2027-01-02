# 20_PROPERTY_BASED_TESTS

- Company category: `20_PROPERTY_BASED_TESTS`
- 狀態摘要：適用（尚未實作）
- Applicability: Applicable (not implemented)
- Runner: —
- Last result: Not implemented — not a pass
- Exclusion reason: No property-based testing library (e.g., fast-check) installed.
- Evidence: Candidates: layout tree invariants (split/close/ratio clamps in `components/terminal/blockLayout.ts`), block item destruction, workspace path derivation, persistence version round-trips.
- Notes: Phase 2: add invariant suites for layout tree and persistence; run in `npm test`.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
