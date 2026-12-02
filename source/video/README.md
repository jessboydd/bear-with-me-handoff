# Showcase draft video: how it's made

`showcase-draft.mp4` is a **reference draft** for building the real showcase video in Canva. It's watermarked "Draft · reference for Canva". The animation clips are separate files for dropping into Canva.

## What's in it (56 seconds, 1920 × 1080, 30 fps, no audio)

| Time | Scene | Footage | Graphics |
|---|---|---|---|
| 0–2.8 s | Opener | none | Orange cover, "Life happens. Let's figure it out.", the waving bear, checker strips |
| 2.8–11.4 s | **1 · The problem** | `Turning car on landscape shot.MOV`, `Tire light on dashboard.MOV` | "You start the car…", "A light comes on." "Now what?", the app's tire-pressure symbol glowing |
| 11.4–20.4 s | **2 · The kit** | `Opening glove compartment vertical shot.MOV`, `unszipping case in car.MOV` | "Meet the kit: Bear With Me, The Ready Kit"; "Organizer. Tools. A pocket booklet." |
| 20.4–43.6 s | **3 · Ask the Bear** | `Scanning QR Code on booklet vertical shot.mov`, then a **real recording of the app** (demo mode) | Steps 1–2–3, the STOP & CHECK label, "Real app, demo mode: sample answers" |
| 43.6–56 s | **4 · The result** | `Putting case back in glove compartment vertical shot 2.MOV` | "Ready for next time."; 18/18 and 23/23 tiles; "1 guide checked step by step on a real Mac"; the end card |

Checker-flag wipes mark the cuts at 11.4, 20.4 and 47.6 seconds.

**Every claim on screen** comes from `test-report.md` (Nov 29, 2026) or the app itself. The app recording is labeled as demo mode.

## Animation clips for Canva (`clips/`)

| File | Length | Use |
|---|---|---|
| `01-opener-life-happens.mp4` | 2.8 s | The opening title, on orange |
| `02-a-light-comes-on` | 4.4 s | Overlay for the dashboard scene |
| `03-title-the-ready-kit` | 4.2 s | Lower-third title for the kit scene |
| `04-steps-1-2-3` | 7.1 s | Step 1 reveal: scan the QR |
| `05-steps-2-3-and-label` | 11.1 s | Steps 2 and 3 plus the STOP & CHECK label pop |
| `06-checker-wipe` | 0.8 s | Transition between scenes |
| `07-end-card.mp4` | 8.1 s | Stats and the closing tagline, on lavender |

The overlays (02–06) come in three versions:
- **`.webm`**: transparent background (VP9 with alpha).
- **`.mov`**: transparent background (ProRes 4444). It's a large file.
- **`-on-lavender.mp4`**: on the brand lavender, for when transparency doesn't carry over.

Canva's support for transparent video can vary, so try the `.webm` first and fall back to the `.mp4`. All the clips use only Bear With Me's own brand assets (the bear, the app's symbols, the brand colors and fonts), so they're yours to use.

## How to rebuild

1. Footage: download the clips above from the Drive folder "Bear With Me — Founder Documentary".
2. Make 30 fps frame folders with `ffmpeg` (`seq/<name>/0001.jpg…`). Vertical clips use `-vf "fps=30,scale=608:1080"`.
3. App recording: with `npm run dev` running in `bear-with-me`, run `node source/video/record-app.cjs <work>/media`, then make frames at `scale=780:1328`.
4. Render: `node source/video/render.cjs <work> <out>`. Add `--only draft` or `--only <clip name>` to render just one.

`compose.html` holds the whole timeline (clips, text and timings), so edits to wording or timing go there.

Tools: Playwright 1.63.0 (frame capture), ffmpeg 6.1.1 (encoding), with the fonts from Google Fonts.
