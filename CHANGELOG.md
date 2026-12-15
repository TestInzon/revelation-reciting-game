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

## ✨ [1.2.0] — 2026-12-15 AEDT — Animated onboarding + Meta Muse theme

**Status: ✅ DEPLOYED & VERIFIED LIVE — 15 Dec 2026, 11:58 PM AEDT.** Commit `d7dbd6e3d3c29ca9514665483e97fe19dc5a74d4` on `main` ("v1.2.0 — Meta Muse retheme + animated sign-in / guest onboarding"); Release **v1.2.0** published as Latest: https://github.com/TestInzon/revelation-reciting-game/releases/tag/v1.2.0. No Firebase or database changes were needed: `firebase-config.js`, `database.rules.json` and the three translation files are unchanged from v1.1.0.

### ✨ Added — animated onboarding (sign-in choice + sign-up flow)
- **A Muse-themed onboarding overlay** (modal card, fade + slide step transitions at ~250–350 ms, animated progress dots), requested by **Paul on 15 Dec 2026**: signing in should feel imperative — it is what saves a player's stats, friends, username and character — while still letting anyone play as a guest. Paul pointed to the Arc browser's sign-up as the delight benchmark: smooth, clean, animated, enticing.
- **Step 0 — Choice (welcome):** a soft Muse-blue gradient glow behind the five characters, a short pitch, and two clear options: **"Sign in / Create account"** (primary, with the benefits — 📊 save your stats · 👥 keep your friends · ✨ your username & character everywhere) and **"Continue as guest"** (secondary, noting guests get no saved stats or friends but can sign in any time).
- **Step 1 — Email:** the existing email-link sign-in, reused as-is (one shared send path for the panel and the onboarding). Sending advances to an animated **"Check your email 📬"** state — pulsing dots, the address shown, a Resend option — and the sign-in link still completes on the game page exactly as in v1.1.0.
- **Step 2 — Username:** shown automatically when a sign-in completes with an unfinished profile, replacing the account panel's static "Finish setting up your profile" box as the primary path (the panel's later profile editing is unchanged). The username field gives **live feedback while typing** — checks for length, allowed characters and the profanity filter, reusing the existing validation/filter code — and an invalid name shakes the card gently and cannot continue.
- **Step 3 — Character:** the five character tiles (lift on hover, pop with a blue ring when selected; Blue Lion pre-selected as the default). Continue saves username + character together through the existing profile save path.
- **Step 4 — Welcome:** the player's character, username and friend code, with a **"🎮 Start playing"** button that closes the overlay and scrolls to the multiplayer panel.
- **Triggers & rules:** the account panel's sign-in button opens the onboarding at the email step; clicking **Create a match** or **Join with code** as a signed-out guest opens the choice screen first — choosing guest runs the original action, and the choice is **remembered for the rest of the session** (sessionStorage) so it isn't asked again; choosing sign-in goes to the email step. Signed-in players with complete profiles never see it; the ✕ close is a plain "not now" with no side effects; **solo play is never gated**; and if accounts are unavailable (placeholder config / SDK failure) the overlay never appears and behaviour is exactly as in v1.1.0.

### 🎨 Changed — full retheme to the Meta Muse app design language
- The whole page now uses **Paul's Muse theme** — the same design language as his boards and Spaces: clean **white / very pale blue-grey** page, **near-black ink** text, **pale blue-grey panels and insets** (#EAF1F8 / #EFF5FB), **Muse blue #0064D1** accent (hover #0053AE), **pill-shaped blue buttons**, white cards with 1px #DCE5EE borders, large 20 px radii and soft cool shadows, and clean sans typography throughout (title included — no serif).
- Verse text sits in a pale blue-grey inset box in a comfortable sans (1.12 rem / 1.8 line-height); inputs are white with #C9D6E4 borders and a blue focus ring; room and friend codes, verse numbers and the big score are Muse blue; character tiles are white cards with a blue selection ring.
- Grading stays unmistakable on white: missed = strong red, misspelt = strong orange with dotted underline, wrong word = red wavy underline. The winner banner is a soft green tint; help/info boxes are pale blue.
- This **supersedes the v1.1.0 "Claude-style" warm theme** (paper background, clay accent): 📌 Paul found that retheme still looked too much like the old design, so v1.2.0 removes the warm palette entirely — no clay/paper colours remain in the visible UI.

