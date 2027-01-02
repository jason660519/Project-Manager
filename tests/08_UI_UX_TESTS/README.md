# 08_UI_UX_TESTS

- Company category: `08_UI_UX_TESTS`
- 狀態摘要：適用（部分已實作，jsdom 行為測試與手動冒煙）
- Applicability: Applicable (partially implemented)
- Runner: `npm test` (jsdom RTL); manual smoke + `npm run verify:dev-issues -- --routes <route>`
- Last result: PASS for jsdom UI behavior tests (as part of `npm test`, 2027-01-02); visual/manual smoke not run in this pass
- Exclusion reason: —
- Evidence: RTL tests for xmux view/registry, browser URL chrome, chat input/panel, TopBar, auth, dashboard, progress sheets, dispatch modals, folders, settings. Manual contract: Chrome/Safari/Tauri smoke and Next.js Issues badge = 0.
- Notes: No screenshot/visual regression, no real WebView pixel/accessibility checks. UI changes still require manual smoke per AGENTS.md.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
