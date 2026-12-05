# Tool log

The assignment asks for at least three tools investigated and at least two used. For each tool: its source and version, what was installed or turned on, what it was used for, the evidence, the human correction, and how useful it was.

**Summary:** 10 tools used across the project (7 in this handoff, plus ChatGPT, ElevenLabs and HyperFrames from Jess's earlier work), and 4 investigated in this session without being used.

## Used

### 1. Claude Code (Anthropic), a coding agent in a cloud session
- **Source and version:** Claude Code on the web (claude.ai/code). The model was an Anthropic Claude model; the session reports the exact model ID.
- **Installed or turned on:** nothing to install. The two project repos were added to the session.
- **Tasks:** read both repos; ran the app and its tests; wrote the test report, changelog, infographic, overview and guide; recreated the reply cut-off bug for the before/after evidence.
- **Evidence:** every file in this repo. Its history (`git log`) shows each step, with a "Co-Authored-By: Claude" line on each commit.
- **Human corrections (Jess):**
  - The audience is a teammate, and the focus is the app.
  - The guide's setup was too technical: download as a ZIP and show how to open a terminal.
  - The Node.js page looked different from the guide, so screenshots of the real page were added.
  - "cd: too many arguments" led to the "one command per line" fix.
  - The first designs didn't match the brand, and the second round asked for fewer words and more visuals.
  - The signed guide stays out of the public repo.
- **Claude's own errors, caught and fixed:**
  - The overview claimed the handoff included a video that didn't exist yet.
  - A troubleshooting row said "Not found"; the page actually redirects to the live app.
  - Annotation rings were in the wrong places on two screenshots.
  - The infographic's bear vanished into the header.
  - The infographic said "16 lights", while the booklet says 15 plus the triangle.
- **Usefulness:** high for building and checking things. Every claim still needed Jess's review: Claude can't see her car, her kit, or what happened in sessions that aren't recorded.

### 2. Playwright with Chromium (browser automation)
- **Source and version:** Microsoft Playwright 1.63.0, already installed in the cloud session; Node.js v22.23.5.
- **Installed or turned on:** nothing; the session already had it.
- **Tasks:**
  - operated the real app in a phone-sized browser, iPhone 13 size (assignment: "use an AI agent to operate the running app");
  - took all of the guide's screenshots;
  - ran the app's own `tests/app-flow.cjs` (23/23);
  - recreated the before/after for the reply fix;
  - tested every interaction on the overview;
  - printed the guide to PDF;
  - took screenshots of nodejs.org as a Windows and a Mac computer.
- **Evidence:** `screenshots/`, `evidence/`, `source/guide-capture.cjs`, `source/node-capture.cjs`, `source/before-after.mjs`
- **Human correction:** automation passed every step, but Jess's real run still found two problems: the changed Node.js page and the one-line command mix-up. Automated checks can't replace a person following the steps.
- **Usefulness:** high. Real screenshots on demand, repeatable checks, and evidence that isn't a mockup.

### 3. Git and GitHub
- **Source and version:** git 2.43.0 and github.com. The `gh` command-line tool was in the session, but its login token was invalid.
- **Installed or turned on:** Jess created the `bear-with-me-handoff` repo on github.com herself, because the session couldn't. She then approved write access for the session.
- **Tasks:** read the full history of both project repos for the changelog; saved every change to this repo; kept the redesign on a `restyle-preview` branch until Jess approved it.
- **Evidence:** [`changelog.md`](changelog.md), with 54 commit references, all checked to exist; this repo's history.
- **Human correction:** Jess chose to keep the work in its own repo instead of in the app's repo, and to keep her signed PDF out of it.
- **Usefulness:** high. A changelog built from Git can be checked line by line.

### 4. Python Pillow and Poppler (image and PDF tools)
- **Source and version:** Pillow 13.0.0 and poppler-utils `pdftoppm` 24.02.0, both already in the session.
- **Tasks:** drew the numbered orange callouts on screenshots (`source/annotate.py`); made review images of PDF pages to check the layout before sharing.
- **Human correction:** three callouts were in the wrong places on the first pass (the Car section instead of Tire pressure, a label ring that took in the Demo tag, and an error message off-screen). They were caught in review and fixed.
- **Usefulness:** medium. Small tools, but they turned plain screenshots into annotated instructions.

### 5. Google Drive connector
- **Source:** the Google Drive connector in Claude, connected to Jess's account.
- **Tasks:** found the documentary footage, B-roll, title cards and Canva assets for planning the showcase video ([`video-plan.md`](video-plan.md)), without downloading the large files.
- **Usefulness:** high for planning. It turned "the footage is in the Drive folder" into a shot list with real file names.

### 6. ffmpeg, with Playwright, for the showcase video's animations
- **Source and version:** ffmpeg 6.1.1, already installed in the cloud session; Playwright 1.63.0 captured the frames.
- **Tasks:** built a 64-second vertical **reference draft** of the showcase video in the style of Jess's Dec 1 sizzle reel and documentary, plus 9 animation clips for Canva. (A first 16:9 version was replaced after Jess asked for her Canva style.) To make it, Claude:
  - cut 6 of Jess's real B-roll clips from Drive (iPhone HEVC, rotated to vertical);
  - recorded the real app with Playwright;
  - drew the titles and animations as a web page, captured frame by frame, and encoded them to MP4, plus transparent WebM and ProRes for the overlays.
- **Evidence:** `showcase-draft.mp4`, `video-clips/`, `source/video/` (`compose.html`, `render.cjs`, `record-app.cjs`, README)
- **Human correction:** Jess built the final video in Canva herself. In her words, she "cut in my own footage, added the ElevenLabs narration, captions and music, and adjusted clip timing," and "clipped some of the videos that Claude provided" for the animations and transitions. Claude's own fixes:
  - the first app recording filled only a quarter of the frame, so it was re-recorded at 2× zoom;
  - the orange step circles first rendered without their numbers;
  - two Drive clips were over the connector's 10 MB limit, so the app scene uses Claude's own app recording instead.
- **Usefulness:** good for a timed, on-brand reference. Canva is easier for the final edit, music and fine-tuning.

- **Dec 4, 2026: the 16:9 showcase clips.** For Jess's product-workflow showcase, Claude made 9 full-frame scenes and 5 transparent overlays (WebM and QuickTime Animation MOV) in `video-clips-16x9/`, from `source/video/showcase-16x9.html` and `render-showcase.cjs`. They reuse real assets only: the booklet's v3 print-proof pages, the real QR code, the app's own symbols and icons, Jess's logo and READY plate, and a new Playwright recording of the **live app** in demo mode. No narration, music or sound effects are in them; Jess adds those in Canva.
  - **Claude's own fixes:** highlight rings first circled the wrong lines on the booklet pages; the Snap/Type/Pick tiles overlapped and ran past the safe margin; the STOP & CHECK chip inherited the wrong font inside cards; the ProRes overlays were 27–74 MB each, so they were re-encoded as QuickTime Animation (5–14 MB).

### 7. Canva, with Canva Audio and the GIPHY app
- **Source and version:** Canva Pro (web).
- **Tasks so far:** Jess edited her Dec 1 founder documentary (Parts 1 and 2) and the 81-second sizzle reel in Canva: auto-captions, date pills, title cards, Canva Audio for music, GIPHY GIFs, and Canva stock images. Her credits say so. **Dec 4–5, 2026: the Part 3 showcase.** Jess assembled the final 70.6-second showcase in Canva from her own footage, her ElevenLabs narration, captions, music and the 16:9 clips in `video-clips-16x9/`, trimming those clips to fit. Exported as `showcase.mp4` (1280 × 720, in the submitted zip).
- **How Claude used it (Dec 2, 2026):** through the Canva connector, Claude searched Jess's designs and read the sizzle reel and both documentary parts (their text, captions, credits and first-frame thumbnails) to match their style. The connector can't play the video itself.
- **Evidence:** the Drive folder "Dec 1 Canva Timeline Representations Screenshots"; the showcase video in Canva: [https://canva.link/m48ngqxcfse41om](https://canva.link/m48ngqxcfse41om)
- **Human correction** (from Jess's Dec 1 project journal and AI Plan update in Notion):
  - She chose which of Claude's animations to keep and added more of her own footage, especially from participant testing, so the animations didn't "replace the evidence of what actually happened."
  - She edited the documentary as two Canva projects and combined them, made the sizzle reel vertical (9:16) and kept the documentary landscape.
  - She kept the Nov 22 results in both videos instead of presenting a final test she hadn't done yet, and checked that the results didn't make the app seem more reliable than it is.
- **Usefulness:** high for the final edit. In her words, she was "more familiar with it and felt like I could make changes more easily," with "more control over how everything came together." Rough cuts: documentary about 7:13, sizzle reel about 1:21 (Dec 1).

### 8. Tools Jess used earlier in the project (from her Dec 1 credits)
These are listed in the "Production & Sources" credits of her founder documentary and sizzle reel. Each human correction comes from Jess's Notion: her Dec 1 and Dec 4 AI Plan updates and her Dec 1 project journal.
- **ChatGPT:** brainstorming in October, illustrations, organizing observations from the Nov 22 self-tests, and the documentary's beat sheet and narration, plus a review of both rough cuts against the assignment (Nov 23–Dec 1). On Dec 4 it helped organize the test prompts and expected outcomes, simplify the workbook, evaluate Jess's screenshots against her six criteria, and summarize the results (the summary image on her "December 4: Final App Testing" page). The Dec 4 numbers in the infographic and overview come from her workbook and write-up, and they match that summary.
  - **Human correction:** Jess ran all ten trials herself on her phone and used criteria set before testing. She rewrote the narration several times "to sound like me," made sure results weren't shown as "more reliable or complete than [the app] actually is," and didn't keep adding evidence to the sizzle reel just because it was available.
- **ElevenLabs:** the AI narration for the documentary and sizzle reel, from Jess's own scripts (the Drive folder "ElevenLabs Narrations").
  - **Human correction:** Jess wrote and revised the scripts and decided how the story was told; she documented the tool so it's clear how the narration was made. Still to check: pacing and audio levels, and narration for the final test.
- **HyperFrames:** Jess first built the documentary and sizzle reel with Claude in HyperFrames, using the scrapbook layers made for it (`BearWithMe_Canva_Scrapbook_Layers/README.txt`, Nov 29). Her correction, from her Dec 1 checkpoint: early versions "felt more like animated presentations than a documentary or sizzle reel," and she found Canva more familiar for a project this size, so she moved to Canva and used more of her own footage. She kept selected Claude animations from it. Those projects aren't connected to this session; see tool 9.
  - **Human correction:** she chose which animations to keep and noticed that "just because AI could create an animation for something didn't necessarily mean an animation was the best way to communicate it."

## Investigated, not used

### 9. HyperFrames by HeyGen (in this session)
- **Source:** the HyperFrames connector (MCP) in this Claude session; the local skills at github.com/heygen-com/hyperframes.
- **What was checked (Dec 2, 2026):** the connector was turned on and answered; `list_projects` returned no projects. Its `compose` and `render_video` tools are disabled when used from Claude Code, which points users to the local skills instead (`npx skills add heygen-com/hyperframes`). It renders HTML-based compositions to MP4.
- **Why not used here:** Jess is editing the showcase video in Canva, where her assets already are. She had used HyperFrames earlier (tool 8).
- **Usefulness, as judged:** promising for code-built motion graphics; not needed so far.

### 10. Diagram Design (Cathryn Lavery)
- **Source and version:** github.com/cathrynlavery/diagram-design, commit `8a6398c` (Dec 1, 2026), MIT license. It installs with `npx skills add cathrynlavery/diagram-design` or as a Claude Code plugin.
- **What was checked:** the README and license. It's a skill that draws 54 kinds of diagram as one HTML and SVG file and can pull a brand's colors and fonts from a website.
- **Why not used:** the infographic needed the app's own symbols, screenshots and the booklet's QR code, so it was built with a short script (`source/build-infographic.py`) that reads them straight from the app. Nothing was installed.
- **Usefulness, as judged:** good for quick architecture or flow diagrams; worth trying for a future "how the app works" diagram.

### 11. Paper Reel (Haider Farooq)
- **Source and version:** github.com/haiderfarooq3/paper-reel, commit `9c5bc57` (Oct 27, 2026), MIT license.
- **What was checked:** the README, license and `package.json`. It makes 9:16 cut-paper explainer reels timed to a generated voice. It needs **macOS**, Node, ffmpeg, whisper.cpp and the Kokoro voice model.
- **Why not used:** it can't run in this Linux cloud session. Its look (a box mascot in hats, paper textures) would also clash with the Bear With Me brand and the bear. Nothing was installed.
- **Usefulness, as judged:** a fun storytelling style, but the wrong fit for this brand.

### 12. Remotion
- **Source:** remotion.dev, as suggested by the assignment.
- **What was checked:** considered for building the showcase video in code.
- **Why not used:** Jess prefers to edit the video in Canva.

## Safety notes
- Before anything was used, the repos and READMEs were read and their licenses checked (all MIT). Nothing from Diagram Design or Paper Reel was installed or run.
- No API key was ever pasted into a chat or a file. The before/after test used a fake key and a stubbed AI.
- All screenshots use dummy data: a 2017 Toyota RAV4, the roadside number 555-0100.
- Jess's signed guide is kept out of this public repo.
