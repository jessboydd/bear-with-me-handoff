# Bear With Me: Project Handoff

Handoff materials for **Bear With Me: The Ready Kit** and its **Ask the Bear** app. They're written for a teammate taking over the project. This repo is the "Beyond the Build" final assignment: four parts (Visualize, Document, Showcase, Prove), 150 points.

The project itself lives in two other repos:

- [`jessboydd/bear-with-me`](https://github.com/jessboydd/bear-with-me): the Ask the Bear app (code, tests, QR codes)
- [`jessboydd/Founder-Documentary-Project-V2`](https://github.com/jessboydd/Founder-Documentary-Project-V2): the kit (brief, research, design system, booklet, test kit, build record)

Everything here describes the app at `bear-with-me` main @ `821d649` (Dec 4, 2026). The Nov 29 checks ran on `0c12663` (Nov 22); the only change since is the new speech-bubble bear logo and app icons, and the unit tests (18/18) and browser checks pass on `821d649`.

## Start here

| Part | Deliverable | File | Status |
|---|---|---|---|
| 1 · Visualize | Infographic | [`infographic.svg`](infographic.svg) · [`infographic.png`](infographic.png) · how it was made and the sources for each label: [`infographic-process.md`](infographic-process.md) | Approved by Jess, Dec 2 (v3, in the style of her Dec 1 videos). One ⚠ row open: which AI model is live |
| 1 · Visualize | Interactive HTML overview | [`overview.html`](overview.html): download it and open it in a browser · text version for comparison: [`overview-text.md`](overview-text.md) · how it was made (the clarify-first questions): [`overview-process.md`](overview-process.md) | Approved by Jess, Dec 2 |
| 2 · Document | Getting-started guide | [`guide.pdf`](guide.pdf) · [`guide.html`](guide.html) (self-contained) | Done. Jess followed it on a Mac on Nov 29, 2026; her fixes to Step 1 (Node.js page) and Step 3 (one command per line) are in. Redesigned Dec 2, so Jess is re-signing the final version; the signed copy goes in the course submission, not this public repo |
| 3 · Showcase | 30–90 second video | `showcase.mp4` (in the submitted zip, 70.6 s) · Canva project: [https://canva.link/m48ngqxcfse41om](https://canva.link/m48ngqxcfse41om) · plan and timeline: [`video-plan.md`](video-plan.md) · 16:9 clips and overlays: [`video-clips-16x9/`](video-clips-16x9/) · source: [`source/video/`](source/video/README.md) | Done (Dec 5). Built by Jess in Canva from her footage, narration and the clips; kept off GitHub because it shows Jess on camera and names her testers |
| 4 · Prove | Test report | [`test-report.md`](test-report.md) | Draft |
| 4 · Prove | Changelog + update prompt | [`changelog.md`](changelog.md) · [`changelog-update-prompt.md`](changelog-update-prompt.md) | Draft. Every entry cites a commit or PR |
| All | Tool log | [`tool-log.md`](tool-log.md) | Drafted: 6 used, 4 investigated. Jess to fill in the Canva details |
| All | Reflection | [`reflection.md`](reflection.md) (299 words) · notes: [`reflection-notes.md`](reflection-notes.md) | Done (Dec 5) |
| All | Offline index and zip | [`index.html`](index.html) · [`submission-checklist.md`](submission-checklist.md) | Ready |

## Folders

```
screenshots/        Real app screenshots (Dec 4): tire-light walkthrough on the live app in demo mode (01–08), troubleshooting run locally without a key (09)
guide/images/       The same screenshots with numbered callouts, as used in the guide
evidence/
  app-flow/         Screenshots from bear-with-me's tests/app-flow.cjs (23/23 checks passed)
  before-after/     Reply cut-off fix: before vs. after, plus the raw server replies
  dec4-final-test/  Two of Jess's screenshots from her Dec 4 live-app test (oil light, blurry photo)
source/             Scripts and source files that made the screenshots, evidence and overview
```

## Rebuilding

These need Node 18+ and Playwright. Clone `bear-with-me` next to this repo and run `npm run dev` there first.

- Walkthrough screenshots and callout positions: `node source/guide-capture.cjs screenshots`, then `python3 source/annotate.py screenshots guide/images`
- Guide, after editing `source/guide.template.html`: `node source/build-guide.cjs` (writes `guide.html` and `guide.pdf`)
- Before/after evidence: see the header comment in `source/before-after.mjs`
- Overview, after editing `source/overview.template.html`: `node source/build-overview.mjs ../bear-with-me`
- The app demo inside the overview, after the app changes: `node source/build-app-demo.mjs ../bear-with-me`, then rebuild the overview

All screenshots use dummy data (a 2017 Toyota RAV4, roadside number 555-0100). There are no API keys or personal data in this repo.
