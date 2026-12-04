# How the interactive overview was made

**File:** [`overview.html`](overview.html), built from [`source/overview.template.html`](source/overview.template.html) by [`source/build-overview.mjs`](source/build-overview.mjs). The text version is [`overview-text.md`](overview-text.md).
**Made:** Nov 29 – Dec 2, 2026, in a Claude Code session with both project repos, and later Jess's Google Drive and Canva.

The assignment says: *before generating a dashboard, have AI ask who will use it; what purpose and decisions it supports; what current information to show; which controls would help; and what is still unknown. Match the real app's look and feel.* This is the record of those questions, Jess's answers, and what each answer changed.

## Before the first draft (Nov 29)

| Claude asked | Jess answered | What it changed |
|---|---|---|
| Which project is the "next person" picking up: the whole kit, or the app? | "The ready kit as a whole, but with more of a major focus on the app." | The overview covers the kit, but the app gets most of the space: the light lookup, the phone walkthrough, and app status cards. |
| Who is the next person: a user, a teammate, a maintainer, a stakeholder? | "A teammate." | Written for someone taking over the work, so it has a status board, limitations, where the files live and a first-week checklist, not driver instructions. |

**Decided by Claude from the assignment and repos, then shown to Jess:**
- **Purpose and decisions:** what's safe to rely on, what to check first, and what to do next.
- **Information:** status by area; facts kept apart from plans (Verified / Built / Planned / Unknown); limitations; history.
- **Controls:**
  - status and area filters;
  - a light lookup;
  - an expandable history;
  - a checklist.
- **Look:** taken from the app's own CSS and `tokens.json`.

**Honest note:** in hindsight these should also have been asked before the first draft, not inferred.

## After the first draft (Nov 29 – Dec 2)

| Claude asked, or Jess raised | Jess's answer | What it changed |
|---|---|---|
| Jess: the overview "could look more accurate to the Bear With Me branding" | Approved the booklet style (v2) | An orange cover, the app's real dashboard symbols, booklet-style section openers |
| Jess: "more interesting to read and not just a bunch of words" | Approved: tiles, a tap-through phone, a symbol grid, a road timeline | Version 2: 5 interactions in place of walls of text |
| What's still unknown? (organizer, booklet, logo, usability, self-tests, AI model, Claude version, audience wording, next steps) | The organizer is built: "a cut-up Target case from their up and up collection, … lavender fabric from target and elastic mesh is the black part" | "Physical organizer" moved from Unknown to Verified |
| Should the Nov 1 usability results be added, citing the documentary and test kit? | "Yes"; also, today's test is "another self-test but my final test" | Nov 1 results became a Verified card; a "Final self-test (Dec 2)" card was added as next, labeled a self-test, not new participants |
| Should the design look more like the Dec 1 documentary and sizzle reel? Claude proposed six changes and asked first. | "Go with the blend, lavender cover, Inter, add overview-process" | Version 3: the lavender cover with the sticker and READY plate, Inter, title-card headings, date pills, a Production & Sources section |

## Still open (asked, not yet answered)

- Which AI model the live app uses on Vercel (`BEAR_MODEL`), or whether it's the default `claude-sonnet-5-5`
- ~~Whether a final logo has been chosen~~ Dec 4: the speech-bubble bear (bear-sticker-shadow), first made for the documentary
- ~~Whether the Claude artifact version has been rebuilt~~ Dec 4: kept behind on purpose as an early prototype example; no longer a teammate task
- ~~Whether to keep "designed mainly for women…" as the audience wording~~ Dec 4: changed to Jess's own wording from her Oct 11 creative brief, "women ages 18–40 with limited automotive experience"
- ~~Any changes to the first-week checklist~~ Dec 4: Jess added four tasks from her Nov 12 meeting and Nov 22 journal (testing the manual upload with a full manual, other AI models, shorter prompts, better links to each car's info)
## Version 4.2: the app's new logo in the demo (Dec 4, 2026)

Jess updated the app to the speech-bubble bear (`bear-with-me` @ bd0b39e, branch `claude/new-bear-icon`), merged into main on Dec 4 as `821d649` (app#16). The demo was rebuilt from main, and the version labels now say 821d649. The unit tests (18/18) and browser checks pass on it. Test results from Nov 29 still name 0c12663, where they ran: the change only swaps the bear and the app icons. The Nov 29 screenshots in the guide and infographic show the old bear, because that's how the app looked when they were taken.

## Version 4.1: the app's fonts (Dec 4, 2026)

Jess: "Can you match the font that was used for the app to the infographic, guide, html site and whatever else." Headings, labels and numbers changed from Inter to the app's Roboto Condensed (from `app/index.html`); body text was already the app's Figtree. The guide's handwritten Caveat captions also became Roboto Condensed. `index.html` already used both app fonts. The guide is still 19 pages, with the validation form on page 18.

## Version 4: the real app on the page, and the Nov 12 pivot (Dec 4, 2026)

Jess asked: "Could we put the interactive demo mode screen on the html site for someone to click on, on a phone?" She chose to replace the 5-screenshot tap-through with the real app. `source/build-app-demo.mjs` joins the app's `lights.js`, `safety.js` and `app.js` (main @ 0c12663) into `source/app-demo.html`, always in demo mode, and the overview shows it in a phone frame. It works offline, and nothing typed is sent anywhere. Jess also asked to note that on Nov 12 her instructor recommended focusing on the app, which is why the booklet and app don't always match (from her Nov 22 project journal). That's now near the top, on the history road and in the changelog.

- ~~The results of the final self-test~~ Added Dec 4 from Jess's Notion page "December 4: Final App Testing" (the test ran on Dec 4, not Dec 2 as first labeled)

## Checks

- All 5 interactions were tested in a browser at desktop and phone width after each version: the phone demo (now the real app: tested Dec 4 on a phone and a desktop, with the tire light, "I smell gas" and Start over; the page doesn't jump when the app scrolls), the status filter and expanding cards, the light lookup, the history road, and the checklist with its saved ticks and "You did it!".
- The file opens on its own, offline. Only the Google fonts need a connection, and it falls back to system fonts without one.
- No API keys, tester codes or personal data. The Nov 1 testers aren't named.