### 📌 Decisions and version control
- 📌 **Muse theme, not Claude theme (Paul, 15 Dec 2026):** the game's page is to use the Meta Muse app design and colours — the design language Paul already uses across his boards and Spaces.
- 📌 **Sign-in imperative but optional (Paul, 15 Dec 2026):** the sign-in pitch is front-and-centre at the moment a guest reaches for multiplayer, with "Continue as guest" always offered and remembered per session; solo play is never interrupted.
- Onboarding is a new feature plus a full retheme on the game's own version line, so **v1.1.0 → v1.2.0**.

### 🚀 Deployment — ✅ done 15 Dec 2026, 11:55–11:59 PM AEDT
- **Files uploaded to `TestInzon/revelation-reciting-game` (`main`) by browser upload** (the GitHub connector cannot write to TestInzon repos — see v1.0.0 notes), commit `d7dbd6e`:
  - `index.html` — 103,936 bytes — SHA-256 `be3e5326fc48f463bccb8fe0ec47ad8ee5cdc855c0e83be8380924742cb5d4e5`
  - `CHANGELOG.md` — updated in the same commit.
  - Unchanged from v1.1.0: `firebase-config.js`, `database.rules.json`, the three `translations-*.js` files and the five `avatars/*.png` files (checksums match the v1.1.0 entry below).
