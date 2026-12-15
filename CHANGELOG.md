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

## 🌊 [2.1.1] — 2026-12-16 AEDT — The dots ride the wave + scroll-twitch fix

**Status: 🏗️ BUILT LOCALLY — deployment pending** (16 Dec 2026, ~6:12 AM AEDT; stacks on v2.1.0). Paul, after seeing the v2.1.0/v2.7.6 background live on his Galaxy Z Fold8: "The dot matrix in the background looks great! However it's twitching whenever I scroll (using fold8). Maybe it's happening bc it's not holding its position and still moving together with the elements. Maybe do a parallax effect and keep it still? Also I see the dots stay put while their colours change, beautiful! Is it possible to make it into a wave effect where the particles are moving like a wave?" — with a particle-wave reference video (https://m.youtube.com/watch?v=ndG2GfXDQ-c). The reading page gets the identical upgrade as its v2.7.7 — same algorithm, same constants, both copies of `initProjectBackground()` kept in sync (draw math verified byte-identical between the two files).

- 🌊 **Real wave motion:** until now the dots sat on their grid points and only their size/opacity pulsed. Now each dot's position is displaced by the same travelling wave field: `phA = x·0.011 − t·0.00042`, `phB = y·0.013 + t·0.00031`, `phD = (x+y)·0.005 − t·0.00021`; vertical drift `dy = ampY·(0.55·sin phD + 0.45·sin phA)` with `ampY = 0.18 × grid spacing`, sideways sway `dx = ampX·sin(phB + 1.3)` with `ampX = 0.09 × spacing`. Radius (0.7–2.2 px) and alpha (0.04–0.13) still follow the combined phase `n = (sin phA + sin phB + sin phD + 3)/6`, and the vertical drift is in phase with the diagonal brightening — so a crest visibly lifts, swells and brightens as it travels diagonally across the field, like the reference. Amplitudes scale with the grid spacing, so the drift is a few pixels at any screen size: motion, not migration. Same pale Muse blue (`#0064D1` / `#4C9AFF`), same centre fade (×0.35), same ~30 fps, DPR ≤1.5, ~4,200-dot cap, pause on hidden tab.
- 🐛 **Scroll twitch killed (Fold8/mobile):** the twitch was the fixed canvas being resized mid-scroll — on mobile, the URL bar showing/hiding changes the viewport height, and the old handler rebuilt the whole grid on *every* resize (150 ms debounce), repainting the field at a new size as Paul scrolled. Stabilisers, in `app.css` + `app-common.js`: (1) the canvas layer is sized to the **large viewport** — `height: 100lvh` after the `100%` fallback — so URL-bar show/hide cannot change its box; (2) the resize handler (now 250 ms debounce) **ignores height-only changes of ≤120 px** and rebuilds only on a width change or a genuine height change >120 px (rotation, fold/unfold); (3) `transform: translateZ(0)` + `will-change: transform` keep the layer on its own compositor surface. No literal scroll parallax — Paul's "keep it still" is honoured: the layer is rock-steady under scroll and the only motion is the wave inside the pattern.
- ♿ **`prefers-reduced-motion`** still gets exactly one static frame — now drawn at the same settled phase (t=1400), so the still frame shows the wave's displaced, crested shape rather than a flat grid.
- ✅ **Verification (new jsdom harness `/tmp/rrg-test/bg-wave-test.js`, recording canvas stub): 43/43 checks passed across both repos** — on all four hub pages: multiple full frames of exactly the grid count (1,452 dots at 1024×768); >80% of dots measurably moved between frames; every dot's displacement within the amplitude bound (|dx| ≤ 0.09×spacing, |dy| ≤ 0.18×spacing) with real amplitude (max |dy| > 1 px); no page errors; reduced motion on home.html drew exactly one frame. The reading page passed the same checks plus the resize-guard suite (height-only −80 px ignored, −200 px rebuilt, width change rebuilt) against its own copy of the pattern.
- 📂 **Files:** `app-common.js` — 59,056 bytes — SHA-256 `e2786fc37bd83ecf…` (background function only); `app.css` — 33,681 bytes — SHA-256 `2a26eb127c243e1c…` (`#projBg` rule only). No HTML changes.

---

## 🚀 [2.1.0] — 2026-12-16 AEDT — The bible.com-style shell: minimal top bar, collapsible left sidebar, homepage game shelf, new logo

**Status: ✅ DEPLOYED & VERIFIED LIVE — 16 Dec 2026, ~5:35 AM AEDT.** Commit `ba5c435` on `main` (the v2.0.5–v2.0.7 patch stack went up just before it in commits `c3d1be5` (avatars) and `3dc6b3e` (assets) — GitHub's browser upload takes one folder per upload, hence the split); Release **v2.1.0** published as Latest: https://github.com/TestInzon/revelation-reciting-game/releases/tag/v2.1.0. Pages build Run #24 succeeded. Live checks: ✅ sign-in page logo band with Paul's new full logo + new favicon live; ✅ homepage shows the minimal top bar (no Read/Play pills), the collapsible left sidebar and the two game cards front and centre, profile below; ✅ Settings picker collapsed shows Automatic + the first 3 tracks with NO bleed over the Volume controls. Paul's design, from the voice calls of 16 Dec 2026: he likes how bible.com has "the account sign in on the top right and it abandons the top bar completely almost", "the hidden sidebar on the left… can be hidden and shown or like expanded and shown", "the logos on the top left", and game selection front and centre as cards — "a card with the icon of the game and the name of the game and a description of it", "kind of like a modern animated shelf". The platform is the **13 Pages Project** (capital P, Paul's ruling); the reading site stays **13 Pages**; the game keeps its current name until Paul chooses a new one.

- 🧭 **Minimal top bar (all four pages):** the Read/Play pill links are gone from the bar. Left: a menu button and the new logo mark + "13 Pages Project" wordmark (click = Home). Right: the identity chip (avatar + name → Settings) when a session or guest profile exists, otherwise a "Sign in" pill — and on the sign-in page itself, neither. The bar stays a fixed 54px, and the chip still paints at final size from the local cache (no-snapping rule).
- 📚 **Collapsible left sidebar:** Home, 📖 13 Pages (→ the test reading copy, per the v2.0.1 test ruling), 🎮 Revelation Reciting Game, ⚙️ Settings, with the current page highlighted. Three remembered states — **expanded** (236px), **icons-only** (70px, « button), **hidden** (✕ Hide sidebar) — stored in localStorage (`rrgSidebar`) and applied to `<html>` by a pre-paint bootstrap in every page's `<head>`, so the first frame is already final; the content column's margin glides (0.3s) when the state changes. Under 900px the sidebar becomes an overlay drawer with a backdrop, opened from the top bar's menu button (the remembered desktop state is untouched). During an active round the sidebar disappears with the rest of the chrome (`body.in-round`), as before. The mobile bottom tab bar (Home / Read / Play) is kept from v2.0.0.
- 🎮 **Homepage game shelf:** the games panel moves to the TOP of the homepage, above the profile. Two launcher cards — **13 Pages** (the new logo icon, "Open 13 Pages" pill) and **Revelation Reciting Game** (Blue Lion, "Play" pill) — each with a large visual, name, one-line description and call-to-action; reserved card size (min-height 236px), a gentle staggered rise on load (0.09s apart, fill-mode backwards so the hover lift still works), hover lift, and no animation under prefers-reduced-motion. Profile, personal trackers, stats and friends all stay below the shelf.
- 🖼️ **New logo (supplied by Paul, 16 Dec 2026):** the Alpha/Omega-over-an-open-book artwork in silver and Muse blue. **Alpha finding:** both supplied PNGs are genuinely transparent (RGBA, corners alpha 0) — the black in the previews is just the preview background — so the mark sits straight on the light theme with no black box and no colour-keying; the silver has dark edge-work and reads crisply at bar size (verified by rendering). `assets/logo-icon.png` (tight crop of the icon) is the top-bar/sidebar mark; `assets/logo-full.png` (the full "13 PAGES" lockup) replaces the hotlinked remote logo in the sign-in page's pale-blue band (legible there at band size, verified). Favicons generated from the icon master at 16/32/48/180 (apple-touch)/192/512 plus a multi-size `favicon.ico`, linked on all four pages. (The .webp twins Paul sent render glitched and were not used.)
- 🌊 **Shared animated background adopted:** the halftone dot-wave canvas from the reading page (13pages-test v2.7.6, `initProjectBackground`) is ported into `app-common.js` and started by `renderShell()` (once per page) behind every hub page, with the same manners: capped density, pauses when the tab is hidden, one still frame under prefers-reduced-motion, fixed + pointer-events:none so it can never shift or block content.
- 🐛 **Settings picker bleed fixed** (flagged in the v2.0.4 live check — collapsed music rows bleeding over the Volume/Music controls): as a flex item of `.track-list`, `.track-more`'s automatic minimum size could hold it open at content height despite `max-height: 0`. It now carries `min-height: 0`, and both pickers (Settings + game) toggle an `is-collapsed` class that visibility-hides the rows once the collapse glide ends (and shows them the instant expansion starts).
- ✅ **Verification:** new suite `tests-v210.js` — **15/15 passed**: asset sizes on disk; per-page favicons/canvas/sidebar/bootstrap audits; sidebar renders on all four pages with correct hrefs and active states; top bar carries logo + wordmark + chip with no pills; signed-out pages show Sign in (and the sign-in page shows neither); sidebar toggles persist across a simulated reload with the state applied pre-paint; the shelf is the homepage's first panel with correct card links/visuals/CTAs; both pickers start collapsed and toggle the class; the background draws, pauses on visibilitychange and resumes; `renderShell()` is repeatable. Legacy suites unchanged from their pre-rework baseline: `tests.js` 24/28 (the same four known-stale failures — three music expectations and the old-shell test this rework supersedes) and `tests-v204.js` 21/21.

---

## 🔧 [2.0.7] — 2026-12-16 AEDT — Character carousel fan tightened (outer two characters back on stage)

**Status: ✅ DEPLOYED & VERIFIED LIVE — 16 Dec 2026, ~5:35 AM AEDT** (deployed with the v2.0.5–v2.0.7 patch stack, commits `c3d1be5` (avatars) / `3dc6b3e` (assets), under the v2.1.0 release). Paul, live-reviewing Edit profile's character picker on the voice call of 16 Dec 2026: "It's good that I can see the foreground three characters but the other two characters are way far off to the side. Way far off to the left and way far off to the right. Can we fix that?" He was right — measured by projection, the two outer cards weren't just far off, they were **entirely outside the stage** (see below). The carousel is shared (`createCarousel` in `app-common.js`), so this one fix covers both the sign-up flow (index.html) and Edit profile (home.html).

- 🎠 **Root cause:** the fan used one linear formula per offset step — translateX(off × 58%), rotateY(off × −42°), translateZ(−|off| × 110px), scale(1 − |off| × 0.16). Because the translateZ sits *inside* the rotateY in the transform list, at |offset| 2 the −220px depth **orbited** the card a further ~219px sideways on top of its ±116% slide. Projected through the stage's 900px perspective, the ±2 cards landed at **[−150, −108] and [568, 610] on the 460px desktop stage** ([−189, −153] / [493, 529] on the 340px mobile stage) — completely clipped by the stage's `overflow: hidden`. (The ±1 cards, at 65% of the front card's width, sat hard against the stage edges — on mobile their outer edge was 6px from the edge.)
- 🔧 **The fix — per-offset fan table** in `createCarousel`'s render() (front card unchanged; opacity and z-index formulas unchanged; the .38s transitions, card sizes and stage untouched, so the no-snapping smoothness is exactly as it was):
  - **|offset| 1:** translateX ±48%, rotateY ∓40°, translateZ −78px, scale 0.85 — much as before (was ±58% / 42° / −110px / 0.84), tucked ~28px closer so the outer cards have room.
  - **|offset| 2:** translateX ±73%, rotateY ∓44°, translateZ −81px, scale 0.74 — tucked in behind the ±1 cards at a gentler angle instead of flying off stage. (The gentler-than-linear angle/depth is forced by the geometry: at the old per-step rates the orbit effect alone throws the card past the stage edge, and any total rotation past ~49° projects the card under 45% of the front card's width.)
- ✅ **Verification (real geometry, two independent methods that agree to the pixel):** the actual `createCarousel` code (old and new) was run in jsdom and the exact transform strings it writes were projected through an independent CSS-matrix engine with the stage's 900px perspective; cross-checked against a second analytic projection. For two different selected characters (Blue Lion, Eagle), at both stage widths:
  - **Desktop (460px stage, 128px cards):** ±1 cards [81, 167] / [293, 379] (67% of front), **±2 cards [51, 125] / [335, 409] — 58% of the front card's width**, every card inside the stage (extremes 51..409), and each ±2 card shows a **30px tappable sliver** beyond its ±1 neighbour.
  - **Mobile (340px stage, 112px cards):** ±1 cards [34, 109] / [231, 306] (67%), **±2 cards [8, 71] / [269, 333] — 57% of front**, all inside the stage (extremes 8..333), **27px tappable sliver** each side.
  - Clicking a ±2 card still rotates it to the front and updates the front name (checked in the harness). The bundled Chromium on this machine is policy-gated and would not start headless, so the browser-rect check was done by exact projection of the real transform strings instead — the same math the browser applies.

---

## 🔤 [2.0.6] — 2026-12-16 AEDT — Lexend font, project-wide

**Status: ✅ DEPLOYED & VERIFIED LIVE — 16 Dec 2026, ~5:35 AM AEDT** (deployed with the v2.0.5–v2.0.7 patch stack, commits `c3d1be5` (avatars) / `3dc6b3e` (assets), under the v2.1.0 release). Paul, on the voice call of 16 Dec 2026: "let's use this font project wide" — sending the Lexend specimen page (https://fonts.google.com/specimen/Lexend). Lexend is now the project's typeface across the whole 13 Pages Project (this hub and the 13 Pages test copy, which gets the same change as its v2.7.5).

- 🔤 **Lexend loaded from Google Fonts on all four pages** (`index.html`, `home.html`, `game.html`, `settings.html`): preconnect to `fonts.googleapis.com` / `fonts.gstatic.com`, then the Lexend stylesheet at weights 300–800 with `display=swap`.
- ✍️ **Primary stack updated in `app.css`:** `body` now reads `'Lexend', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` — the previous system stack stays as the fallback. Form controls (`button`, `input`, `select`, `textarea`) already use `font-family: inherit`, so they follow automatically; no other rule hard-codes a different sans (the friend-code / room-code displays keep their monospace, as before).
- 📐 **No sizes or weights remapped** — Lexend covers every weight the design uses, and the locked dimensions from the no-snapping work are untouched, so the font swap can't shift the layout Paul has been checking.

---

## 🎯 [2.0.5] — 2026-12-16 AEDT — Avatars centred everywhere

**Status: ✅ DEPLOYED & VERIFIED LIVE — 16 Dec 2026, ~5:35 AM AEDT** (deployed with the v2.0.5–v2.0.7 patch stack, commits `c3d1be5` (avatars) / `3dc6b3e` (assets), under the v2.1.0 release). Paul, live-reviewing on the voice call of 16 Dec 2026 (~04:50 AEDT): "the Chick is still quite off-center, at least when I see it in the sign up page. Let's center them all wherever they appear in the website." He was right — measured objectively (dark-feature centroid + eye-blob midpoint of the face region, the v2.0.2 method), the Chick's face sat **−5.2% of frame width** left of centre: the v2.0.2 crop had been centred on the head's outline (sheet x≈398), but the face itself — eyes and mouth, measured on the sheet at (373.6, 223.8) — sits left of the head's centre in that pose.

- 🐤 **Chick re-cropped from the original Grok sheet** (`002c9440…jpg`, same top-left front open-beak pose), this time centred on the **face**: crop box x 142..606 (side 464) with an 8 px white top pad, so the eyes land at the frame centre and at 49.8% of frame height. **Measured result: eye midpoint −5.18% → −0.16%; dark-feature centroid −5.11% → −0.11%; content width 86.3% → 89.8%** (Eagle reference: 89.5%). New SHA-256 `596a8abf…`.
- 🔍 **The others were measured and left alone** — all within ~2% of centre: Eagle eye midpoint −1.98% / centroid −1.25% (the reference framing), Pink Tiger −0.61% / −0.38%, Sheep +0.99% / face-box centroid +1.12% (its whole-face dark centroid reads +4.0% only because the blue horns' shadows sit above the face; eyes, nose and mouth all measure at x≈130.4, +0.9%).
- 🦁 **Blue Lion not touched** — it is being replaced from Paul's new design sheet by parallel work; it still gets the rendering standard below.
- 🖼️ **Rendering standardised in `app.css`:** every avatar context — the sign-up 3D carousel (`.car-card img`), the sign-in hero strip (`.ob-hero img`), and `.avatar-img` everywhere it appears (shell identity chip, homepage profile card, friends rows, lobby player list, leaderboard, chat, avatar pickers, done screen) — now explicitly uses **fixed dimensions + `object-fit: cover` + `object-position: center`** (the per-context rules only set size). The carousel's 3D transform applies to the whole card as one plane, so the image cannot shift within its frame. No context renders avatars as background images (checked).
- ✅ **Verification:** a rendered contact sheet (all five avatars in circles at 3× carousel size with centre crosshairs) shows every crosshair landing on the character's nose/beak — the Chick's crosshair now sits between its eyes at the top of the beak, where before it fell visibly right of the face.
- 🐯 **Addendum — Pink Tiger framing tightened (Paul, live review on the same call):** she was centred fine, but Paul could "see a little bit of the white under her sweater showing". It was the **sheet background**, not clothing: the old crop (sheet box x0=105, y0=15, side 480 on `847a0005…jpg`) ran 9 px past the bottom of the bust figure — the sweater's hem is the sheet's straight cut-off line at y=485–486 — so the frame's bottom row was **100% white**, a visible strip of background beneath the sweater. Re-cropped **tighter and raised, which moves her down a little in the frame** (Paul's words): box x0=111, y0=14, side 464, so the frame's bottom edge (sheet y=478) cuts **across the sweater itself**, 7–8 px above the hem line, and the sweater runs off the bottom edge like the Eagle's cardigan. **Measured result: eye midpoint −0.61% → −0.16%, dark-feature centroid −0.38% → +0.06% (face stays dead centre); bottom row 100% white → 22% white (Eagle: 24%); content now reaches the frame's bottom edge.** New SHA-256 `02f3b117…`. Verified on the refreshed contact sheet: the bottom of her circle is all sweater, like the others are all clothing.
- 🦅 **Addendum — Eagle re-centred (Paul, live review on the same call):** "the eagle is a touch to the left as well and can be more centered" — the v2.0.5 measurements above agreed (eye midpoint −1.98% / centroid −1.25%, the largest remaining offset in the set, previously left as the reference). Re-cropped from its original sheet (`37e2155c…jpg`, top-left open-beak bust): the crop window shifted ~6 sheet px left (x0 ≈60 → 54, side 409 and the vertical framing unchanged), centring on the average of the eye midpoint and the dark-feature centroid. **Measured result: eye midpoint −1.98% → −0.41%, dark-feature centroid −1.25% → +0.38% (both within ±0.5%); content width unchanged at 89.5%**, so it keeps its established framing as the set's reference standard. New SHA-256 `8d503164…`. Verified on the same refreshed contact sheet — its crosshair now lands between the eyes above the beak.

---

## 🎵 [2.0.4] — 2026-12-16 AEDT — Fluffing a Duck + expandable pickers, seamless loop crossfade, smooth loading (no snapping), unique usernames

**Status: ✅ DEPLOYED & VERIFIED LIVE — 16 Dec 2026, 4:51 AM AEDT.** Commits `6f3b9cf` (code + docs), `5193bcb` (Fluffing a Duck MP3), `3bb83a6` (duck thumbnail) on `main`; the `usernames` rules were published in the Firebase Console in the same run. Live checks: ✅ logo band on the sign-in page; ✅ Settings shows Automatic + all six tracks in order with thumbnails, picker collapsed to three with Show all/Show less; ✅ guest name "Second" passes all four checklist lines including "Not taken by another player". ⚠️ One cosmetic issue found in the live check, fix queued: the collapsed Settings picker lets the hidden rows bleed over the controls below it. (A second scare — the sign-in logo rendering oversized — was the checker's stale cache; the deployed CSS was re-fetched and verified correct.) Four of Paul's requests from the voice call of 16 Dec 2026: the sixth track he asked for by name, with pickers that show three tracks and expand; music that loops without a jarring restart ("put a fade in between and overlap them so the music continues"); a **standing rule for the whole 13 Pages project — no snapping, no layout shift, no sudden swaps** — applied to this site's pages; and unique usernames ("it goes without saying"). ⚠️ **After deployment, `database.rules.json` must be published via the Firebase Console** (new `usernames` rules) — the parent agent handles that step; until it is published, the username index writes are governed by the old rules.

- 🦆 **Sixth track — "Fluffing a Duck" by Kevin MacLeod** (CC BY 4.0; licence verified on its filmmusic.io song page, song/3766; downloaded from incompetech.com's direct MP3 URL): `music/fluffing-a-duck.mp3`, **1:07** (67.4 s — short, and Paul wants it anyway; the crossfade loop below keeps it seamless), 2,696,840 B, SHA-256 `cb23b183…`, 48 kHz MP3 (the one track not at 44.1 kHz — the exact verified file, kept as downloaded). Pixel-art duck thumbnail in the same style at `music/art/fluffing-a-duck.png`, wired through the `art` field, and the track joins the game.html footer attribution in the existing CC-BY format. **Display order:** Pixelland, Bit Quest, **Fluffing a Duck**, Bit Shift, Kawai Kitsune, Blip Stream — Pixelland stays the default.
- 🔽 **Expandable pickers (Settings + game lobby):** only the first **3** tracks show, with a **"Show all music ▾"** button that expands to all 6 ("Show less ▴" collapses). The expansion animates smoothly (max-height transition — no layout jump, per the no-snapping rule). In Settings the **Automatic row stays pinned** above the collapsible list. If the player's saved/effective pick is beyond the first 3, the picker **starts expanded** so their pick is visible.
- 🔁 **Seamless loop crossfade (game page):** the single audio element is replaced by a **dual-element alternating loop** — as a track nears its end, the same track restarts on the other element and the two **crossfade over ~2.5 s**, so the music continues with no hard restart (an "ended" backstop covers throttled background tabs). **Track switches crossfade too** (~1 s). Every element's volume is `level × share`, where level is the player's volume × ducking (0 when muted) — so the **volume slider, mute and the reciting duck apply to the combined output**, mid-crossfade included. Picker previews are unchanged (short preview, no loop machinery).
- 🖼️ **Logo band on the sign-in page (Paul said yes on the same call):** the 13 Pages logo (transparent PNG from the live site) now sits centred on a pale-blue band at the top of index.html, matching the reading page's tinted banner (v2.7.2 over there). The band has a fixed height and the image fades in gently, so nothing shifts while it loads (no-snapping rule).
- ✨ **Smooth loading — no snapping (Paul's new standing rule, applied to index / home / game):**
  - **Routing decided before first paint:** an inline `<head>` bootstrap on index.html reads the locally cached profile and forwards an already-signed-in (or complete guest) player straight to home.html before anything renders — email sign-in links are never redirected, and a bounce flag from home.html breaks any loop. home.html's bootstrap exposes the cache to its first paint.
  - **Profile mirroring:** the signed-in profile, stats and friends are mirrored into localStorage on every account state change (cleared on sign-out). home.html paints profile, personal trackers and friends **from the cache in their final layout**, then refreshes from Firebase silently — values update in place; nothing changes size or position. The shell chip also renders from the cache, in a fixed-size slot.
  - **Fixed shell dimensions:** the top bar keeps its fixed height, the identity chip gets a fixed minimum size, and avatar images carry explicit dimensions/aspect-ratio everywhere.
  - **Skeletons + fades:** on a genuinely cold cache the friends list shows skeleton rows of exactly the final row height (56 px) that the real rows replace; the full-page "Loading your homepage…" swap is gone for returning users, and a cold first visit **fades** in instead of snapping.
- 👤 **Unique usernames:** a database index at `usernames/<key>` (key = name trimmed, spaces collapsed, lowercased; value = owner's uid). Signed-in profile saves (creation **and** Edit-profile renames) **claim the key with a transaction** — it lands only if the slot is empty or already theirs; a name held by another account blocks the save with **"That username is taken — please choose another."** A successful rename **releases** the old key; existing profiles **backfill** their claim on load; deleting an account frees its name. A **live availability check** (debounced ~400 ms) runs while typing in the onboarding name step (a fourth checklist line, "Not taken by another player") and the Edit profile editor ("✓ available / ✗ taken" note) — advisory only, silent when offline; the save-time claim enforces. **Guests** are checked against the index too and refused an account-owned name, but never claim or release keys. `database.rules.json` gains a `usernames` rule — readable by anyone (the live check needs it), writable only by a signed-in user setting **their own** uid into a slot that is empty or already theirs, or clearing their own slot; every existing rule is unchanged. ⚠️ The rules file must be **published via the Firebase Console** after deployment for the index writes to be allowed.
- ✅ **Local checks:** `node --check` passes on `app-common.js` and the extracted inline scripts of all four pages. A new jsdom harness suite (21/21) covers: the profanity regression (the 19 v2.0.3 cases + Dickson), the catalogue (6 tracks in order, unique ids, default valid, every MP3 + thumbnail on disk, stale-pref fallback), picker collapse logic and DOM (first-3, expander state, tail-pick starts expanded, Automatic pinned), the crossfade engine (source assertions — dual elements, 2.5 s window, level × share mix — plus a driven loop crossfade: shares sum to ~1 mid-fade, ducking to 20% and back on the combined output, switch crossfade), smooth loading (both bootstraps run verbatim against fake storage: cached account/guest forward, email link never forwarded, bounce flag, cold stays; cache-first paint then silent refresh; skeleton rows; cache written on sign-in and cleared on sign-out), and uniqueness **through the real claim/save code paths** against the in-memory Firebase stub (backfill, rival blocked with the exact error, rename releases, own-name re-save, case-insensitivity, guest rules, checker states). The pre-existing v2.0.0 suite still passes 24/28 — the 4 failures are its own stale expectations (pre-v2.0.3 track names/default, pre-v2.0.1 Read URL), not regressions.

---

## 🎵 [2.0.3] — 2026-12-16 AEDT — Music goes whimsical: all 8-bit chiptune, picker thumbnails, profanity-filter false positives fixed

**Status: ✅ DEPLOYED & VERIFIED LIVE — 16 Dec 2026, 4:36 AM AEDT.** Commits `5d42b66` (code + docs), `cad0900` (music), `d2a74b5` (thumbnails) on `main`. Live checks: ✅ Settings music list shows Automatic + exactly the five new tracks with thumbnails, no broken images; ✅ Pixelland preview plays/stops; ✅ "Second" accepted to the character step, "cooon" rejected. Paul's requests on the voice call of 16 Dec 2026: the v2.0.0 music set sounded "very serious", so the whole catalogue is replaced with whimsical, cute **8-bit / chiptune** tracks; each track gets a pixel-art thumbnail in the pickers; and the profanity filter's false positives are fixed (Paul approved the fix on the same call, after asking what the censoring issue was).

- ✨ **New catalogue — five Kevin MacLeod chiptunes, all CC BY 4.0** (incompetech; licences verified on each track's filmmusic.io page; files downloaded from incompetech.com and verified as 44.1 kHz MP3). **Pixelland** is the new default track. "Carefree" — the lightest of the old set — was **not** kept: it is a sunny ukulele piece, not 8-bit, and Paul's direction was a genuinely retro-game set.

  | Track | File | Duration | Size | SHA-256 |
  |---|---|---|---|---|
  | Pixelland | `music/pixelland.mp3` | 3:54 | 7,483,713 B | `889fd6f0…` |
  | Bit Quest | `music/bit-quest.mp3` | 3:12 | 6,147,935 B | `6467ae09…` |
  | Bit Shift | `music/bit-shift.mp3` | 3:12 | 6,147,900 B | `0d761754…` |
  | Kawai Kitsune | `music/kawai-kitsune.mp3` | 4:02 | 7,750,375 B | `999ef564…` |
  | Blip Stream | `music/blip-stream.mp3` | 4:45 | 9,117,935 B | `55f17631…` |

- 🎨 **Picker thumbnails:** every track has a 128×128 pixel-art thumbnail in `music/art/` (drawn programmatically with PIL in one consistent style — a pixel landscape for Pixelland, a sword for Bit Quest, up/down arrows for Bit Shift, a fox face for Kawai Kitsune, music notes over waves for Blip Stream), referenced by a new `art` field in the track definitions. Both pickers — Settings and the game lobby — render it as a small rounded tile beside the track name and preview button; if an image fails to load it removes itself, leaving the plain tile. The Settings "Automatic" row names the new default ("Pixelland when solo") and gets a 🎲 tile.
- 🔧 **Graceful fallback for removed track ids:** a saved music preference naming an old track now counts as "Automatic" (`musicPrefTrack` validates against the catalogue), and a room created against the old catalogue falls back to the default track instead of going silent (`musicEffectiveTrack` validates the room pick the same way).
- 🛡️ **Profanity-filter false positives fixed:** the collapsed-letter check in `containsProfanity` is now guarded — a collapsed match only counts when the span of the original name it covers actually contains a repeated letter, i.e. the writer really stretched the word. Innocent names that merely collapse onto a blocked term now pass — **Second, Conrad, Deacon, Niger, Nigeria, Bobs** — while stretched spellings (**cooon, niggga, fuuuck**) and leet/spaced forms (**sh1t, b1tch, "f u c k"**) still flag. The plain check is unchanged, so the documented Dickson trade-off stands. All 19 required test cases pass (plus the Dickson check).
- 📌 **Attribution (game.html footer):** `🎵 Music: "Pixelland", "Bit Quest", "Bit Shift", "Kawai Kitsune" and "Blip Stream" by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0 — creativecommons.org/licenses/by/4.0` (the FASSounds/Pixabay credit is gone with Lofi Study).
- 📌 **Old MP3s kept on disk but no longer referenced** (Paul may want one back): `music/meditation-impromptu-01.mp3`, `music/inspired.mp3`, `music/carefree.mp3`, `music/lofi-study.mp3`, `music/gymnopedie-no-1.mp3`.
- ✅ **Local checks:** `node --check` passes on `app-common.js` and the extracted inline scripts of all four pages; a node harness verified the catalogue (5 unique ids, default valid, every MP3 and thumbnail present, all five old ids gone) and the stale-preference/room fallbacks, and ran the profanity cases above — all pass.

---

## 🔧 [2.0.2] — 2026-12-16 AEDT — Lion & Chick avatars re-centred; "counters" renamed to "personal trackers"

**Status: ✅ DEPLOYED & VERIFIED LIVE — 16 Dec 2026, 4:20 AM AEDT.** Commits `cd82b66` (root files) + `57ccfb0` (avatars) on `main`. Two of Paul's review fixes from the voice call of 16 Dec 2026:
- 🦁🐤 **Avatars re-centred** (~04:07 AEDT): the Blue Lion's face sat low in its frame with the chin clipped, and the Chick's face filled the frame off-centre. Both were re-cropped from Paul's original Grok character sheets with the **face centred in the frame**, matching the Eagle/Tiger/Sheep framing (lion: face centred, mane flowing to the edges, shoulders visible; chick: same front open-beak pose, face centred, a faint neighbouring figure at the sheet's corner cleaned out). New SHA-256: lion `1942d3d4…`, chick `64c0f6eb…`. Eagle, Pink Tiger and Sheep are untouched.
- ✏️ **Wording** (~04:11 AEDT): "counters" renamed to **"personal trackers"** in all player-facing text — the sign-in page's feature list and guest note, the completion message, Settings' "Show my personal trackers on my profile" toggle and its confirmation messages, the delete-account warning, the homepage guest note, and the game page's "Playing as" line. Internal field names (`showCounters`) are unchanged, so existing profiles are unaffected.

---

## 🔧 [2.0.1] — 2026-12-16 AEDT — Test hub's Read links point at the 13 Pages TEST copy

**Status: ✅ DEPLOYED & VERIFIED LIVE — 16 Dec 2026, 4:09 AM AEDT.** Commit `0220613` on `main`. Paul's decision on the voice call of 16 Dec 2026 (~04:06 AEDT): while the project is in test, every link to the 13 Pages reading goes to the **test copy** (https://testinzon.github.io/13pages-test/); when the project goes live, those links switch to the live 13 Pages site instead. Changed (3 links): the project bar's 📖 Read link and the bottom tab bar's Read link in `app-common.js`, and the homepage's 13 Pages tile in `home.html`. Live check: after Pages rebuilt (~1 minute), the homepage tile and the tab-bar Read link both pointed at the test copy, and clicking through loaded it ("13 Pages — TEST (Red Letter)"). No other behaviour changes; `node --check` passes.

---

## 🚀 [2.0.0] — 2026-12-16 AEDT — The 13 Pages project: sign-in-first multi-page site, homepage hub, lobby chat, background music, counters

**Status: ✅ DEPLOYED & VERIFIED LIVE — 16 Dec 2026, 3:59 AM AEDT.** Commits `195f93a` (root files) and `0ff9d32` (music/) on `main`; Release **v2.0.0** published as Latest. Built from Paul's sign-off on the voice call of 16 Dec 2026 (~03:23 AEDT, "Yes, let's go ahead with this plan so far"), including all addenda Paul gave in the same call (3D carousel, Settings, verses-memorised counter, words-revealed counter + privacy toggle, "the 13 Pages project" framing, and the navigation research). **Live checks (16 Dec 2026 ~3:59 AM AEDT):** ✅ sign-in page serving with the project bar and bottom tab bar; ✅ full guest flow (name → carousel → home) landing on home.html with profile card, session verses counter and tiles; ✅ game lobby created (room P9B2E8) with a chat message sent and displayed; ✅ music picker lists all five tracks with previews — preview start/stop states and a "♪ PLAYING" state verified from the UI (the checking browser could not capture audio, so playback is UI-verified, not heard); ✅ settings page (music controls, ducking on, counters toggle on, guest account note correct); ✅ the 13 Pages test copy's project-bar Home/Reciting Game links now load the hub pages (no more 404s); ✅ mobile — the checking viewport was phone-width (540px) and the 3-item bottom tab bar showed on hub pages. Note: for guests the homepage counters line shows the session verses-memorised count only (words revealed is an account stat; signed-in profiles show both). **`database.rules.json` did NOT change** — see 📌 below. `firebase-config.js` and the three translation files are unchanged from v1.2.0.

### 🚀 Major — the single page becomes a small multi-page website
- The v1.2.0 single `index.html` is now four pages sharing one stylesheet and one account core:
  - **`index.html` — sign-in / entry page.** The Arc-style flow as a full page (not an overlay): welcome/choice → email link with the animated check-email state → profile creation for new accounts. Signed-in players with a complete profile go straight to `home.html`; returning signed-in players are never asked for email again (Firebase persistence). An email link that lands on any other page is handed to this page to complete.
  - **`home.html` — the homepage hub** (see ✨ below).
  - **`game.html` — the game itself**: the v1.2.0 game page evolved (solo, rooms to 10, grading, leaderboard, stats, add-from-match all unchanged in behaviour), minus the account panel and onboarding overlay, plus lobby chat, background music and the round chrome.
  - **`settings.html` — Settings** (see ✨ below).
- **Shared code extracted**: `app.css` (the v1.2.0 Muse theme, extended) and `app-common.js` (the RRG account core: auth/profile/friends/stats/counters, profanity filter, avatars, the 3D carousel, music preferences, the shared shell) are used by all four pages, so the theme and behaviour are identical everywhere. Fully responsive/mobile-friendly on every page.

### ✨ Added
- **🏠 Homepage hub** — the landing page after sign-in/guest, every visit: a clean profile card (character with presence dot, username, description, counters line, friend code with Copy) with an **Edit profile** button opening an editor (username, character carousel, description, live friend-view preview) instead of always-open fields; a compact My Stats summary + history; the friends section (below); and the project's parts as big tiles — **13 Pages — Read first** (the main part, → https://13pages.github.io/, same tab), then the Reciting Game tile (→ game.html). Guests get a session-only verses counter and friendly "sign in to keep friends/stats" notes instead of dead ends.
- **👥 Friends, built to the research patterns** (research-v2.md §1): uniform rows (avatar with presence dot, name, description as one muted line), **Online group first, then Offline**, alphabetical within groups; add-by-code with a Copy button for your own code; add-from-match (unchanged, in the game); per-row ⋯ menu → Remove friend with **ONE confirmation that states removal is mutual** ("You'll both disappear from each other's lists"); teaching empty state showing your own code. Friends require sign-in.
- **💬 Lobby chat** — one continuous chat surface in the game lobby (skribbl.io pattern): messages show character + name; join/leave events are announced in the chat; the profanity filter guards sending; **the input pauses during an active reciting round** with a short note and re-opens in the lobby/results. Chat lives under the room (`rooms/<code>/chat`). **Lobby chat only — no private DMs** (Paul's decision).
- **🎵 Background music — game page only** (never on sign-in/home/settings pages): five licence-clean tracks in `music/` (below). Kahoot pattern: the **host picks the room's track in the lobby**, the pick is stored in room state so everyone hears the same default, and every track has a ▶ preview button (a preview never changes any selection). Per-player volume + mute, remembered in localStorage; playback starts only after a first tap (autoplay rules); music **ducks to ~20% while any player is reciting** and returns afterwards. The CC-BY attribution line is in the game page footer.
- **🎠 3D carousel character picker** (Paul addendum, same call — he emphasised this screen twice): "Choose your character" is a 3D-effect carousel — the chosen character front and centre, larger; the others fan out smaller and angled (CSS 3D transforms, ~380 ms transitions). Tapping a side card brings it to the front; swipe on mobile and ‹ › arrow buttons work too. The front character is the selected one and the live preview card (shown exactly as friends will see it) updates with it. Used in profile creation AND Edit profile, replacing the flat tile grid.
- **⚙️ Settings page** (Paul addendum, same call), reachable from the homepage, the top-bar identity chip, and the game: **Music** — track picker with previews, volume slider, music on/off toggle, ducking on/off toggle, all per-player in localStorage; **Privacy** — the counters toggle (below); **Account** — sign out, add/switch account (email-link for another email), and **Delete account** in a danger zone gated on typing DELETE (deletes the Firebase user plus profile/stats/friend code and removes the player from friends' lists, then returns to the entry page; if Firebase demands a fresh sign-in, a friendly message says so). Guests see music + privacy only, with a note that account controls need sign-in.
- **📖 Verses memorised counter** (Paul addendum, same call): per signed-in player, the set of individual verses completed at **≥90% accuracy** (solo or multiplayer), stored in their stats as `versesMemorised` keys like `"1:3"` (chapter:verse), so re-reciting a verse never double-counts. Shown prominently on the homepage profile card and in the friend-facing profile preview. Guests: session-only count (sessionStorage), labelled "this session only".
- **🔎 Words revealed counter + privacy toggle** (Paul addendum, same call): the homepage also displays `wordsRevealed` from the same stats node — the total words a player has revealed on the 13 Pages site in blackout mode, written there by the parallel 13 Pages build; this side only reads it (absent = 0). Both counters display together: "📖 X verses memorised · 🔎 Y words revealed". Settings toggle **"Show my counters on my profile"** (default ON, stored as `showCounters` on the profile; guests: local only): OFF hides the counters from the profile as friends see it — the owner always sees their own numbers.
- **📝 Description field**: a ≤100-character line under the username (live counter, profanity-filtered, saved through the profile save path as `description`), shown on the home profile card, friends rows, the lobby player list and the leaderboard. "Status" stays reserved for the online/offline presence dot.
- **🧭 Shared shell + round chrome** (navigation research, research-nav.md): one slim Muse-themed top bar (~54px) on every page — project mark at left (click = Home), 📖 Read and 🎮 Reciting Game links with the current part as an active Muse-blue pill, and the player's avatar + name chip at far right (opens Settings) — plus a 3-item bottom tab bar (Home / Read / Play) on hub-level pages at mobile widths. No hamburger, no sidebar. During an active reciting round the bars hide (Duolingo lesson mode): just a round bar with the passage label and a ✕ that exits back to the lobby (multiplayer) or study panel (solo), with a "↩ Back to the round" button in the lobby.

### 🔧 Changed / removed
- **The "← Back to 13 Pages" link is removed from the game page** (Paul's revision #1). The game now has a small "← Home" link plus the shared top bar; Home links always point at the hub's real URL, never `history.back()`.
- The game's account panel and onboarding overlay are gone — accounts live on the sign-in page, profile/friends on the homepage, account controls in Settings. The game keeps a slim "Playing as …" identity line and bounces a visitor with no identity to the sign-in page (only when accounts are available; with placeholder config it degrades exactly as v1.2.0 did).
- A multiplayer win is now recorded when the final standings are known (a tie for first counts, as the leaderboard banner already recognised); per-game stats are still written at submission time.
- Guest progress: guests now pick a display name AND character (and may add a description) before playing, stored on-device only.

### 📌 Decisions (Paul, voice call 16 Dec 2026, incl. addenda)
- Sign-in-first hub: the site opens on the sign-in page; the homepage hub is the landing page after sign-in/guest, every visit. Profile view is clean (avatar, name, description) with an Edit profile button, not always-open fields.
- The editable text is called a **"Description"**; "status" is reserved for online/offline presence.
- **Lobby chat only — no private DMs.** Music in the Revelation game only, never on the homepage or 13 Pages. The 13 Pages website itself is **not changed** by this build — it is linked from the homepage.
- Same-call addenda: the 3D carousel character picker; the Settings view (music/account/privacy); the verses-memorised counter (≥90%, no double-counting); the words-revealed counter with the "Show my counters" privacy toggle; and the framing of the whole integrated system as **"the 13 Pages project"** — homepage = its hub, 13 Pages = the main part, the game = one part.
- **Navigation pattern (research-nav.md): hub-and-spoke with a thin shared shell.** Recorded pitfall, designed for honestly: on the TEST setup both parts share one origin, so sign-in carries; against the LIVE 13 Pages site (a different origin) continuity is visual only — so the homepage's Read link/card opens 13 Pages in the **same tab**, and no signed-in state is faked across origins.
- **Music coherence rule**: the host's room pick is the room default, but a player's own settings always govern their own ears — a personal track choice overrides the room pick, music off means silence, ducking can be switched off. Solo play uses the player's own track, or Meditation Impromptu 01 by default.
- **Guests' verses counter is session-only** (not saved), labelled as such wherever shown.
- **`database.rules.json` did NOT change.** The published rules already allow everything v2.0.0 writes: rooms are open read/write at the room level (so lobby chat and the room music pick need no addition), and the profile node has no field validation (so `description` and `showCounters` need no addition). No rules publish is needed for deployment.
- ⚠️ **Lofi track duration**: research-v2.md lists "Lofi Study" at 2:27, but the file at the research-verified Pixabay CDN URL is **1:51** (110.6 s). It is the exact verified file, not a substitution — flagged here and in the build report.

### 🎵 Music files (all verified: valid MP3, 44.1 kHz)
| File | Track | Licence | Duration | Bytes | SHA-256 |
|---|---|---|---|---|---|
| `music/meditation-impromptu-01.mp3` | "Meditation Impromptu 01" — Kevin MacLeod | CC BY 4.0 | 3:33 (212.8s) | 7,042,622 | `91545cd6ae31c5515b68e28b6239671b0bd1607fd36834f0620798b948b878dc` |
| `music/inspired.mp3` | "Inspired" — Kevin MacLeod | CC BY 4.0 | 4:46 (286.1s) | 9,156,393 | `40b1af74145cedac77814d060155ad4658e04efa14d1b649decedc98fbb25f69` |
| `music/carefree.mp3` | "Carefree" — Kevin MacLeod | CC BY 4.0 | 3:25 (205.1s) | 6,566,713 | `8433b770a630d9b1594fd484442c677907ece899a4d149954cd2e74fd733e311` |
| `music/lofi-study.mp3` | "Lofi Study – Calm Peaceful Chill Hop" — FASSounds | Pixabay Content License (no attribution required; credited in the footer anyway) | 1:51 (110.6s) ⚠️ research said 2:27 | 3,539,278 | `b5962205e594d5c65e41a8a66d1c74794b76dac1c9b606ee2ec5ca61d8202d79` |
| `music/gymnopedie-no-1.mp3` | "Gymnopedie No 1" — Erik Satie, perf. Kevin MacLeod | CC BY 4.0 | 3:07 (187.1s) | 7,487,656 | `205774774f70c12f431059408a63e0590d05a49aa39fd91661041f75b3b2555d` |

Footer attribution (game page): "Meditation Impromptu 01", "Inspired", "Carefree" and "Gymnopedie No 1" by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0 — https://creativecommons.org/licenses/by/4.0/

### 🧪 Tests (local, jsdom harness with stubbed Firebase Auth + in-memory RTDB)
28/28 passed: DOM-ID audits per page; description validation (101 chars blocked, profanity blocked, 100 ok); routing (signed-out → sign-in page; signed-in complete → home; signed-in incomplete → profile flow; home bounces identity-less visitors); guest profile creation incl. carousel rotation state (front/centre card, side-card tap, arrows) and live preview; email-link round trip issuing a friend code; home rendering (profile, counters, stats, Online/Offline friend groups with descriptions); friend profile card with counters; edit-profile save; remove-friend mutual confirmation cleaning both lists; counters (95% adds verses once, re-completion doesn't double-count, 80% doesn't count, wordsRevealed renders, toggle OFF hides counters in the friend-facing render, toggle persists across reload); settings persistence (volume, music off, ducking off, track choice), guest settings view, delete-account gating (button disabled until DELETE is typed) and full cleanup, requires-recent-login reporting; game regressions (solo 100% with guest session verses; two-window multiplayer create/join, add-from-match, leaderboard descriptions); lobby chat send/receive + profanity block + disabled during a round + join/leave announcements; music (host pick writes room state, other players hear it, preview changes nothing, ducking to ~20% during a round and restoring after, mute/volume persisting across pages); shared shell (top bar + active state + identity chip on all four pages, Read opens in the same tab, bottom tab bar present, bars hidden during an active round); placeholder-config degradation on all pages. `node --check` passes on every JS file and every extracted inline script. Three bugs found by the harness were fixed in this build: a syntax error in the sign-in page's step switcher, the game wiring listening for `data-add-friend` where the shared button emits `data-addfriend`, and a missing room-invite helper (`mpCopyInvite`) lost when the account code moved into `app-common.js`.

### 📦 Files in this release (deployment set)
| File | Bytes | SHA-256 |
|---|---|---|
| `index.html` | 15,630 | `d70c6a32084661fe9c4667b85d6db27f778f9f8fb8284c1be8bd1795696cafe5` |
| `home.html` | 18,421 | `3c1c16bb830b63c816628f3c53def1d9d1f4dafe46e6d7940c7e183bc7fe9e4c` |
| `settings.html` | 11,332 | `765d11a57041f852da0ec6bc713b2532a808761ca929923d518d2f6f772300dd` |
| `game.html` | 63,623 | `49307c796cae3e0e3852a95b68a5d0ab1bdaabe15a5d2f77cd8ad950af135529` |
| `app.css` | 23,690 | `3ee6cec323d7031e904b967970ae1e7aebb32b71a37e1bfbe050b623fc704106` |
| `app-common.js` | 36,817 | `d5a730c41fa7113c2c6faf8f05481c912e148f7602d4eccc5d9037bbf7cfbb51` |
| `firebase-config.js` | 1,407 | `0668168d39e179e0687376680b4e5db4e16c2275ec956dd481804bc5cbd1a55f` (unchanged from v1.2.0) |
| `database.rules.json` | 360 | `d14052f506a98bbe0372f9da38d49bb29a6b67eb0411cdd930f7a313232e74fc` (unchanged from v1.2.0) |
| `translations-niv2011.js` | 64,384 | `f2b7a2dbe28db3c507cdffab86b0bb5bd674d9efe1d429a782df253ff172ecc5` (unchanged) |
| `translations-niv1984.js` | 63,621 | `08352a67085acd9ba1944aa715686336a920aef5cfb32f98a411a1d1c2ea7d47` (unchanged) |
| `translations-korean.js` | 68,254 | `cbc946c6e7d2bbbe82c494cac296015817a9a0ad38c0e9965b1ec434caafff35` (unchanged) |
| `avatars/eagle.png` | 82,772 | `04e4e22fd8aa02f9daf6a98de007d5b9c14cf4db618fe3bcbd349d3f1b89412b` (unchanged) |
| `avatars/tiger.png` | 89,061 | `c61342cdfd5c01d798983f57822ad5fa65115a6f2ec68bd54f55999eb1bbb87b` (unchanged) |
| `avatars/lion.png` | 62,693 | `db100d47c79a06a3d06047a662990f111c0c54bc84055b4c9cdaa2c70ee9ba51` (unchanged) |
| `avatars/chick.png` | 63,007 | `6ae3cda5a253cd11ec226c4c0ba14184b9154dcd7e7f56fe456bc6b639d6f4ff` (unchanged) |
| `avatars/sheep.png` | 78,399 | `073b918e46bb986f94e32839575974bc6e4a7727ece24f03f9bbe74d59650565` (unchanged) |
| `music/*.mp3` (5 files) | 33,792,662 total | see the music table above |

Research kept with the project (not deployed): `research-v2.md` (14,186 bytes), `research-nav.md` (11,816 bytes).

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
