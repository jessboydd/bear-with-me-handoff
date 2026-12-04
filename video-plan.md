# Showcase video plan (Part 3): a product workflow demo

A scene-by-scene plan for building the showcase in **Canva**, plus the animation clips made for it. The video is a **workflow demonstration for a teammate**, not a trailer: one driver, one low tire pressure light, from the dashboard to the next safe step, using the kit, the booklet and the live app.

**Format:** landscape **1920 × 1080**, 30 fps, about **75 seconds** including a 6.5-second credits card. The clips are in [`video-clips-16x9/`](video-clips-16x9/). None of them has audio: add your ElevenLabs narration, music and sound effects in Canva.

**Timing:** the timings below are estimated from your script (about 2.6 words per second, with short pauses), because the narration audio wasn't available to analyze. Drop the narration into Canva first and nudge each clip to its line; every clip has some slack at the start or end. If you send the audio file, the clips can be retimed to it exactly: each scene's timings are numbers in `source/video/showcase-16x9.html`.

## What the assignment needs, and where this plan meets it

| Requirement | How |
|---|---|
| 30–90 s MP4, including credits | About 75 s |
| Audience, problem, workflow, result | Scene 2 names the audience; 1 the problem; 3–5 the workflow; 6 the result |
| At least 3 meaningful scenes | 7 scenes |
| Motion graphics or animated transitions | Every clip below is animated; the QR → app hand-off (SC04) is a transition |
| Authentic footage, screenshots or recordings | Your footage in scenes 1–3 and 6; a recording of the **live app** in demo mode in scene 5; real booklet pages from the v3 print proof |
| Readable captions or on-screen text | Every scene, inside the safe margins (120 px from the sides) |
| No overstated capabilities | Scene 5 is labelled "Real app · demo mode · sample answers" and carries "Use only when safely parked. Guidance, not a diagnosis." Only real app screens are shown |
| Reuse the infographic and guide | Scene 6 is the infographic's five-stop road; the guide's demo-mode recording method and screenshots are reused in scenes 4–5 |
| Editable source files | `source/video/showcase-16x9.html` (every scene), `source/video/render-showcase.cjs`, `source/video/showcase-assets/`, and your Canva project |

## What's reused, and from where

| Reused | From | Used in |
|---|---|---|
| The app's own tire-pressure symbol and glow colour | `app/app.js` (via `source/assets.json`), as in the infographic and overview | SC01, SC06 |
| Your bear logo (`bear-sticker-shadow`) and the READY plate | Your Canva scrapbook layers (`source/brand/`) | SC02, SC07 |
| Lavender, orange, cream and ink; checker strips; Roboto Condensed and Figtree | The design system, as in the overview, guide and infographic | All |
| The booklet's real cover and pages 8 and 14 | Booklet print proof v3 (`03-design/guidebook/…4x5-v3-spreads.pdf`) | SC02b, SC03b, SC06, SC06b |
| The booklet's real QR code | `qr/qr-live-app.svg` in the app repo | SC04, SC06 |
| The app's real icons (camera, send) and button names | `app/app.js` | SC04 |
| The real home screen | The guide's screenshot 1 (live app, Dec 4) | SC02b, SC04, SC06 |
| A recording of the live app: list → Low tire pressure → STOP & CHECK → steps | `source/video/record-app.cjs`, re-run on Dec 4 against `bear-with-me-xi.vercel.app` in demo mode | SC05; also as `REC-live-app-demo-low-tire-light.mp4` |
| The five-stop driver's road | The infographic, Part 1 | SC06 |
| "A light comes on. Now what?" opening on black | Your sizzle reel's opening | SC01 |
| Kicker + headline title cards, lavender pills | Your documentary's title cards and pills | SC02, SC03, SC05 |

**Not reused:** the Dec 2 clips in `video-clips/` (v01–v09). They're vertical 9:16, use Inter, and show the old screenshots, so the 16:9 clips above replace them. They stay in the repo as the earlier draft.

## Scene by scene

Times are positions in your Canva timeline.

