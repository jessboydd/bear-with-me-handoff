# How the infographic was made

**File:** [`infographic.svg`](infographic.svg). The SVG is the editable source: open it in a text editor, Figma, Illustrator or Inkscape. [`infographic.png`](infographic.png) is a 3200 × 2480 export.
**Made:** Nov 29, 2026, in a Claude Code session with access to both project repos.
**Tool:** Claude wrote the SVG with a script, [`source/build-infographic.py`](source/build-infographic.py), from the repos' files. There's no image generator involved, so every label is text you can edit and check. The pictures are real: the app's own dashboard symbols and urgency shapes (copied by `source/extract-assets.mjs`), two screenshots from the running app, and the booklet's actual QR code (`qr/qr-live-app.svg`).

## What was asked

Jess's instructions to Claude, in order:

1. Use "the Ready Kit as a whole, but with more of a major focus on the app."
2. The next person is "a teammate."
3. "Keep going with the infographic and HTML overview."

Claude's working brief, built from those instructions and the assignment:

> (First version) Make a one-page system map of Bear With Me for a teammate taking over. Show the physical kit briefly and the Ask the Bear app in detail: what a driver does, what happens on the phone, what the server does, and where the AI comes in. Show the five urgency labels. Separate what was verified from what wasn't. Use the brand's colors and fonts from `03-design/branding/design-system/tokens.json`. Every label must come from a file in the repos. Don't show features that don't exist.

## Version 2: the booklet's look and fewer words (Nov 29, 2026)

Jess's feedback on version 1: it should "look more accurate to the Bear With Me branding" and be "more interesting to read and not just a bunch of words". The direction she approved, in Claude's words:

> Redraw it as the driver's journey along a road, in the booklet's style: orange cover band, checker strips, orange step circles with ink numbers, the bear peeking. Use real visuals: the app's dashboard symbols, mini phone screenshots, the real QR code. At most 6 words per box; the details live in the overview.

### Reusable prompt for the next version

> Using the current files in `jessboydd/bear-with-me` and `jessboydd/Founder-Documentary-Project-V2`, update `infographic.svg` by editing `source/build-infographic.py` and rerunning it. Keep the four parts: 1 the driver's road (five stops), 2 under the hood, 3 the five urgency labels with real symbols, 4 what was checked. Keep the booklet style (tokens.json colors, Roboto Condensed and Figtree, checker strips, orange step circles). Use at most 6 words per box. Ground every label in a file, list each label with its source in infographic-process.md, and flag anything you can't confirm instead of guessing.

## Version 3: blended with Jess's Dec 1 videos (Dec 2, 2026)

Jess asked whether the PDF, HTML and infographic could look more like her Dec 1 founder documentary and sizzle reel. Claude read both in Canva and proposed six changes, then asked before changing anything. Jess chose: "Go with the blend, lavender cover, Inter, … restyle the infographic."

What changed:
- The header is now the sizzle reel's lavender end card, with Jess's bear sticker and READY plate (from her scrapbook layers in `source/brand/`).
- Titles are in Inter, title case, like her videos. *(Changed Dec 4: see Version 3.2.)*
- The background is her paper texture.
- The stop cards are taped and slightly tilted, like her scrapbook photos.
- Section labels are in the documentary's purple.
- Panel 4 became "What's been tested" and now includes the Nov 1 user testing.

The road, the app's real symbols and screenshots, and the QR code stay.

**Version 3.1 (same day):** Jess felt the paper and torn-strip scrapbook pieces looked out of place on the overview, and asked for the guide and infographic to match the overview's cleaner headings. The infographic dropped the paper background, the tape and the tilt. The stop cards are now clean white cards on the page color, and each section label has a short checker strip above it, like the overview and guide. The lavender header, the sticker, the READY plate and Inter stay.



**Version 3.2 (Dec 4):** Jess asked to match the app's fonts everywhere. Titles and labels changed from Inter to the app's **Roboto Condensed**, and body text stays in the app's **Figtree**. The overview and guide changed the same way.

**Version 3.3 (Dec 4): wording from Jess's review.** Five labels were reworded so they don't overstate what the tests showed, or imply the app can tell that nothing is wrong with a car:

| Before | After |
|---|---|
| Cut-off reply fix proven | Cut-off reply fix verified in controlled testing |
| Nov 1: 3 testers, 15/15 resources | Nov 1: 3 testers, 15/15 resource finds |
| Dec 4: 59/60 live-app checks | Dec 4: 59/60 criteria checks passed, plus "10 trials across 8 scenarios" |
| FYI: Nothing's wrong | FYI: Informational, no action needed |
| Stop safely now: Stop driving | Stop safely now: Pull over safely and get help |

