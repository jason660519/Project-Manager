# 04_FUNCTIONAL_TESTS

- Company category: `04_FUNCTIONAL_TESTS`
- 狀態摘要：適用（尚未實作，僅有冒煙腳本）
- Applicability: Applicable (not yet implemented beyond smoke)
- Runner: `npm run e2e:pilot` (tauri-pilot, macOS)
- Last result: Not run in this pass — not a pass
- Exclusion reason: Not implemented: only 1 smoke script exists (`e2e/tauri-pilot/smoke.project-dashboard.sh`); no end-to-end user-flow suite.
- Evidence: CI job `e2e-tauri-pilot-smoke` (macOS) runs `npm run e2e:pilot:smoke` on PR/main. No xmux functional flows.
- Notes: Add xmux terminal/layout/workspace functional E2E scripts in Phase 2; see `tests/XMUX_STABILITY_PLAN.md`.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
