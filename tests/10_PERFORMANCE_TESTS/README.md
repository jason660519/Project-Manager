# 10_PERFORMANCE_TESTS

- Company category: `10_PERFORMANCE_TESTS`
- 狀態摘要：適用（部分已實作，有防護測試與腳本，尚無門檻）
- Applicability: Applicable (partial: guardrail tests + scripts implemented)
- Runner: `npm test` (guardrail tests); `npm run xmux:perf`, `npm run xmux:perf:tauri`, `npm run xmux:perf:matrix`; `node scripts/xmux-perf-static.mjs --json`
- Last result: PASS for static/sample guardrail tests (as part of `npm test`, 2027-01-02); live runtime/Tauri/matrix benchmarks not run in this pass
- Exclusion reason: —
- Evidence: Tests: `xmux.perf-static-script.test.ts`, `xmux.perf-runtime-script.test.ts`, `xmux.perf-tauri-script.test.ts`, `xmux.perf-matrix-script.test.ts`, `xmux.nativePtyBenchmark.test.ts`, `xmux.terminalRegistry.performance.test.ts`. Static report (2027-01-02): webglAddonLoaded=true, ptyOutputBatched=true, ptyExitHandled=true, nativePtyBenchmarkHook=true, tauriPerfRunner=true, matrixPerfRunner=true, persistDebounceMs=200, entriesPollToInstallerRatio=0.03506253844576584.
- Notes: No thresholds enforced in CI. Establish baseline metrics and gates in Phase 2; see `tests/XMUX_STABILITY_PLAN.md`.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
