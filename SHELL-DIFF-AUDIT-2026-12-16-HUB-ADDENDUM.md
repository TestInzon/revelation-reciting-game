# Shell Diff Audit — Hub-side addendum (v2.5.7, 16 Dec 2026)

Companion to `SHELL-DIFF-AUDIT-2026-12-16.md` (the register itself is
not rewritten). Paul's rulings of 16 Dec 2026 (~10:14 PM AEDT):
**mirror the hub's full profile panel on Origin**, and **the Messages
unread badge is wanted — on both sides — but must be disable-able in
the big Settings**. Hub v2.5.7 closes the hub-side items below; the
Origin mirror is a sibling build.

| ID | Status (hub side) | How |
|---|---|---|
| D1 | **Closed** | `.tb-menu` declares its own `background`/`border` in `app.css` — the exact values the global `button` cascade used to lend it (light #FFFFFF / #C9D6E4, dark #1B2A3A / #354B63). Both are contract rows now; the contract test proves the values survive stripping the global rule's paint. (Origin's dark menu surface still differs — sibling build; spec item 4.) |
| D3 | **Closed** | One ARIA contract: the menu button carries `aria-controls="projSidebar"` and its `aria-expanded` is initialised from `rrgMenuOpenNow()` (true state) at render, then synced on every path as before. |
| D5 | **Ruled + hub wiring closed** | Paul wants the badge on Origin too, disable-able in Settings. Hub side: the new `showMsgBadge` pref (default on; localStorage `tp_msg_badge` + Firebase `users/<uid>/prefs/showMsgBadge`) hides the badge in `renderShell()` and `rrgRenderDmBadge()` while counting continues. Origin's badge element itself is the sibling build. |
| D8 | **Closed (hub half)** | The hub aside now carries `id="projSidebar"`, matching Origin and giving `aria-controls` its target. |
| D9 | **Closed** | Friends can be active (Home page in its `#friends` state; Home in every other Home state), the active item carries `aria-current="page"`, and a `hashchange` re-render keeps the highlight honest when the hash changes in-page. |
| D12 | **Ruled** | Mirror the hub's full panel on Origin (sibling build). The panel's shared content is now written into SHELL-SPEC's contract section. |
| D17 | **Closed** | Hub panel `aria-label` is now Origin's "Profile and mini settings". |
| D19 | **Closed** | Origin's three scrollbar rules ported verbatim into `app.css` (8px; track `var(--parchment)`; thumb `var(--rule)`, radius 4px). |
| D23 | **Closed** | `messages.html` gained `<div id="tabbar"></div>` — all five hub pages now carry the placeholder. |
| D24 | **Recorded** | Page-specific extra snippets (index routing, home boot-data) are noted as per-page design in SHELL-SPEC's contract section; the two shared snippets are asserted byte-identical by the contract test. |

**Prevention (the other half of Paul's question):**
`/tmp/rrg-test/check-shell-contract.js` — 536 assertions across the
four layers the old check missed: (A) the full CSS contract as data
(v253's rows + menu surface, all hovers, the `.pp-*` family,
`.theme-seg`, `.sb-badge`, scrollbars, focus/tap-highlight);
(B) the rendered shell DOM (nav list, panel sections, ARIA);
(C) computed styles through the real jsdom cascade, incl. the D1
cascade-independence proof; (D) behaviour (persistence, the badge
setting, Esc/backdrop/link closes); (E) hub-internal scaffolding
(placeholders + byte-identical pre-paint snippets on all five pages).

Still open after v2.5.7 (Origin side / sibling build): D2, D4, D6,
D7 (recorded as contract), D10, D11, D13, D14, D15, D16, D18, D20,
D21, D22, and the D1/D5/D12 mirrors.
