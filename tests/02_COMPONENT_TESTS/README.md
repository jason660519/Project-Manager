# 02_COMPONENT_TESTS

- Company category: `02_COMPONENT_TESTS`
- 狀態摘要：適用（已實作，jsdom 元件測試）
- Applicability: Applicable (implemented)
- Runner: `npm test` (Vitest + jsdom + @testing-library/react)
- Last result: PASS (as part of `npm test`, 2027-01-02)
- Exclusion reason: —
- Evidence: Component tests in `__tests__/`: `xmux.registry.test.tsx`, `xmux.browser-url-chrome.test.tsx`, `BrowserSlot.native-bounds.test.tsx`, `chat.*.test.tsx`, `dispatch.*.test.tsx`, `TopBar.chat-resize.test.tsx`, `projects.initializeTemplates.test.tsx`, `auth.workspacePicker.test.tsx`, and others.
- Notes: Tests run in jsdom, not a real browser or Tauri WebView. No visual regression/screenshot diffing yet.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
