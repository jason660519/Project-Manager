# 11_BENCHMARK_TESTS

- Company category: `11_BENCHMARK_TESTS`
- 狀態摘要：適用（有評估工具，尚無基準門檻）
- Applicability: Applicable (harness exists; no gated baseline)
- Runner: `npm run eval:*`; `npm run xmux:perf:matrix`
- Last result: Not run in this pass — not a pass
- Exclusion reason: No committed benchmark baseline or pass/fail thresholds; eval and perf-matrix harnesses are not wired into `verify:baseline`/CI.
- Evidence: `eval/` has 44 files: runners/adapters, scoring, datasets, routing policy, scenario profiles, sample reports (`eval/reports/arena-report.v1.json`, `.md`). `scripts/xmux-perf-matrix.mjs` runs payload-size matrix.
- Notes: Phase 3: define reproducible benchmark hardware/workload and compare xmux vs cmux under the same harness before any "surpass cmux" claim.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
