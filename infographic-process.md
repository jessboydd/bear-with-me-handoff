# How the infographic was made

**File:** [`infographic.svg`](infographic.svg). The SVG is the editable source: open it in a text editor, Figma, Illustrator or Inkscape. [`infographic.png`](infographic.png) is a 3200 × 2400 export.
**Made:** Nov 29, 2026, in a Claude Code session with access to both project repos.
**Tool:** Claude wrote the SVG by hand from the repos' files. There's no image generator involved, so every label is text you can edit and check.

## What was asked

Jess's instructions to Claude, in order:

1. Use "the Ready Kit as a whole, but with more of a major focus on the app."
2. The next person is "a teammate."
3. "Keep going with the infographic and HTML overview."

Claude's working brief, built from those instructions and the assignment:

> Make a one-page system map of Bear With Me for a teammate taking over. Show the physical kit briefly and the Ask the Bear app in detail: what a driver does, what happens on the phone, what the server does, and where the AI comes in. Show the five urgency labels. Separate what was verified from what wasn't. Use the brand's colors and fonts from `03-design/branding/design-system/tokens.json`. Every label must come from a file in the repos. Don't show features that don't exist.

### Reusable prompt for the next version

> Using the current files in `jessboydd/bear-with-me` (README, app/, api/) and `jessboydd/Founder-Documentary-Project-V2` (build record, design tokens), update `infographic.svg`, a one-page system map for a teammate. Keep the layout: 1 physical kit, 2 the app's flow (driver → phone → server → Claude, with file names), 3 the five urgency labels, 4 verified vs. not verified. Ground every label in a file and list each label with its source. Flag anything you can't confirm instead of guessing. Use the colors and fonts in tokens.json, and export a 2× PNG.

## Corrections after the first draft

The first render was checked by eye before export. Three problems were fixed:

| Problem | Fix |
|---|---|
| The lavender Kit Bear disappeared into the lavender header | Swapped for the dark "guide bear" the app uses on its home screen (`GUIDE_BEAR` in `app/app.js`) |
| The "scan" label next to the QR arrow was cut off at the edge | Moved it to the left of the arrow |
| "My car's numbers (p. 2). No-signal backup." ran to the edge of its box | Shortened to "Works offline." The booklet is the no-signal backup |

## Fact-check: every label and its source

**Jess: please check the rows marked ⚠ yourself.** They come from records that may be out of date, or they can't be confirmed from the repos.

| Label on the infographic | Source | Check |
|---|---|---|
| Organizer holds car papers, a tire gauge, a flashlight and the booklet | Kit `README.md` → Semester MVP | ✓ |
| "Layouts designed (zip-around clamshell)" | Kit `05-documentary/build-record.md`, Oct 13 | ⚠ Is the organizer built now? If so, update this |
| Booklet: 20 pages, 4 × 5 in | Kit commits `097cce5` (20 pages) and `ef27aba` (4 × 5 proof) | ✓ |
| 15 dashboard lights + triangle ! (pp. 4–11); My car's numbers (p. 2) | App `README.md`; `app/lights.js` header | ✓ |
| "Print proof v3 · home-printed" | Build record, Nov 1 and Nov 8 | ⚠ Still the latest print? |
| QR on p. 18 and the back cover; opens the live app directly since Nov 1, 2026 | App `README.md`; commit `d0ea9f9` | ✓ |
| "If they differ, the app is the more cautious one" | Build record, Nov 22: "the app may be more cautious, and differences are flagged" | ✓ |
| Snap / upload photo, type, pick a light, My car's numbers | `app/index.html` and `app/app.js` (home screen), screenshots 01–04 | ✓ |
| "Phone and insurance numbers never leave the phone" | App `README.md` → My car's numbers | ✓ |
| Safety rules enforced by the app: urgency floors, emergency check, 911 line | `app/safety.js`; app `README.md` | ✓ Also tested Nov 29 |
| Light facts work without AI; RAV4 manual check Oct 30 | `app/lights.js` header; `docs/verification/2026-10-30-rav4-manual-review.md` | ✓ |
| Owner's manual reader, live only, pdf.js on the phone | App `README.md`; `app/manual.js` | ✓ |
| Server: keeps the key secret, checks the tester code, limits size, writes the bear's rules | App `README.md` → `api/chat.js` | ✓ |
| Server retries a cut-off reply once | `api/_ask.js`; commit `e576455` | ✓ Also tested Nov 29 |
| Claude via the Anthropic API, `claude-sonnet-5-5` | `api/chat.js`: `MODEL` defaults to `claude-sonnet-5-5` | ⚠ This is the default. If Vercel's `BEAR_MODEL` setting names another model, the live app uses that one |
| Demo mode: GitHub Pages, opened as a file, or `?demo` | `app/app.js` line 8 | ✓ |
| Stop safely now, e.g. the red oil light | `app/lights.js` (`oil_pressure`, level stop) | ✓ |
| Stop & check, e.g. the tire light | `app/lights.js` (`tpms`, level check) | ✓ |
| Check soon, e.g. a steady check engine light | `app/lights.js` (`check_engine`, level soon); commit `85ab5e5` | ✓ |
| FYI, e.g. high beams on | `app/lights.js` (`high_beam`, level info) | ✓ |
| Not sure yet: shows the light list | `app/safety.js` / `tests/app-flow.cjs`. Only when the chat is about a light or a photo (`f4ff446`) | ✓ (simplified) |
| "A light's label only drops when the driver reports a change and the bear agrees" | App `README.md`; `tests/safety.test.mjs` | ✓ |
| 18/18 unit tests · 23/23 browser safety checks | `test-report.md`, run Nov 29, 2026 | ✓ |
| Reply cut-off fix: before fails, after passes (retrospective) | `test-report.md`, evidence in `evidence/before-after/` | ✓ |
| Not verified here: live AI quality, real phones, manual upload, usability sessions, finished organizer | `test-report.md` → Limitations | ⚠ If the usability sessions have happened, this changes |
