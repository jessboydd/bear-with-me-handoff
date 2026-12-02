// Renders the showcase draft (and stand-alone animation clips) frame by frame from compose.html.
//   node source/video/render.cjs <work dir with seq/> <out dir> [--only clipname]
// Needs Playwright and ffmpeg. Frames come from seq/<clip>/NNNN.jpg (made with ffmpeg from the
// Drive footage and the app recording; see source/video/README.md).
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const [WORK, OUT] = process.argv.slice(2);
const only = process.argv.includes("--only") ? process.argv[process.argv.indexOf("--only") + 1] : null;
const HERE = __dirname;
const A = JSON.parse(fs.readFileSync(path.join(HERE, "..", "assets.json"), "utf8"));
const seq = {};
for (const d of fs.readdirSync(path.join(WORK, "seq"))) seq[d] = { dir: "file://" + path.join(WORK, "seq", d), n: fs.readdirSync(path.join(WORK, "seq", d)).length };
const html = fs.readFileSync(path.join(HERE, "compose.html"), "utf8")
  .replace("__ASSETS__", JSON.stringify(A).replace(/</g, "\\u003c")).replace("__SEQ__", JSON.stringify(seq));
const page_ = path.join(WORK, "compose.built.html");
fs.writeFileSync(page_, html);
fs.mkdirSync(OUT, { recursive: true });

// Stand-alone animation clips for Canva: [name, start, end, layer ids, transparent?]
const CLIPS = {
  "01-opener-life-happens": [0, 2.8, ["op-check1", "op-check2", "op-kick", "op-h", "op-h2", "op-bear"], false, "#FF7044"],
  "02-a-light-comes-on": [7.0, 11.4, ["s1-h", "s1-now", "s1-sym"], true],
  "03-title-the-ready-kit": [11.8, 16.0, ["s2-band", "s2-sub"], true],
  "04-steps-1-2-3": [20.9, 28.0, ["s3-1"], true],
  "05-steps-2-3-and-label": [28.9, 40.0, ["s3-2", "s3-3", "s3-chip", "s3-ask"], true],
  "06-checker-wipe": [11.0, 11.8, ["wipe"], true],
  "07-end-card": [47.9, 56, ["s4-t1", "s4-t2", "s4-t3", "s4-end", "s4-fine", "s4-check"], false, "#B997F8"],
};

async function render(name, t0, t1, opts, bgColor) {
  const frames = path.join(WORK, "frames-" + name);
  fs.rmSync(frames, { recursive: true, force: true }); fs.mkdirSync(frames);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto("file://" + page_);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(800);
  await p.evaluate(o => window.configure(o), opts);
  if (bgColor) await p.evaluate(c => { document.body.style.background = c; }, bgColor);
  const n = Math.round((t1 - t0) * 30);
  for (let i = 0; i < n; i++) {
    await p.evaluate(t => window.setTime(t), t0 + i / 30);
    await p.screenshot({ path: path.join(frames, String(i + 1).padStart(5, "0") + (opts.transparent ? ".png" : ".jpg")),
      type: opts.transparent ? "png" : "jpeg", quality: opts.transparent ? undefined : 92, omitBackground: !!opts.transparent });
    if (i % 300 === 0) console.log(name, i, "/", n);
  }
  await b.close();
  const ff = (args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });
  if (opts.transparent) {
    ff(["-framerate", "30", "-i", path.join(frames, "%05d.png"), "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "0", "-crf", "30", path.join(OUT, name + ".webm")]);
    ff(["-framerate", "30", "-i", path.join(frames, "%05d.png"), "-c:v", "prores_ks", "-profile:v", "4444", "-pix_fmt", "yuva444p10le", path.join(OUT, name + ".mov")]);
    // preview on the brand lavender, for clips that don't keep transparency
    ff(["-f", "lavfi", "-i", `color=c=0xB997F8:s=1920x1080:r=30:d=${(t1 - t0).toFixed(2)}`, "-framerate", "30", "-i", path.join(frames, "%05d.png"),
        "-filter_complex", "[0][1]overlay=shortest=1", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", path.join(OUT, name + "-on-lavender.mp4")]);
  } else {
    ff(["-framerate", "30", "-i", path.join(frames, "%05d.jpg"), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "19", "-movflags", "+faststart", path.join(OUT, name + ".mp4")]);
  }
  fs.rmSync(frames, { recursive: true, force: true });
  console.log("done", name);
}

(async () => {
  if (only && only !== "draft") { const c = CLIPS[only]; await render(only, c[0], c[1], { only: c[2], transparent: c[3], watermark: false }, c[4]); return; }
  if (only === "draft" || !only) await render("showcase-draft", 0, 56, { watermark: true });
  if (!only) for (const [name, c] of Object.entries(CLIPS)) await render(name, c[0], c[1], { only: c[2], transparent: c[3], watermark: false }, c[4]);
})();