- **Live checks (15 Dec 2026 ~11:58 PM AEDT, https://testinzon.github.io/revelation-reciting-game/):** ✅ new Muse theme serving (white cards, pale blue-grey, Muse-blue pill buttons; the first load briefly showed the old theme while GitHub Pages propagated, a reload showed the new one); ✅ multiplayer panel ready and account panel present; ✅ guest clicking "Create a match" opened the onboarding choice step ("🎉 Play together — and keep your progress"); ✅ "Continue as guest" closed the overlay and, after entering the display name the page requires, created room **JUDQ5H** normally (Revelation 1:1–3 lobby, host waiting state correct); ✅ the account panel's sign-in button opened the onboarding email step ("Sign in with your email") — no email was sent during the check. The full sign-in → username → character onboarding round trip was verified in the local stubbed harness (92/92 checks) and the email-link mechanism itself was proven live in v1.1.0; a brand-new live sign-in will land on the username step as designed (the existing test profile, TesterA, is already complete, so it does not trigger it).

---

## 🚀 [1.1.0] — 2026-12-15 AEDT — Multiplayer matches, sign-in, saved stats, friends & profiles + GoatCounter

**Status: ✅ DEPLOYED & VERIFIED LIVE on the test site, 15 Dec 2026.** The free Firebase project **revelation-reciting-game** (Spark plan, no billing) was created under Paul's test Google account (paulinzon2@gmail.com) on 15 Dec 2026, its Realtime Database was created, the real configuration was added to `firebase-config.js`, and the game also got its own GoatCounter site (code `revelation-reciting-game`). Upload, live match, sign-in and stats checks all passed; see the Deployment section at the end of this entry.

### ✨ Added — multiplayer
- **Two-to-ten player matches over the internet**, requested by **Paul on 15 Dec 2026 (voice call, AEDT)** so people on different computers, networks and in different countries can play together.
- A player enters a display name, and the **host creates a match from the currently selected passage** — translation (NIV 2011, NIV 1984 or Korean), chapter and verse range — and receives a **six-character room code** using only unambiguous characters.
- Up to **10 players total** can join with the code. An 11th player is rejected with a clear “room is full” message.
- The lobby shows every player, the host, and each player's ready/finished state. The host can start once at least two players are present.
- On start, every connected client loads the room's passage, hides the text and opens the existing recitation test panel. Players keep their own choice of the existing typing or speaking mode.
- Grading reuses the existing `gradeRecitation` logic unchanged. After grading, each client submits its player's name, transcript, percentage, correct/misspelt/wrong/missed/total counts, duration and submission time to the room.
- The match view updates live as players finish. When all active players in the room have submitted, a leaderboard is shown, sorted by **percentage descending, then correct words descending, then duration ascending**. A winner banner handles an exact tie.
- The host receives a **Rematch** button for another round on the same passage; every player receives a **Leave room** button.
- Firebase `onDisconnect` handling removes a player who closes the tab while in the lobby (and closes the unstarted room if the host's tab closes); during a round it marks that player offline instead of deleting a possible result.

### ✨ Added — Firebase setup files
- New **`firebase-config.js`**, kept separate from the game code, exports `window.FIREBASE_CONFIG`. It shipped with clearly marked placeholder values and was filled with the real project values on deployment (15 Dec 2026).
- The page checks for those placeholders. While multiplayer is unconfigured, it displays a friendly “multiplayer isn't switched on yet” message, disables Create/Join, and **solo play continues to work exactly as before**.
- New **`database.rules.json`** for the free Firebase Realtime Database (Spark plan) test deployment, covering rooms, user records, the friend-code index and presence.
- ⚠️ **Test-only security:** room data is open to anyone who knows the room code (read and write), so guest play needs no account. Profiles and stats are readable by anyone in this test build but **writable only by their owner**; the one deliberate exception is the friends list, where a signed-in player may write only the entry keyed by their own uid in someone else's list — that is what makes one-tap mutual friending work without letting anyone forge or edit another entry. Friend codes can be claimed by any signed-in player, and presence records are writable only by their owner. **Emails are never stored in the database.** This posture is acceptable only for this friendly test deployment; it is **not** production security and must be reviewed before any wider or public competitive use.

### ✨ Added — visitor analytics hook
- **GoatCounter hook added** at Paul's request for visitor analysis. GoatCounter was chosen as the free, privacy-friendly option — no cookies and no personal-data tracking.
- `firebase-config.js` also carries `window.GOATCOUNTER_CODE`. With no code set, the page loads **no analytics at all** and behaves exactly as before.
- ✅ Site created and code set: Paul added this game as a **second, separate site** in his existing GoatCounter account on 15 Dec 2026 — code **`revelation-reciting-game`**, dashboard https://revelation-reciting-game.goatcounter.com/ — and the code is in `firebase-config.js`, so counting starts when v1.1.0 goes live. The live 13 Pages GoatCounter code is deliberately **not** reused, so this game's statistics cannot pollute the 13 Pages dashboard.

### ✨ Added — email-link sign-in
- **Passwordless email-link sign-in** (Firebase Authentication), asked for by **Paul on 15 Dec 2026** and folded into v1.1.0 before the first multiplayer deployment, at his decision — the version stays **1.1.0**.
- A player enters their email and receives a sign-in link (`sendSignInLinkToEmail`, returning to the current page, `handleCodeInApp: true`). The email is remembered in the browser so the returning tap completes sign-in without re-typing; opening the link on a different device prompts for the email to confirm. Clear status messages cover sent / completed / failed.
- Signed-in players see their email, set up a **username and character avatar** (see the profiles section below — the username is their default multiplayer name), and can sign out.
- **Guests lose nothing:** solo play and guest multiplayer work exactly as before without an account. If Firebase Auth fails to load or the player is offline, the account panel simply shows "Accounts are unavailable right now" and the rest of the game is unaffected.

### ✨ Added — saved stats
- Signed-in players have their results saved at `/users/{uid}/stats` after **every graded recitation** — solo tests and multiplayer submissions share one recording path.
- Saved: games played, wins, best %, total % (for the average), total words correct/total, last played, and a history of the most recent **10 results** (score, correct/total, solo or multiplayer, passage, date).
- A multiplayer **win** is counted when the final standings put the player first — **a tie for first counts as a win**, matching the leaderboard's tie banner — and is added when the match finishes, separately from the per-game record written at submission time.
- A "📊 My stats" view in the account panel shows games, wins, best %, average % and the recent-results list. Stats writes never block or break results: a failed write is swallowed so the leaderboard still renders.

### ✨ Added — friends
- Every signed-in player gets a **six-character friend code** (same unambiguous character set as room codes), stored in their profile and indexed at `/friendCodes/{code}`; collisions are retried with a fresh code.
- **Add friend by code:** entering someone's code adds **each player to the other's friend list** in one action. Signed-in players also get an **➕ Add friend** button next to other players in the match lobby and on the results leaderboard (room records publish the player's friend code — never their email).
- The friends list shows each friend's display name, headline stats (best %, games played) and a 🟢/⚪ **online indicator** driven by `/presence/{uid}` (set on sign-in, updated automatically on disconnect).
- A **📋 Copy invite** button appears for signed-in players in a room and copies the room code plus the game link to the clipboard.

### ✨ Added — remove friends
- Every entry in the friends list now has a **🗑️ Remove** button (asked for by **Paul on 15 Dec 2026**). Tapping it asks for a quick in-page confirmation ("Remove X? Confirm / Cancel") — no browser pop-up.
- Removal is **mutual**: both players disappear from each other's friend lists in one update. The database rules already allowed exactly this write (each player may clear the entry keyed by their own uid in the other list), so **no rules change was needed**.
- If the two players meet in a room again afterwards, the ➕ Add friend button is available again as normal.

### ✨ Added — usernames, character avatars & profile setup
- Asked for by **Paul on 15 Dec 2026** and folded into v1.1.0 before deployment, like the sign-in work: players get a proper profile — an editable **username**, a **character avatar**, and a short **sign-up setup step**.
- **Username** (stored at `/users/{uid}/profile/username`): 2–20 characters; letters, numbers, spaces, underscore and hyphen only. It replaces the old display name everywhere — multiplayer name default, room player records, submissions, leaderboard, friends list and stats views. Profiles from the earlier build migrate automatically: an existing display name counts as the username until the player picks a new one. Usernames do not have to be unique — the friend code remains each player's unique ID.
- **Profanity filter:** a username is rejected with a friendly "That name isn't allowed — please choose another" (never naming the matched word) if it contains a blocked term. Before checking, the name is normalised — lowercased, spaces/punctuation stripped, repeated letters collapsed, common leetspeak mapped back (0→o, 1→i, 3→e, 4→a, 5→s, 7→t, @→a, $→s) — so plain, leetspeak, spaced-out and repeated-letter spellings are all caught. The same filter guards the multiplayer guest name field. The blocklist is a clearly-commented array in the code that Paul can extend. ⚠️ **Honest limitation:** the filter runs in the browser only, so it is a basic guard, not bulletproof; and substring matching has known false positives (e.g. "Dickson" contains a blocked term, while very short ambiguous words like "ass" in "Cassandra" and "hell" in "Michelle" were deliberately left off the list so those innocent names pass).
- **Character avatars** (stored at `/users/{uid}/profile/avatarId`): Paul replaced the earlier emoji picker with **five characters from Grok Imagine character sheets he supplied** — **Eagle, Pink Tiger, Blue Lion, Chick and Sheep** — cropped into `avatars/eagle.png`, `avatars/tiger.png`, `avatars/lion.png`, `avatars/chick.png` and `avatars/sheep.png` (256×256, listed in the Deployment section). The picker in the sign-up setup panel and the profile view shows the five character pictures with their names; the chosen character is shown next to the username everywhere a player appears: account panel, match lobby, leaderboard, winner banner, friends list and room submissions. There are **no emoji avatars**: a player who hasn't chosen one yet — and every guest — is shown the **default character, the Blue Lion** (a single constant in the code, so the default can be changed in one place).
- **Sign-up setup step:** the first time a signed-in player without a valid username opens their account, a clearly-marked **"✨ Finish setting up your profile"** panel asks for a username (with the rules and filter above) and an avatar, and saves both. Afterwards the normal profile view shows avatar, username and friend code, and both username and avatar can still be edited there. The setup panel is a prominent prompt, not a wall — solo play and guest multiplayer are never blocked by it.

### 🎨 Changed — Claude-style retheme
- At **Paul's request (15 Dec 2026)** — "style this page like Muse AI; I love how modern and clean it looks" — the whole page was re-styled (CSS only; no layout, element or behaviour changes):
  - Warm paper background (#FAF9F5), ink text (#1F1E1D) with warm grey secondary text (#6B6762) and hairline borders (#E6E1D8).
  - Panels are white cards with 16px rounded corners, a 1px warm border and a very soft shadow; buttons and inputs are rounded (10–12px) with a clay/coral accent (#D97757, hover #C5664A) for primary actions and a soft clay focus ring on inputs.
  - The main title is set in an elegant serif (Georgia), body text in a clean system sans; the verse text itself stays in a large, well-spaced serif so passages remain highly readable.
  - Grading colours are unchanged in meaning and still unmistakable on the new theme: missed words red, misspelt words orange with a dotted underline, wrong words red with a wavy underline; the leaderboard and stats use hairline row dividers instead of heavy gridlines; avatar pictures sit in soft circular frames.
  - Single light theme; the page remains fully usable at phone width.

### 📌 Decisions and version control
- 📌 **Standard rule adopted (Paul, 12 Dec 2026):** every change and commit gets version controlling in the same commit, with clear formatting and emojis to prioritise visibility (🚀 deployment · ✨ added · 🔧 changed · 🐛 fixed · ⚠️ known issues · 📌 decisions). That earlier “Unreleased” note has been folded into this v1.1.0 entry, as planned.
- Multiplayer is a new feature on the game's own version line, so **v1.0.0 → v1.1.0**.
- 📌 **Sign-in before deployment (Paul, 15 Dec 2026):** Paul chose to add email-link sign-in, saved stats and friends **before** the v1.1.0 upload rather than as a later v1.2.0, so all of it ships together in v1.1.0.
- 📌 **Profiles before deployment (Paul, 15 Dec 2026):** Paul then also asked for editable usernames with a profanity filter, an avatar as part of the sign-up process, and the option to delete friends — likewise folded into v1.1.0 before deployment.
- 📌 **Character avatars + retheme (Paul, 15 Dec 2026):** Paul replaced the emoji avatar picker with five character avatars from a picture he supplied ("5 avatars only" — no emoji avatars; players who haven't chosen show the default character, the Blue Lion), and asked for the page to be styled like Muse AI — modern and clean. Both changes folded into v1.1.0 before deployment.

### 🚀 Deployment — 15 Dec 2026 AEDT (test site) ✅ DEPLOYED & VERIFIED LIVE
- **Firebase:** project `revelation-reciting-game` (project number 637839792133), **Spark (free) plan**, Google Analytics off, no billing added. Realtime Database `revelation-reciting-game-default-rtdb` (us-central1). Web app "Revelation Reciting Game" registered; its values are in `firebase-config.js`.
- ✅ **Rules published:** the updated `database.rules.json` (rooms + users + friendCodes + presence) is live in the console (verified at deployment — the console already matched the file exactly). Email-link sign-in is enabled in Firebase Authentication and `testinzon.github.io` is on the authorised domains list.
- **GoatCounter:** second site `revelation-reciting-game` added to Paul's existing account and verified; its code is set in `firebase-config.js`, and the live page was confirmed loading `gc.zgo.at/count.js` for that code. The `13pages` site was not changed.
- **Uploaded to `TestInzon/revelation-reciting-game` (`main`) by browser upload** (the GitHub connector cannot write to TestInzon repos — see v1.0.0 notes), commit message **"v1.1.0 — Multiplayer, sign-in, saved stats & friends + GoatCounter"** — root files in commit `dad6b6b`, `avatars/.gitkeep` in `0fb4577`, the five avatar PNGs in `5b12073`. **Release v1.1.0** published from `5b12073`: https://github.com/TestInzon/revelation-reciting-game/releases/tag/v1.1.0
- **Files as deployed:**
  - `index.html` — 86,537 bytes — SHA-256 `b26bedd34dc2189f9f5668059efda12f16af3104b3c7b7bafd8ada453d1eb356`
  - `avatars/eagle.png` — 82,772 bytes — SHA-256 `04e4e22fd8aa02f9daf6a98de007d5b9c14cf4db618fe3bcbd349d3f1b89412b`
  - `avatars/tiger.png` — 89,061 bytes — SHA-256 `c61342cdfd5c01d798983f57822ad5fa65115a6f2ec68bd54f55999eb1bbb87b`
  - `avatars/lion.png` — 62,693 bytes — SHA-256 `db100d47c79a06a3d06047a662990f111c0c54bc84055b4c9cdaa2c70ee9ba51`
  - `avatars/chick.png` — 63,007 bytes — SHA-256 `6ae3cda5a253cd11ec226c4c0ba14184b9154dcd7e7f56fe456bc6b639d6f4ff`
  - `avatars/sheep.png` — 78,399 bytes — SHA-256 `073b918e46bb986f94e32839575974bc6e4a7727ece24f03f9bbe74d59650565`
  - `firebase-config.js` — 1,407 bytes — SHA-256 `0668168d39e179e0687376680b4e5db4e16c2275ec956dd481804bc5cbd1a55f`
  - `database.rules.json` — 360 bytes — SHA-256 `d14052f506a98bbe0372f9da38d49bb29a6b67eb0411cdd930f7a313232e74fc`
  - The three translation files are unchanged from v1.0.0 (checksums match the v1.0.0 entry below).
- **Live checks after deployment (✅ all passed, 15 Dec 2026 ~22:54–23:20 AEDT):** the test site serves v1.1.0 in the new theme with multiplayer switched on ("Multiplayer is ready"); avatar images load from `avatars/`; a real two-player match was played on the live site (room `5ET247`, Revelation 1:1–3 NIV 2011 — Tester A and Tester B both scored 100%, 80/80, leaderboard ordered by time, both shown with the default Blue Lion avatar); an email-link sign-in round trip completed (link emailed to paulinzon2@gmail.com, opened, "Signed in as paulinzon2@gmail.com"); the profile setup saved username "TesterA" with the Eagle avatar and issued friend code `DW37W9`; a solo test then recorded in My Stats (Games: 1, Wins: 1, Best: 100%, Average: 100%, Words correct: 80/80).

---

## 🚀 [1.0.0] — 2026-12-12 01:27–01:28 AEDT — First live test deployment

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
