# Showcase video: how the clips are made

## Dec 4, 2026: the 16:9 product-workflow clips (current)

`video-clips-16x9/` holds the animation clips for the final showcase, built in Canva. The scene list, timeline and accuracy notes are in [`../../video-plan.md`](../../video-plan.md).

- `showcase-16x9.html`: every scene, 1920 × 1080. Each scene is a short list of timed elements (what appears, when, and how it moves), so wording and timing are easy to change.
- `render-showcase.cjs`: renders each scene frame by frame with Playwright, then ffmpeg encodes full-frame scenes to MP4 and overlays to transparent WebM and QuickTime Animation MOV, plus a preview MP4.
- `showcase-assets/`: the real assets the scenes use (booklet pages cropped from the v3 print proof, the QR code, the app's icons, the logo and READY plate, the live app's home screenshot).
- `record-app.cjs`: records the live app (demo mode): light list → Low tire pressure → STOP & CHECK → steps.

To rebuild:
```bash
node source/video/record-app.cjs rec
ffmpeg -ss 3.2 -i rec/app-tire-light.webm -vf fps=30 -q:v 2 rec/frames/%04d.jpg
node source/video/render-showcase.cjs rec/frames video-clips-16x9
```
Add scene names at the end to render only those. No audio is added to any clip.

## Dec 2, 2026: the earlier 9:16 draft


`showcase-draft.mp4` is a **reference draft** for building the real showcase video in Canva. It's watermarked "Draft · reference for Canva" and has no audio. The pieces in `video-clips/` are separate animations to drop into Canva.

**Style:** it matches Jess's Dec 1 Canva work, which Claude read through the Canva connector, along with her timeline screenshots, title cards and scrapbook README:
- **From the sizzle reel:** 9:16; the black opening with the glowing tire light and a question; lavender with the checker strip; Inter captions phrase by phrase; the bear sticker and READY plate; "A little more ready for the road ahead".
- **From the founder documentary:** lavender pills on the footage; title cards (a purple kicker, then words revealing on a torn white strip with the key words in purple); Production & Sources credits.
- **Elements:** Jess's own, from the Drive folder `BearWithMe_Canva_Scrapbook_Layers`: the READY plate, the bear sticker, torn paper, tape, the paper background, the phone frame and the arrow.

## Timeline (64 seconds, 1080 × 1920, 30 fps)

| Time | Scene | Footage (Drive) |
|---|---|---|
| 0–4.6 s | Opening: the glowing light, "What would you do if this light came on?" then "Would you know what to do next?" | none |
| 4.6–13.2 s | 1 · The problem | `Turning car on landscape shot.MOV`, `Tire light on dashboard.MOV` |
| 13.2–15 s | Title card: Meet the Ready Kit | none |
| 15–23.5 s | 2 · The kit | `Opening glove compartment vertical shot.MOV`, `unszipping case in car.MOV` |
| 23.5–25.3 s | Title card: Ask the Bear | none |
| 25.3–48.2 s | 3 · Ask the Bear | `Scanning QR Code on booklet vertical shot.mov`, then a **real recording of the app** (demo mode) |
| 48.2–50 s | Title card: Ready for Next Time | none |
| 50–54 s | 4 · The result | `Putting case back in glove compartment vertical shot 2.MOV` |
| 54–60 s | End card: 18/18 · 23/23 · 1 guide; the sticker, READY plate and tagline | none |
| 60–64 s | Production & Sources | none |

Every number on screen comes from `test-report.md` (Nov 29, 2026). The app recording is labeled "demo mode, sample answers".

## Clips for Canva (`video-clips/`)

| File | Length | Use |
|---|---|---|
| `v01-opener-glowing-light.mp4` | 4.6 s | The opening on black |
| `v02-title-card-meet-the-ready-kit.mp4` | 1.8 s | Title card |
| `v03-title-card-ask-the-bear.mp4` | 1.8 s | Title card |
| `v04-title-card-ready-for-next-time.mp4` | 1.8 s | Title card |
| `v05-sticker-ready-plate` | 2.9 s | The READY plate popping in, as an overlay |
| `v06-label-stop-and-check` | 4.2 s | The STOP & CHECK sticker and arrow, as an overlay |
| `v07-pill-real-app-demo` | 3.9 s | The "REAL APP: demo mode" pill, as an overlay |
| `v08-end-card.mp4` | 6 s | Stats, the sticker, the READY plate and the tagline |
| `v09-credits.mp4` | 4 s | Production & Sources |

The overlays (v05–v07) come in two versions: `.webm` with a transparent background, and `-on-lavender.mp4` for when transparency doesn't carry over into Canva.

## How to rebuild

1. **Footage:** download the clips above from the Drive folder "Bear With Me — Founder Documentary", and the elements from `BearWithMe_Canva_Scrapbook_Layers` into `<work>/el/`.
2. **Frames:** make 30 fps frame folders with ffmpeg (`seq/<name>/0001.jpg…`). Use `scale=608:1080` for vertical clips and `scale=1920:1080` for the landscape car-start clip.
3. **App recording:** with `npm run dev` running in `bear-with-me`, run `node source/video/record-app.cjs <work>/media`, then make frames at `scale=780:1328`.
4. **Render:** `node source/video/render.cjs <work> <out> --page compose-vertical.html --end 64`. Add `--only draft` or `--only <clip name>` to render just one.

All wording and timing is in `compose-vertical.html`. The earlier 16:9 version is `compose.html`.

**Tools:** Playwright 1.63.0 (recording the app and capturing frames), ffmpeg 6.1.1 (encoding), the Inter and Caveat fonts from Google Fonts.
