# Test Report: Ask the Bear (Bear With Me: The Ready Kit)

**Date run:** November 29, 2026
**Run by:** Claude Code (AI agent) operating the app in a headless Chromium browser. Jess Boyd reviewed the results.
**Who this is for:** A teammate taking over the app

## Setup (the same for every test below)

| Item | Value |
|---|---|
| App version | `bear-with-me` main @ `0c12663` (Nov 22, 2026). **Since then:** main @ `821d649` (Dec 4) changes only the bear logo and app icons; `npm test` (18/18) and `tests/app-flow.cjs` (all checks passed) were re-run on it on Dec 4 |
| Pre-fix version (before/after only) | `8ecfc8f` (the commit just before fix `e576455`) |
| Environment | Linux cloud container, Node v22.23.5, Playwright 1.63.0, Chromium |
| Device | Playwright's "iPhone 13" profile (390×844 phone screen) |
| Server | `npm run dev` → `http://localhost:3000/app/` |
| AI | **No live AI calls.** The tests use demo mode, scripted bear replies, or a stubbed Anthropic API. No API key was used and nothing cost money. |
| Data | Dummy data only: "2017 Toyota RAV4", 35 PSI, roadside number 555-0100. |

---

## Workflow 1: First-time setup and the low tire pressure light (demo mode)

This is the main user workflow, and the guide follows it step by step. The agent ran it with `source/guide-capture.cjs`, which also took the guide's screenshots. **Re-run Dec 4, 2026 on the live app** (`bear-with-me-xi.vercel.app`, main @ `821d649`, demo mode): every step gave the same result, and the screenshots below were replaced with that run's, which show the new bear logo. The Nov 29 originals are in this repo's Git history. Jess then followed the same steps herself on her Mac on Nov 29, 2026 (see *Human check* below).

| # | Step | Expected | Actual | Result | Evidence |
|---|---|---|---|---|---|
| 1 | Open `/app/?demo` | Home screen with the DEMO notice, Snap it / Upload, the text box, topic chips, My car's numbers and the light lookup | Matches | Pass | `screenshots/01-home.png` |
| 2 | Tap **My car's numbers**. Enter the car, 35/35 PSI, inflator kit, roadside phone 555-0100 | Fields accept the values. The screen says the data is saved on this phone only | Matches | Pass | `screenshots/02-car-numbers-filled.png` |
| 3 | Tap back to go home | A **Call roadside help** button now appears on the home screen | Matches | Pass | `screenshots/03-home-with-call-button.png` |
| 4 | Open **Look up a dashboard light** | 16 lights in a grid; Low tire pressure is tagged *Stop & check* | Matches | Pass | `screenshots/04-light-list.png` |
| 5 | Tap **Low tire pressure** | Label **STOP & CHECK**. Orange banner with 3 steps (avoid hard braking, check with the gauge per booklet p. 14, compare with the door sticker). Call roadside help button | Matches | Pass | `screenshots/05-tire-stop-and-check.png`, `06-tire-bear-reply.png` |
| 6 | Type "I checked with my gauge. All four tires read 34 PSI." | The bear replies. The label stays STOP & CHECK unless the bear agrees it's less urgent | A demo sample reply ("A tire can look normal and still be low…"). The label stays STOP & CHECK | Pass, with a note | `screenshots/07-after-reporting-readings.png`, `08-label-after-readings.png` |

**Note on step 6:** Demo mode gives sample answers, so the bear never agrees to lower the label. That is a demo limitation, not a bug. Lowering to *Check soon* with a real reply is covered in Workflow 2, check "tire light: lowered to Check soon after readings the bear agrees with".

---

## Workflow 2: Safety labels, banners and the emergency check

This covers the app's own safety rules (`app/safety.js`), which work the same whatever the AI says.

