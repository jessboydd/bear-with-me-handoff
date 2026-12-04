// Renders the 16:9 showcase scenes in showcase-16x9.html to MP4 (full-frame) and to transparent
// WebM + QuickTime Animation MOV (overlays), plus a preview MP4 of each overlay on lavender. No audio.
//   node source/video/render-showcase.cjs <recording frames dir> <out dir> [clip ...]
// <recording frames dir>: JPG frames (0001.jpg ...) of the live app recording, from record-app.cjs:
//   ffmpeg -ss 3.2 -i app-tire-light.webm -vf fps=30 -q:v 2 frames/%04d.jpg
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const [RECDIR, OUT, ...ONLY] = process.argv.slice(2);
const HERE = __dirname, ROOT = path.join(HERE, "..", "..");
const assets = JSON.parse(fs.readFileSync(path.join(HERE, "..", "assets.json"), "utf8"));
const icons = JSON.parse(fs.readFileSync(path.join(HERE, "showcase-assets", "app-icons.json"), "utf8"));
const rec = { dir: "file://" + path.resolve(RECDIR), n: fs.readdirSync(RECDIR).filter(f => f.endsWith(".jpg")).length };
const page = fs.readFileSync(path.join(HERE, "showcase-16x9.html"), "utf8")
  .replace("__ASSETS__", JSON.stringify({ lights: assets.lights, shapes: assets.shapes }).replace(/</g, "\\u003c"))
  .replace("__ICONS__", JSON.stringify(icons).replace(/</g, "\\u003c"))
  .replace("__REC__", JSON.stringify(rec)).split("__A__").join("file://" + path.join(HERE, "showcase-assets"));
const WORK = path.resolve(OUT, ".work"); fs.mkdirSync(WORK, { recursive: true });
const built = path.join(WORK, "showcase.built.html"); fs.writeFileSync(built, page);
const ff = a => execFileSync("ffmpeg", ["-v", "error", "-y", ...a], { stdio: "inherit" });
// Full-frame scenes and transparent overlays (overlays have no background).
const CLIPS = { "SC01-light-comes-on": 0, "SC01-overlay-text": 1, "SC02-title-meet-bear-with-me": 0, "SC02-overlay-three-parts": 1,
  "SC02b-three-parts-board": 0, "SC03-overlay-guidance-offline": 1, "SC03b-booklet-page-low-tire": 0, "SC04-qr-to-ask-the-bear": 0,
  "SC05-the-workflow-real-app": 0, "SC05-overlay-disclaimer": 1, "SC05-overlay-demo-pill": 1, "SC06-the-drivers-road": 0,
  "SC06b-booklet-check-it-gauge": 0, "SC07-closing": 0 };
(async () => {
  const b = await chromium.launch();
  for (const [name, transparent] of Object.entries(CLIPS)) {
    if (ONLY.length && !ONLY.includes(name)) continue;
    const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
    await p.goto("file://" + built + "?clip=" + name);
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(700);
    const dur = await p.evaluate(() => window.DUR), n = Math.round(dur * 30);
    const fr = path.join(WORK, name); fs.rmSync(fr, { recursive: true, force: true }); fs.mkdirSync(fr);
    const ext = transparent ? "png" : "jpg";
    for (let i = 0; i < n; i++) {
      await p.evaluate(t => window.setTime(t), i / 30);
      await p.screenshot({ path: path.join(fr, String(i + 1).padStart(5, "0") + "." + ext), type: transparent ? "png" : "jpeg", quality: transparent ? undefined : 93, omitBackground: !!transparent });
    }
    await p.close();
    const inp = ["-framerate", "30", "-i", path.join(fr, "%05d." + ext)];
    if (transparent) {
      ff([...inp, "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "0", "-crf", "28", "-auto-alt-ref", "0", path.join(OUT, name + ".webm")]);
      ff([...inp, "-c:v", "qtrle", "-pix_fmt", "argb", path.join(OUT, name + ".mov")]);  // QuickTime Animation: transparent, far smaller than ProRes for flat graphics
      ff(["-f", "lavfi", "-i", `color=c=0x4A3F5C:s=1920x1080:r=30:d=${dur}`, ...inp, "-filter_complex", "[0][1]overlay=shortest=1", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "22", path.join(OUT, "preview-" + name + ".mp4")]);
    } else {
      ff([...inp, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-movflags", "+faststart", path.join(OUT, name + ".mp4")]);
    }
    fs.rmSync(fr, { recursive: true, force: true });
    console.log("done", name, dur + "s");
  }
  await b.close();
  fs.rmSync(WORK, { recursive: true, force: true });
})().catch(e => { console.error(e); process.exit(1); });
