# 36_PROFILING

- Company category: `36_PROFILING`
- 狀態摘要：適用（部分工具，尚無剖析基線）
- Applicability: Applicable (partial harness)
- Runner: `npm run xmux:perf:runtime`, `npm run xmux:perf:tauri`, `npm run xmux:perf:matrix`; `node scripts/xmux-perf-static.mjs --json`
- Last result: Not run live in this pass; static/sample guardrail tests PASS as part of `npm test` (2027-01-02)
- Exclusion reason: No CPU/RSS/FPS profiler integration or committed profile baseline; live profiling not run in this pass.
- Evidence: `scripts/xmux-perf-runtime.mjs`, `scripts/xmux-perf-tauri.mjs`, `scripts/xmux-perf-matrix.mjs`, `scripts/xmux-perf-static.mjs`; `lib/xmux/nativePtyBenchmark.ts`.
- Notes: Phase 2: capture baseline p50/p95 latency, frame budget, RSS, and handle counts on reference hardware; store reports under ignored `.project-manager/e2e-reports/`.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