| Time | Scene and narration | Clip(s) to place | Your footage (Drive) | On-screen text | Transition |
|---|---|---|---|---|---|
| **0:00–0:09** | **1 · A light comes on.** "A warning light comes on in your car. You might know what it means, but would you know what to do next?" | `SC01-light-comes-on.mp4` (9 s), **or** your dashboard footage with `SC01-overlay-text` on top | Optional: `Tire light on dashboard.MOV`, `Turning car on landscape shot.MOV` (+ your ignition sound) | "A light comes on." · "Now what?" | Cut on the flicker |
| **0:09–0:12** | **2 · Meet Bear With Me.** "Bear With Me was designed for drivers who aren't quite sure where to start." | `SC02-title-meet-bear-with-me.mp4` (3 s) | none | "Meet Bear With Me" · "For drivers who aren't quite sure where to start." | Logo pop |
| **0:12–0:21.5** | "The Ready Kit combines practical tools, an illustrated guidebook and a little extra help from Ask the Bear." | Your kit footage with `SC02-overlay-three-parts` on top (9.5 s), **or** `SC02b-three-parts-board.mp4` | `unszipping case in car.MOV`, `Jess opening case - Nov 1.mov` | 1 The Ready Kit · 2 Illustrated guidebook · 3 Ask the Bear | Labels pop in on each name |
| **0:21.5–0:31** | **3 · Finding guidance.** "Let's say your low tire pressure light comes on. Once you're safely parked, look it up in the booklet, even without an internet connection." | Your booklet footage with `SC03-overlay-guidance-offline` (9.5 s); optionally cut to `SC03b-booklet-page-low-tire.mp4` (6 s) for "look it up" | `Jess reading booklet - Nov 1.mov`, `Jess Showing Booklet Snippet - Nov 1.mov` | "Once you're safely parked" · "Guidance, even offline." | Lower third slides up |
| **0:31–0:33** | **4 · A little extra help.** "Need a little more help? Scan the QR code…" | none | `Scanning QR Code on booklet vertical shot.mov` | none | Cut |
| **0:33–0:41** | "…to open Ask the Bear. Snap a photo, type a question or select a dashboard light." | `SC04-qr-to-ask-the-bear.mp4` (8 s) | none | "Three ways to ask": Snap · Type · Pick | QR card turns into the phone |
| **0:41–0:54** | **5 · The actual workflow.** "The app labels low tire pressure as Stop & Check and guides you through checking your tires with the gauge included in the kit." | `SC05-the-workflow-real-app.mp4` (13 s), **or** your own recording with `SC05-overlay-demo-pill` + `SC05-overlay-disclaimer` | Optional: your own screen recording of the live app | 1 Pick the light · 2 STOP & CHECK · 3 Check all four tires · "Use only when safely parked. Guidance, not a diagnosis." | Callouts slide in beside the phone, never over it |
| **0:54–1:02** | **6 · Bringing it together.** "Now you have a better idea of what to do next and when to ask for help." | `SC06-the-drivers-road.mp4` (8 s); optional `SC06b-booklet-check-it-gauge.mp4` (5 s) just before it, with your gauge footage | `Jess checking tire pressure - Nov 1.mov` | The five stops · "Know what to do next, and when to ask for help." | Road wipes in, stops pop in order |
| **1:02–1:08.5** | **7 · Closing.** "Bear With Me. A little more ready for the road ahead." | `SC07-closing.mp4` (6.5 s) | none | "Bear With Me." · "A little more ready for the road ahead." | READY plate drops in |
| **1:08.5–1:15** | **Credits** (yours, in Canva) | none | none | Production & Sources, like your documentary | Fade |

**Vertical footage:** most of your B-roll is 9:16. In a 16:9 frame, place it on the left or right half over a lavender background with a checker strip, the way SC03b and SC06b place the booklet pages, rather than stretching or blurring it.

**Room to breathe:** scene 5 holds the real app for 13 seconds, so the STOP & CHECK banner and its three steps stay readable after the narration line ends.

## Animation clips (`video-clips-16x9/`)

**Full-frame MP4s** (H.264, 1920 × 1080, 30 fps, no audio):

| # | File | Length | What it shows |
|---|---|---|---|
| 1 | `SC01-light-comes-on.mp4` | 9 s | The app's tire-pressure symbol flickers on and glows on a dark dash; "A light comes on." "Now what?" |
| 2 | `SC02-title-meet-bear-with-me.mp4` | 3 s | Logo pops in; "Meet Bear With Me" |
| 2b | `SC02b-three-parts-board.mp4` | 9.5 s | Alternative to footage: the kit, the real booklet cover and the real app home screen, in turn |
| 3b | `SC03b-booklet-page-low-tire.mp4` | 6 s | The real booklet p. 8, with the low tire pressure entry circled |
| 4 | `SC04-qr-to-ask-the-bear.mp4` | 8 s | The booklet's real QR code is scanned and becomes the app; Snap · Type · Pick |
| 5 | `SC05-the-workflow-real-app.mp4` | 13 s | The live-app recording in a phone frame, with three callouts, the demo-mode pill and the disclaimer |
| 6 | `SC06-the-drivers-road.mp4` | 8 s | The infographic's road: five stops in order |
| 6b | `SC06b-booklet-check-it-gauge.mp4` | 5 s | The real booklet p. 14, with the gauge steps circled |
| 7 | `SC07-closing.mp4` | 6.5 s | Logo, READY plate, "Bear With Me. A little more ready for the road ahead." |

