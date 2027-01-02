# 38_LOGS_EVENTS

- Company category: `38_LOGS_EVENTS`
- 狀態摘要：適用（部分：瀏覽器主控台擷取有測試）
- Applicability: Applicable (partial)
- Runner: `npm test`; manual `npm run verify:dev-issues -- --routes <route>`
- Last result: PASS for browser-console capture tests (as part of `npm test`, 2027-01-02); `verify:dev-issues` not run in this pass
- Exclusion reason: No automated assertion suite for bridge logs, PTY OSC events, or all event listener races.
- Evidence: `xmux.browser-url-chrome.test.tsx` covers native browser console entries/capture/clear payloads; `bridgeEventListeners.test.ts` covers listener registration; `docs/engineering/runtime-bridge.md` §4 describes safe unlisten.
- Notes: Phase 2: add OSC 9/99/777 notification event tests and renderer/log event assertions.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