The original source and prompts are in this file: the reusable prompt is under Version 2, every label's source is in the table below, and the script that draws it is `source/build-infographic.py`.

**Version 1, after the first draft:** the lavender bear disappeared into the lavender header (swapped for the app's dark bear); the "scan" label was cut off (moved); a booklet line ran to the edge (shortened).

**Version 2, after the first draft:** the peeking bear collided with a "FINISH" label (the label was removed; the checker flag already marks the finish); the booklet card said "16 lights", which is the app's count, while the booklet's own count is 15 plus the triangle (changed to "Lights pp. 4–11").

## Fact-check: every label and its source

**Jess: please check the rows marked ⚠ yourself.**

| Label | Source | Check |
|---|---|---|
| "A little more ready for the road ahead." | Jess's Dec 1 sizzle reel and documentary (closing line) | ✓ |
| Stop 1: "A light comes on" (the low tire pressure symbol) | Symbol from `app/app.js` (`SYM.tpms`), color from `GLOW` | ✓ |
| Stop 2: booklet cover "Bear With Me · The Ready Kit"; "Lights pp. 4–11 · works offline" | App `README.md` (pp. 4–11); booklet print proof v3 (cover); build record ("no-signal backup") | ✓ The drawing is a simplified cover, not the real artwork |
| Stop 3: the QR code; "Booklet p. 18 and back"; "opens the live app" | `qr/qr-live-app.svg` (the real code); app `README.md` | ✓ |
| Stop 4: "Snap, type or pick" with the home-screen screenshot | `screenshots/01-home.png`, the live app in demo mode, Dec 4 (retaken for the new logo) | ✓ |
| Stop 5: "Get the next safe step: label · steps · call help" with the Stop & check screenshot | `screenshots/05-tire-stop-and-check.png`, the live app in demo mode, Dec 4 | ✓ |
| Phone: "Safety rules run here", `app/safety.js` | App `README.md`; `app/safety.js` | ✓ |
| Server: "Keeps the key secret", `api/chat.js` | App `README.md` | ✓ |
| Claude: "Writes the bear's reply", `claude-sonnet-5-5`* (the app's default model) | `api/chat.js`: `MODEL` defaults to `claude-sonnet-5-5` | ⚠ If Vercel's `BEAR_MODEL` names another model, the live app uses that |
| "Demo mode: no server, no AI, sample answers." | `app/app.js` line 8 | ✓ |
| Stop safely now + oil symbol: "Pull over safely and get help" | `app/lights.js` (`oil_pressure`: level stop) | ✓ |
| Stop & check + tire symbol: "Stop, look, decide" | `app/lights.js` (`tpms`: level check) | ✓ |
| Check soon + check engine symbol: "Get it checked" | `app/lights.js` (`check_engine`: level soon) | ✓ |
| FYI + high beams symbol: "Informational, no action needed" | `app/lights.js` (`high_beam`: level info) | ✓ |
| Not sure yet + triangle symbol: "Bear asks more" | `app/lights.js` (`master_warning`: level unsure) | ✓ |
| "A label only drops when the bear agrees." | App `README.md`; `tests/safety.test.mjs` | ✓ |
| "What's been tested": 18/18 unit tests; 23/23 safety checks; cut-off reply fix "verified in controlled testing" (a stubbed AI, not the live model) | `test-report.md`, Nov 29 | ✓ |
| Guide followed on a Mac | Jess's validation, Nov 29 | ✓ |
| "Nov 1: 3 testers, 15/15 resource finds" | Jess's founder documentary (Dec 1): "All 15 requested resources were located within my 30-second target"; test kit in `04-testing/test-kit/` | ✓ Confirmed by Jess, Dec 2 |
| "Dec 4: 59/60 criteria checks passed" and "10 trials across 8 scenarios" | Jess's Notion page "December 4: Final App Testing" and her workbook: 59 of 60 criteria passed (98.3%) across 10 trials. Jess also summarized the results with ChatGPT (`tool-log.md`) | ✓ |
| Not verified yet: revised app with new testers, owner's manual upload, real driving situations | `test-report.md` → Limitations; documentary ("the revised app hadn't been tested with additional participants") | ✓ Updated Dec 4 from Jess's final self-test page; "live AI answer quality" was removed because her Dec 4 trials covered it. (The organizer was removed from this list on Dec 2: Jess confirmed it's built, a cut-up Target up & up case re-covered in lavender fabric with black elastic mesh, and the Nov 29 B-roll shows it in use.) |
