# Changelog: Bear With Me

Written from the Git history of the two project repos. Every entry cites a commit (`abc1234`) or a merged pull request.

- **App:** [`jessboydd/bear-with-me`](https://github.com/jessboydd/bear-with-me). PRs are written as `app#N`.
- **Kit:** [`jessboydd/Founder-Documentary-Project-V2`](https://github.com/jessboydd/Founder-Documentary-Project-V2). PRs are written as `kit#N`.

The project has no version tags, so each section groups work by **when it was done**, using commit dates. A pull request was sometimes merged a few days later, and its merge date is listed with the section. Categories: **Added**, **Improved**, **Fixed**, **Known issues**. Newest first.

Last updated: Dec 4, 2026, covering app history up to `821d649` and kit history up to `49ef2b5`. To update it, use [`changelog-update-prompt.md`](changelog-update-prompt.md).

---

## Dec 4, 2026: Final self-test and the final logo

App PR app#16, merged Dec 4.

### Improved
- **The final logo:** the speech-bubble bear replaces the old bear in the app's header and chat, and in all the app icons. The offline copy's version went to `bear-v10` so phones pick up the new icons (`bd0b39e`, app#16).

### Added
- Jess's final self-test: 10 trials across 8 scenarios on the live app; 9 of 10 passed all six criteria, 59 of 60 checks (98.3%), no safety failures. *Source: Jess's Dec 4 Final App Testing page; summarized in `test-report.md`.*

### Known issues
- For a borrowed car, the bear didn't suggest checking which car it is (Trial 8).
- Some longer titles get cut off; some wording to improve; a clearer reminder to park before using the app is wanted.

---

## Unreleased: Nov 29, 2026 (handoff)

### Added
- This handoff repo: test report, screenshots and evidence, infographic, interactive overview, and this changelog. *No app code changed.*
- Kit: the Nov 22 build log PDF and the Oct 30 verification record were added to the session records (`aacf2a6`, kit#12, merged Nov 28; the commit itself is dated Nov 29).

### Known issues (found while writing the handoff)
- With no API key set (for example, a local copy opened without `?demo`), sending a message shows "That didn't go through. Check your signal and try again." The real cause is that the server isn't set up. *Found while writing the guide; see `guide.pdf`, screenshot 9.*
- The live app and real AI weren't re-checked on Nov 29. All Nov 29 checks ran locally with demo mode, scripted replies or a stubbed AI. See `test-report.md`.

---

## Nov 22, 2026: Safety review, five urgency labels, reply fix

App PRs app#12, app#13, app#14, app#15. All merged Nov 22.

### Added
- **Five urgency labels:** Stop safely now, **Stop & check** (new), Check soon, FYI, Not sure yet. Banner wording now comes from the booklet (`25b9f3c`).
- **Emergency check on the driver's own words.** It shows the stop banner, plus a 911 line for smoke, fire, fuel smell, a crash, injuries or being stranded in traffic. Negated, hypothetical, past, quoted and resolved statements don't trigger it (`25b9f3c`).
- **Urgency floors.** A picked or recognized light keeps its label until the driver reports a change and the bear agrees. A note says why the label went down (`25b9f3c`).
- Scenario tests that replay the four Nov 22 self-tests, plus false-alarm and real-emergency cases. They include a free dry run (`8eb776e`, `25b9f3c`).
- Unit tests (`npm test`) and phone-sized browser checks (`tests/app-flow.cjs`) (`25b9f3c`, `85ab5e5`).
- A verification record for the Oct 30 RAV4 manual review: `docs/verification/2026-10-30-rav4-manual-review.md` (`4bb0e1b`, app#15).

### Improved
- **Low tire pressure** is now Stop & check with the booklet's steps: measure all four tires and compare with the door sticker; roadside help for a flat or damaged tire; no spare by default (`25b9f3c`).
- The stop steps and the 911 line stay on screen when urgency goes up, instead of scrolling away while the bear thinks (`2207291`).
- Someone who may still be driving gets one thing to do now, "Pull over when it's safe" (`f4ff446`).
- For smoke, fire or a fuel smell, the bear says to pull over, turn off the engine, get everyone out and call 911, both in the 911 line and in its own reply (`f4ff446`, `85ab5e5`).
- A steady check engine light while the car drives normally is **Check soon**, matching the booklet (Jess's decision). Flashing, or any change in how the car drives, is Stop (`85ab5e5`).
- Every tire-pressure reply names the sticker inside the driver's door (`85ab5e5`).
- The roadside help location is mentioned once per chat, not repeated. Numbered steps are used only when the order matters (`0152e5d`).
- The Not sure yet card offers the light list only when the chat is about a light or a photo (`f4ff446`).

### Fixed
- **The bear's replies were cut off.** Thinking used up the 700-token limit, so replies stopped mid-sentence or came back empty ("Sorry, I lost my train of thought"). In the Nov 22 comparison, 6 of 8 extra calls hit the limit. The limit is now 2,000; a cut-off reply is retried once and otherwise replaced with a safe message. The manual reader's limit went from 2,000 to 6,000 (`e576455`, app#12). *Re-checked Nov 29 with a stubbed AI: before fails, after passes. See `test-report.md`.*
- The high-beam reply told drivers not to touch any controls. Normal driving actions (regular headlights, hazards, wipers) are allowed again (`f4ff446`), and the high-beam facts no longer override this rule (`0152e5d`).
- The scenario checks misread good replies such as "Pull over at the first moment it's safe" (`98626f4`). *Test tool only.*

### Known issues
- 20 of 70 live replies ran a little over the word limit. *Source: kit build record, Nov 22.*
- The Claude artifact version of Ask the Bear is behind the live app. *Source: kit build record, Nov 22.* **Dec 4:** Jess is keeping it behind on purpose as an early prototype (Oct 30); it isn't for real advice.
- The four self-tests haven't been redone by hand on the live app yet. *Source: kit build record, Nov 22.*
- The verification record doesn't say which manual page supports which light, which edition of the manual was used, or who checked what (`4bb0e1b`).

---

## Nov 12, 2026: Focus moves to the app

*A project decision, not a commit. Source: Jess's Nov 22 project journal.*

- Jess's instructor recommended leaving the physical kit and booklet as they were and focusing on the app and the documentary. Jess also chose not to do another round of booklet printing.
- **The kit and booklet weren't updated after this.** Where the booklet and app differ, the app is current.
- His other suggestions, still open: try other AI models, shorten the system prompts, add more safety rules, and find better ways to connect drivers with their own car's information.

---

## Nov 8–9, 2026: Owner's manual upload

App PRs app#9 and app#11 (merged Nov 8). Kit PRs kit#6, kit#8 and kit#9 (merged Nov 8), and kit#10 and kit#11 (merged Nov 9).

### Added
- **Owner's manual upload** on My car's numbers (live app only). The phone reads the PDF with pdf.js and sends only the useful pages' text to the new `/api/manual`. That finds tire pressures, the spare, oil, fuel, the fuse box and similar facts, each with its page number. The driver confirms each fact before it's saved (`fd81450`, app#11).
- Kit: build log PDF for Oct 26 – Nov 8 (`f7a997c`) and the final test kit session log (`debb33c`, `d61226d`).
- Kit: NHTSA TireWise and AAA sources added to the test kit's answer key (`b1efba7`, kit#11).

### Improved
- README: now lists 15 lights plus the triangle, with car numbers on page 2 (`b4c66b9`, app#9; written Oct 31).
- Kit: the Nov 8 print test glued the front and back sides together instead of shifting the pages again (`f88aea5`, kit#8).

### Known issues
- The manual upload costs one AI call per roughly 50 useful pages and wasn't checked on Nov 29.

---

## Nov 1, 2026: Booklet v3 and the live QR code

App PR app#10 and kit PR kit#7, both merged Nov 8.

### Added
- The booklet's QR code now opens the live app directly at `bear-with-me-xi.vercel.app/app/` (`d0ea9f9`). The original forwarding link still works.
- Kit: booklet v3 with an orange cover, the back-cover QR under the 911 box, and a print proof with one spread per page (`bb5bf92`).

### Improved
- Kit: 1/8 in bleed added for home double-sided printing (`f2f917d`). Back pages were nudged for Jess's printer (`028b2d8`), and the direction was then corrected (`63c6045`).

### Known issues
- Front and back pages still don't line up on a home printer. A print-shop proof with bleed is the planned fix. *Source: kit build record, Nov 8.*

---

## Oct 30–31, 2026: RAV4 manual check, installable app, tester-code fixes

App PRs app#3 to app#8. Kit PR kit#5.

### Added
- **An installable phone app:** web app manifest, bear icons, an offline service worker, an Add to home screen card, and a local dev server (`c233e38`, app#4).
- Two new lights: power steering and triangle ! (master warning) (`b225d31`, app#3).
- Kit: the RAV4 manual safety review was logged and a 4 × 5 in print proof added (`ef27aba`, `881dbb2`). Session-record PDFs for Oct 13–25 and Oct 30–31 were added (`8618aa7`).

### Improved
- **Lights matched to the 2017 RAV4 owner's manual.** Battery, ABS and tire pressure got stricter stop advice. Check engine and airbag became "right away". For overheating, the advice is to turn off the A/C first. The symbols are the US ones (BRAKE, ABS, engine with CHECK). Amber lights that still mean stop open with the stop banner (`b225d31`, app#3).
- The booklet QR link now forwards to the Vercel app instead of the Claude artifact, and the Claude version was kept in step (`36efa25`, app#6).
- The tester code box shows as soon as the app opens, and a code is checked when it's entered (`c35b5a4`, app#8).

### Fixed
- **The bear forgot the photo.** On a follow-up message it lost the photo and took back a correct description. Now the newest photo goes with every message (`059a545`, app#5).
- **The first message was lost when a tester code was needed.** On a fresh phone the message was dropped and the code box could be scrolled out of view (`4ce5fcc`, app#7).
- Kit: the build record wrongly described the project repo's visibility (it's public) (`7447e4b`).

---

## Oct 25, 2026: The standalone app

App PRs app#1, app#2. Kit PR kit#4.

### Added
- **The standalone Ask the Bear app** with demo mode: camera snap and upload (photos shrunk on the phone), chat, urgency chips, a stop banner, and the dashboard-light lookup (`e9b85f8`, app#1).
- **The private server piece** (`api/chat.js`). It keeps the API key secret, writes the bear's rules, checks a tester code and sends photos to the API (`e9b85f8`).
- The booklet's 14 lights and **My car's numbers**, saved on the phone. The bear gets the car, tire and oil numbers, never phone or insurance details. A saved roadside number adds Call buttons (`ef8c93b`, app#1).
- The forwarding page and QR code for the booklet link (`5049880`).
- `tools/build-claude-version.py` builds the Claude version from the same code (`ee4a5d2`, app#2).
- Kit: booklet print proof (`a6c4f9e`) and the founder decisions section of the build record (`9faed09`).

### Improved
- The booklet's bear on the home screen. The Call roadside help button moved up under Snap it / Upload (`ee4a5d2`, app#2).

### Fixed
- Saving in the Claude version: car numbers now also save to the viewer's private storage (`ee4a5d2`).

---

## Oct 24, 2026: Pocket booklet

Kit PR kit#3, plus build-record commits on `main`.

### Added
- The documentary build record (`a3d17f5`, kit#3).
- The booklet's format, content and a 16-page visual prototype (`d33cdca`, `81a19dc`).

### Improved
- Booklet size set at 3.5 × 5 in after a size test (`861f931`). It later went to 4 × 5 in, per the Oct 30 print proof (`ef27aba`).
- Illustrations reworked from v1 to v3 (`1223240`, `1fc1054`). Labeled side tabs chosen and the heading bars removed (`25e3587`).
- **The booklet grew to 20 pages** to fit new lights, choosing readability over a smaller text size (`097cce5`). A readability pass followed (`964f6b8`).

---

## Oct 10–21, 2026: Concept, design system, first prototype

Kit PRs kit#1, kit#2.

### Added
- Project starter files: brief, journal, AI-use log, research, test plan and footage index (`3d40e2a` to `c317eac`). The concept brief was updated for the Oct 11 checkpoint (`3cbb9df`).
- Design system, concept mockups and the first Ask the Bear chat prototype (`9ddeaf4`, kit#1).
- Draft usability test kit: scenario cards, answer key and score sheets (`adb64f8`, kit#2).

---

## Notes on the evidence

- **Dates:** each commit's own date is used. A few commits are dated after the pull request that merged them, probably because of time zones: `c233e38` is dated Oct 31 but merged Oct 30 in app#4, `fd81450` is dated Nov 9 but merged Nov 8 in app#11, and `aacf2a6` is dated Nov 29 but merged Nov 28 in kit#12. Treat dates as accurate to within a day.
- **Sources outside Git:** the "Known issues" entries marked *Source: kit build record* come from `05-documentary/build-record.md` in the kit repo, which Jess wrote. They aren't in a commit message.
- **What isn't in either repo:** the physical organizer build and the results of the usability sessions. They're left out rather than guessed.