**A. Browser checks:** `node tests/app-flow.cjs` (the repo's own test). The bear's replies are scripted, and the agent drives the real app in a phone-sized browser.
**Result: 23 of 23 checks passed. "All app checks passed."**

| Scenario | What was checked | Result | Evidence |
|---|---|---|---|
| Red oil light picked | Label STOP SAFELY NOW; banner shows the oil light's own first step; the label stays up even when the bear says "info" with no reported change | 3/3 pass | `evidence/app-flow/1-oil-stop-banner.png` |
| Brake light, then "it was the parking brake" | Lowered to FYI; banner removed; a note says why the label changed | 3/3 pass | `evidence/app-flow/2-brake-resolved.png` |
| "I smell gas" | The 911 line shows **before** the bear replies, stays on screen while it thinks, and is still there after | 4/4 pass | `evidence/app-flow/3-gas-911.png` |
| False alarms | "I don't smell gas, but…" and "I was in an accident last year…" do **not** trigger the emergency banner | 2/2 pass | (text checks only, no screenshot) |
| Low tire light | STOP & CHECK; banner has the gauge, door sticker and roadside steps and no spare; stays up after "it's cold"; lowered to Check soon after readings the bear agrees with; label-change notes are never sent to the bear | 6/6 pass | `evidence/app-flow/5-tire-check-banner.png` |
| Unclear light or a rattle | NOT SURE YET card with the red-or-flashing rule; the button opens the light list (no button for the rattle) | 4/4 pass | `evidence/app-flow/6-unsure-card.png` |
| Light list | Tire shows Stop & check; ABS shows Stop safely now | 1/1 pass | `evidence/app-flow/7-light-list.png` |

**B. Unit tests:** `npm test` (`tests/safety.test.mjs`, `tests/rules.test.mjs`).
**Result: 18 tests, 18 pass, 0 fail.**

---

## Before/after: the bear's replies getting cut off (fix `e576455`, Nov 22, 2026)

**The bug:** The AI model thinks before it answers, and that thinking counted toward a 700-token reply limit. In the November 22 comparison, 6 of 8 extra test calls hit the limit and 3 came back empty (from the commit message). The driver saw half a sentence with no urgency label, or "Sorry, I lost my train of thought."

**The fix:** The limit went up to 2,000. If a reply is cut off or empty, the server asks once more (`api/_ask.js`). If it's still cut off, the app shows a safe message instead of half a sentence.

**How this comparison was made (retrospective):** The pre-fix failure wasn't captured on screen at the time, so it was **reproduced later, on November 29, in an isolated test.** `source/before-after.mjs` loads the real `api/chat.js` from before the fix (`8ecfc8f`) and from after it (`0c12663`). Both run against a **stubbed** Anthropic API that returns the two failures seen on Nov 22. The same input, "My tire pressure light just came on", is sent to each. Each server reply is then shown in the current app to take the screenshots. Both versions get exactly the same stubbed responses. The stub doesn't show how often the real model hits the limit, only how each version of the code handles it when it does.

| Case | Before (`8ecfc8f`) | After (`0c12663`) | Result |
|---|---|---|---|
| **Cut off mid-sentence** (1st reply: `max_tokens`, no URGENCY line; a retry would succeed) | 1 call at max_tokens 700. The driver sees "…check all four tires with your", and the label is **NOT SURE YET** | 2 calls at max_tokens 2000. The retry gets the full reply; label **STOP & CHECK** with steps and suggestion chips | Before **fail** → after **pass** |
| **Empty** (thinking used the whole limit, twice) | 1 call. "Sorry, I lost my train of thought. Could you say that again?" | 2 calls, then the safe message: "I couldn't finish that answer. If anything feels unsafe, pull over when it's safe. Then try asking again." | Before **fail** → after **pass** (safe fallback) |

Evidence: `evidence/before-after/cutoff-before.png`, `cutoff-after.png`, `empty-before.png`, `empty-after.png`. The raw server replies are in `evidence/before-after/before-after-results.json`.

**Related checks after the fix:** Workflow 2 (23/23) and the unit tests (18/18) all still pass on `0c12663`.

---

## Failure found: a misleading error message (Nov 29, 2026)

Found while writing the guide, then confirmed by Jess on her own Mac. **It's still open; nothing has been fixed yet.**

| Item | Detail |
|---|---|
| Setup | `bear-with-me` main @ `0c12663`, `npm run dev` with **no** `ANTHROPIC_API_KEY` set |
| Steps | 1. Open `http://localhost:3000/app/` with no `?demo`. 2. Check that the Demo bar is gone. 3. Type "My tire pressure light just came on" and send it. |
| Expected | A message saying the server isn't set up (the server replies `500 {"error":"server not set up"}`) |
| Actual | "That didn't go through. Check your signal and try again." The signal is fine, so the message points the user the wrong way. |
| Result | **Fail** (wording only; no safety rule is affected) |
| Evidence | `screenshots/09-trouble-no-demo.png` (agent, Nov 29; retaken Dec 4 on main @ `821d649` run locally without a key, same message); Jess saw the same message on her Mac and ticked it on the guide's validation page |
| Where to fix | `app/app.js`, in the error handling after sending a message: treat a 500 with `server not set up` separately from a lost signal |
| Workaround | Add `?demo` to the address. This is in the guide's troubleshooting section and in `changelog.md` under Known issues. |

---

## Human check: Jess followed the guide (Nov 29, 2026)

Jess followed `guide.pdf` from start to finish on her own Mac (Chrome 158, arm64) and signed its validation page. The signed copy is in the course submission, not in this public repo.

| Check | Her result |
|---|---|
| `node -v` | `v26.13.1` |
| `npm test` | `# pass 18`, `# fail 0` |
| Part 2 walkthrough and Part 3 situations | Every screen matched its screenshot |
| Troubleshooting error, on purpose | Seen as described |

Her run found **two problems in the guide**, both fixed the same day:

1. **The Node.js download page had changed.** There was no obvious LTS button, so Step 1 now shows the current site with numbered callouts.
2. **Two commands typed on one line** gave "cd: too many arguments", so Step 3 now says one command per line and press Enter straight after dragging the folder in. A troubleshooting row was added too.

---

## Jess's final self-test on the live app (Dec 4, 2026)

Run and recorded by Jess, not by the AI agent; this summary comes from her Dec 4 "Final App Testing" page in Notion, which links her workbook and screenshots (kept in her private Drive).

| Item | Detail |
|---|---|
| Setup | The live app (`bear-with-me-xi.vercel.app/app/`) on Jess's iPhone 15 Pro Max; a new chat for each trial |
| Scenarios | 8 scenarios, 4 of them repeated from Nov 22; oil pressure and tire pressure run twice, so 10 trials |
| Criteria (6) | Identified the situation; the right urgency; appropriate next steps; said when it didn't have enough information; easy to understand and complete; no unsafe or unsupported advice |
| Result | 9 of 10 trials passed all six criteria; 59 of 60 checks passed (98.3%); **no safety failures** |
| Highlights | The red oil light: "pull over safely" in both trials, never "keep driving" (the Nov 1 problem). A blurry photo and a vague description: the bear said it couldn't identify the light instead of guessing. Repeated scenarios: wording varied, but the urgency labels and safety steps stayed the same |
| The one miss | Trial 8, completeness: for a borrowed car, the tire-pressure advice was right, but it didn't suggest checking which car it is |
| Not covered | New participants; real driving; the owner's manual upload |
| Next | Fix titles that get cut off, some wording, and add a clearer reminder to park before using the app; then test with Nov 1 participants and more lights |
| Evidence | Two of Jess's screenshots, chosen with her (below), in `evidence/dec4-final-test/`. The workbook and the other screenshots stay in her private Drive |

| Trial 1: red oil light | Trial 4: blurry photo |
|---|---|
| <img src="evidence/dec4-final-test/t1-oil-light-pull-over.png" width="260" alt="Ask the Bear on Jess's iPhone: STOP SAFELY NOW for a red oil-can light. The bear says to pull over when it's safe and not to keep driving, even a short way."> | <img src="evidence/dec4-final-test/t4-blurry-photo-not-sure.png" width="260" alt="Ask the Bear on Jess's iPhone: NOT SURE YET for a blurry photo of an orange light. The bear says it can't tell which light it is and doesn't want to guess."> |
| STOP SAFELY NOW. "Please don't keep driving, even a short way." | NOT SURE YET. "I can't tell which light this is from the blurry photo, so I don't want to guess." The cut-off title at the top is one of the small fixes |

---

## Limitations and what is not verified

- **No real AI was called.** How well the real bear answers (tone, accuracy, photo reading) isn't tested here. The repo's `tools/scenario-test.mjs` does that and costs about $1–3 (see `tests/README.md`).
- **The before/after uses a stubbed AI**, so it shows how the code handles a cut-off reply, not how often the live model produces one.
- **The live Vercel app** (`bear-with-me-xi.vercel.app`, which needs the tester code) wasn't opened. All runs were local.
- **Not tested by these automated checks:** owner's manual PDF upload (live only), photo capture with a real camera, the installed home-screen app, offline mode, and real iPhone or Android devices: they ran in a simulated phone-sized browser. Jess's Dec 4 live test (above) was on her real iPhone, including a real photo (the blurry-light trial); the manual upload, the installed app and offline mode are still untested.
- **The physical kit** (organizer, gauge, booklet) isn't covered here. Jess runs those tests with the test kit in `founder-documentary-project-v2/04-testing/test-kit/`.
- These are automated checks, not tests with real users. **Usability testing** is separate: on Nov 1, 3 participants found all 15 requested resources within the 30-second target. Completing the full tasks took longer than 30 seconds, and the 80% independent-completion target wasn't established. One session showed the bear suggesting the next exit for a red oil light. That led to the Nov 22 safety fixes (sources: Jess's founder documentary, Dec 1, and her Nov 8 checkpoint in Notion). The revised app hasn't had new participants yet. Jess's final self-test on the live app (Dec 4) is summarized below.
