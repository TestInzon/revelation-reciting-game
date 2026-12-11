# Revelation Reciting Game — Version History

All notable changes to this project are recorded here.
Format follows [Keep a Changelog](https://keepachangelog.com/), versions follow [Semantic Versioning](https://semver.org/): MAJOR.MINOR.PATCH

- **Live test site:** https://testinzon.github.io/revelation-reciting-game/
- **Repository:** https://github.com/TestInzon/revelation-reciting-game (branch: `main`)
- **Owner account:** TestInzon (test account, Google sign-in via paulinzon2@gmail.com)
- **Status:** TEST ONLY — not linked from the live 13 Pages site. Planned live home, once approved: a separate page linked from 13pages.github.io.
- **Game spec (Paul, 11 Dec 2026):** Memorise Revelation verses of the user's choosing (verse range, not only whole chapters).
  - Typing mode: missed words marked red, misspelt words marked orange, punctuation has no penalty.
  - Speaking mode: incorrect words and missing words marked.
  - Percentage (%) of correct words shown at the end.

---

## [1.0.0] — 2026-12-12 01:27–01:28 AEDT — First live test deployment

First version published on GitHub Pages, on the separate TestInzon test account, so nothing on the live sites was touched.

### Added
- Repository `TestInzon/revelation-reciting-game` created manually by Paul on github.com (the Muse GitHub connector could read the account but was refused repo creation — 403 "Resource not accessible by integration").
- GitHub Pages enabled: Settings → Pages → Deploy from a branch → `main` / `/ (root)`.
  GitHub reported: "Your site is live at https://testinzon.github.io/revelation-reciting-game/", last deployed by TestInzon 12 Dec 2026, 1:28 AM GMT+11.
- Commit on `main`, 12 Dec 2026 1:27 AM AEDT, message **"Add Revelation Reciting Game"**, containing exactly:
  - `index.html` — 24,909 bytes — SHA-256 `7371c5e58bd3f413d6f79c8cfcc627f250cf3133c97c702bddd72c3956cae5ef`
  - `translations-niv2011.js` — 64,384 bytes — SHA-256 `f2b7a2dbe28db3c507cdffab86b0bb5bd674d9efe1d429a782df253ff172ecc5`
  - `translations-niv1984.js` — 63,621 bytes — SHA-256 `08352a67085acd9ba1944aa715686336a920aef5cfb32f98a411a1d1c2ea7d47`
  - `translations-korean.js` — 68,254 bytes — SHA-256 `cbc946c6e7d2bbbe82c494cac296015817a9a0ad38c0e9965b1ec434caafff35`
  - (`README.md` from repo creation remains in the root.)
- Verified live after deployment (by the uploading browser session and independently by Momo):
  page title "Revelation Reciting Game — 13 Pages", game controls showing, translation options NIV 2011 / NIV 1984 / Korean, chapter and verse-range pickers showing.

### Changed (technical, no gameplay change)
- The single preview file (220,792 bytes) was split into `index.html` + 3 translation data files for deployment, because the whole file exceeded the GitHub connector's single-upload argument limit.
  The `TRANSLATIONS` data that was inline in the preview is now loaded from the 3 JS files into `window.__TRANS_PARTS`, and the game code reads it as `const TRANSLATIONS = window.__TRANS_PARTS;`. Wording, verses and game logic are unchanged from preview v0.3.

### Known issues / notes
- The Muse GitHub connector still cannot write to TestInzon repos (403 persisted after revoke + re-link of the Meta Muse AI app). All uploads to this account are done by browser upload to github.com, signed in as TestInzon via Google.
- TestInzon does not support password sign-in ("This account does not support password sign-in") — sign-in is "Continue with Google" only.
- Speaking mode requires Chrome (or a browser with the Web Speech API) and microphone permission; see v0.3 notes.
- No re-theme has been done — Paul parked re-theming on 11 Dec 2026: functionality first.

---

## [0.3.0] — 2026-12-11 ~17:44 AEDT — Preview: microphone access prompt

Preview file shared in the Mr. Git chat for Paul to test; not published online.

### Added
- **🎤 Enable microphone** button in Speak mode. Tapping it (or "Start reciting") triggers the browser's own microphone-permission prompt, on phone, tablet and desktop.
- Blocked-microphone help: if the mic was previously blocked, the page shows the exact unblock steps for the user's browser (Chrome on computer/Android, Safari on iPhone/Mac).
- Blocked mic is now detected as soon as Speak mode opens, instead of failing quietly during reciting.

### Requested by
- Paul, voice call ~17:43 AEDT 11 Dec 2026: "if the mic isn't working can we also pull up a prompt on the user's browser whether it's phone or on tablet or on desktop to get the mic access?"

---

## [0.2.0] — 2026-12-11 ~17:41 AEDT — Preview: speech & grading fixes

### Fixed
- **"Grade me" button appeared to do nothing** — it stayed stuck until a transcript existed. It now always responds.
- **Listening failed silently** when the microphone was blocked — speech-recognition errors are now surfaced to the user instead of the feature quietly doing nothing.
- Listening now continues through natural pauses in speaking, instead of stopping early.
- (Grading itself was verified working in testing at this point: a test run scored 93% with correct words marked.)

### Reported by
- Paul, ~17:40 AEDT 11 Dec 2026: the listening feature showed no live feed of words as he spoke, and the Grade me button didn't work.

---

## [0.1.0] — 2026-12-11 ~17:30 AEDT — First playable preview

Single HTML file (`revelation-reciting-game.html`, 220,792 bytes) built by Momo (Mr. Git chat) and shared in chat as a file for Paul to test first — Paul's instruction: do NOT push updates live, send the game as an HTML file in chat.

### Added
- Verse picker: translation (NIV 2011, NIV 1984, Korean — the full book of Revelation, all 22 chapters, from the 13 Pages site data), chapter, and a from-verse / to-verse range of the user's choosing.
- Study view of the chosen verses.
- **Type it mode:** type the verses from memory; grading marks missed words red and misspelt words orange; punctuation carries no penalty; a % correct score is shown at the end.
- **Speak it mode:** recite the verses aloud using browser speech recognition; grading marks incorrect and missing words; a % correct score is shown at the end.
- Styling matched to the 13 Pages Revelation site (parchment / gold, EB Garamond + Cinzel).

### Decisions recorded at this point (Paul)
- Name for now: **"Revelation Reciting Game"**.
- Test set is verses of the user's choosing (a range), not only whole chapters.
- Eventual live home: a separate page linked from the 13pages.github.io site (13Pages account) — only after Paul is happy with the preview.
- Re-theming parked: the re-theme idea concerned the Revelation website, and Paul said to focus on functionality first.

---

## Version control rules for this project (from v1.0.0)

1. Every change gets a new version number and an entry in this file **in the same commit** — what changed, why, who asked for it, and when (AEDT).
2. A change is not "done" until the live page has been re-checked after deployment.
3. Preview versions are `0.x`; the first live test deployment is `1.0.0`. The move to the live 13 Pages site will be a new MAJOR version.
4. File checksums (SHA-256) are recorded for each deployed version so any copy can be verified against this record.
5. Local master copies live at `~/workspace/github/revelation-reciting-game/`; the original single-file previews live at `~/workspace/github/13pages/revelation-reciting-game.html`.