**Transparent overlays,** each as `.webm` (VP9 with transparency) and `.mov` (QuickTime Animation, with transparency). If one format doesn't show as transparent after upload, try the other. A `preview-….mp4` of each shows it on a dark background.

| # | File | Length | Use over |
|---|---|---|---|
| 1 | `SC01-overlay-text` | 7 s | Your dashboard footage |
| 2 | `SC02-overlay-three-parts` | 9.5 s | Your kit footage: three labels along a dashed road |
| 3 | `SC03-overlay-guidance-offline` | 9.5 s | Your booklet footage |
| 5 | `SC05-overlay-demo-pill` | 13 s | Your own app recording: "Real app · demo mode · sample answers" |
| 5 | `SC05-overlay-disclaimer` | 13 s | Your own app recording: "Use only when safely parked. Guidance, not a diagnosis." |

**Reference timeline:** `ASSEMBLY-reference-timeline.mp4` (75 s, silent) puts the clips in the order and at the times above, with a dark placeholder wherever your own footage goes. Watch it next to your narration to check the pacing.

**Raw recording:** `REC-live-app-demo-low-tire-light.mp4`. The live app in demo mode, phone-sized (780 × 1328), about 15 s, with no overlays. Use it if you'd rather frame the app yourself.

## Accuracy notes

- **Booklet p. 8 says CHECK SOON; the app says STOP & CHECK.** That's real: the booklet wasn't updated after Nov 12, and the app takes the stricter advice. SC03b circles the page's own "Stop: pull over somewhere safe soon and check all four" box, so the two agree on what to do. The narration doesn't name the booklet's label, so nothing contradicts it.
- **The app recording is demo mode.** The STOP & CHECK banner and its steps are the app's own safety rules, so they're the same in live mode. The bear's chat reply below them is a demo sample, which is why the pill says "sample answers".
- **The gauge:** the app's step 2 says "Check all four tires with your gauge (booklet p. 14)", which matches the narration's "checking your tires with the gauge included in the kit".
- **Nothing on screen is generated:** every app screen is a real screenshot or recording, and every booklet image is the real print file.

## ⚠ GIFs from GIPHY: ask first

The `GIFS` folder has clips from **Saturday Night Live, Office Space, Cartoon Network, SoulPancake** and others, saved from GIPHY.

- **Citing the source isn't the same as having permission.** GIPHY lets you share and embed GIFs through GIPHY. The TV and film clips still belong to their studios, and GIPHY can't give you rights to them. Downloading them and editing them into your own video isn't covered by GIPHY's license.
- **Fair use might still apply.** A short, cited clip in a non-commercial class project is often protected in the US. So it isn't automatically wrong.
- **But the assignment says "Use owned or licensed assets",** and your instructor sets that rule. Your handoff repo is also public, so anything posted there leaves the classroom.

**Canva's GIPHY app (found Dec 2, 2026).** Canva has a GIPHY app that pulls GIFs straight into a design. That's a cleaner route than downloading them, and the GIF's source is clear. But Canva's own GIF pages say these GIFs are for **personal, non-commercial use only** and that you must follow **GIPHY's license terms**. A Bear With Me showcase could look like "promoting a product", so it's a gray area. The app also doesn't change who owns a TV or film clip. If you use it, pick GIPHY's own originals or stickers over clips from shows.

**What to do:** ask your instructor. If they say yes, cite each GIF on screen or in the end credits, and keep that version only in the Blackboard zip, not on GitHub. Otherwise, use Canva's built-in elements, which are licensed through Canva, or the Bear With Me animation clips in `video-clips/`, which are made only from your own brand.

Fine to use: your own footage, Canva's built-in elements and music, your brand files, the clips in `video-clips/`, and narration you generated with ElevenLabs, under its terms.

## Accuracy checklist before exporting

- [ ] Every caption matches what the app actually does. For example, the bear never says the car is safe to drive.
- [ ] The app screens are the current live app (new bear logo), labelled demo mode where they are.
- [ ] Anything AI-generated (the narration) is credited in the credits card.
- [ ] Length is 30–90 seconds; exported as MP4.

## After exporting

1. Save it as `showcase.mp4`. It goes in the Blackboard zip. If it's under 100 MB, it can also go in this repo.
2. Copy the Canva view link into `tool-log.md` (tool 7) and the README.
3. Note in `tool-log.md` (tool 7) one thing you changed by hand when assembling it in Canva.
