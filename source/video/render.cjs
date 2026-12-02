// Renders a showcase draft and its stand-alone animation clips, frame by frame, from a
// compose page. The page defines its size (window.SIZE) and clips (window.EXPORTS).
//   node source/video/render.cjs <work dir> <out dir> [--page compose-vertical.html] [--only draft|<clip>] [--end 64]
// <work dir> holds seq/<clip>/NNNN.jpg (footage frames) and el/ (Jess's Canva scrapbook elements).
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const [WORK, OUT] = process.argv.slice(2);
const arg = (k, d) => process.argv.includes(k) ? process.argv[process.argv.indexOf(k) + 1] : d;
const PAGE = arg("--page", "compose-vertical.html");
const only = arg("--only", null);
const END = +arg("--end", 64);
const HERE = __dirname;
const A = JSON.parse(fs.readFileSync(path.join(HERE, "..", "assets.json"), "utf8"));
const seq = {};
for (const d of fs.readdirSync(path.join(WORK, "seq"))) seq[d] = { dir: "file://" + path.join(WORK, "seq", d), n: fs.readdirSync(path.join(WORK, "seq", d)).length };
const html = fs.readFileSync(path.join(HERE, PAGE), "utf8")
  .replace("__ASSETS__", JSON.stringify(A).replace(/</g, "\\u003c")).replace("__SEQ__", JSON.stringify(seq))
  .split("__EL__").join("file://" + path.join(WORK, "el"));
const built = path.join(WORK, PAGE.replace(".html", ".built.html"));
fs.writeFileSync(built, html);
fs.mkdirSync(OUT, { recursive: true });
const ff = args => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });

async function open() {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto("file://" + built);
  const size = await p.evaluate(() => window.SIZE || { w: 1920, h: 1080 });
  await p.setViewportSize({ width: size.w, height: size.h });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(800);
  return { b, p, size };
}

async function render(name, t0, t1, opts) {
  const frames = path.join(WORK, "frames-" + name);
  fs.rmSync(frames, { recursive: true, force: true }); fs.mkdirSync(frames);
  const { b, p, size } = await open();
  await p.evaluate(o => window.configure(o), opts);
  const n = Math.round((t1 - t0) * 30), ext = opts.transparent ? "png" : "jpg";
  for (let i = 0; i < n; i++) {
    await p.evaluate(t => window.setTime(t), t0 + i / 30);
    await p.screenshot({ path: path.join(frames, String(i + 1).padStart(5, "0") + "." + ext), type: opts.transparent ? "png" : "jpeg",
      quality: opts.transparent ? undefined : 92, omitBackground: !!opts.transparent });
    if (i % 300 === 0) console.log(name, i, "/", n);
  }
  await b.close();
  const input = ["-framerate", "30", "-i", path.join(frames, "%05d." + ext)];
  if (opts.transparent) {
    ff([...input, "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "0", "-crf", "30", path.join(OUT, name + ".webm")]);
    ff(["-f", "lavfi", "-i", `color=c=0xB997F8:s=${size.w}x${size.h}:r=30:d=${(t1 - t0).toFixed(2)}`, ...input,
        "-filter_complex", "[0][1]overlay=shortest=1", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", path.join(OUT, name + "-on-lavender.mp4")]);
  } else {
    ff([...input, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "19", "-movflags", "+faststart", path.join(OUT, name + ".mp4")]);
  }
  fs.rmSync(frames, { recursive: true, force: true });
  console.log("done", name);
}

(async () => {
  const { b, p } = await open();
  const EXPORTS = await p.evaluate(() => window.EXPORTS || {});
  await b.close();
  if (!only || only === "draft") await render("showcase-draft", 0, END, { watermark: true });
  for (const [name, c] of Object.entries(EXPORTS)) {
    if (only && only !== name) continue;
    if (only === "draft") break;
    await render(name, c[0], c[1], { only: c[2], transparent: c[3], watermark: false });
  }
})();
