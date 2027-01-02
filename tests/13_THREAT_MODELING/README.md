# 13_THREAT_MODELING

- Company category: `13_THREAT_MODELING`
- 狀態摘要：適用（尚未實作）
- Applicability: Applicable (not implemented)
- Runner: —
- Last result: Not implemented — not a pass
- Exclusion reason: No formal threat model document for Project Manager or xmux.
- Evidence: Related architecture/security decisions exist (`docs/architecture/ADR-013-xmux-libghostty-terminal.md`, `ADR-017-schema-v10-engineer-access-policies.md`, `docs/engineering/`), but they are not a threat model.
- Notes: Create a threat model covering Tauri IPC/capabilities, PTY command execution, AI keys, native browser/webview, Supabase RLS, and local file access.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
