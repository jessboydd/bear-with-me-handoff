// Records real footage of the Ask the Bear app (demo mode) at phone size, for the
// showcase video: home -> light list -> Low tire pressure -> Stop & check -> the bear's question.
//   node source/video/record-app.cjs <out dir>                       (the live app, demo mode)
//   BEAR_URL=http://localhost:3000/app/ node source/video/record-app.cjs <out dir>   (a local copy)
const { chromium, devices } = require("playwright");
const fs = require("fs");
const path = require("path");
const OUT = process.argv[2] || "app-recording";
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch();
  // Video is recorded at the page's CSS size, so lay the page out at 2x with CSS zoom
  // (390 x 664 phone, drawn at 780 x 1328) to get a sharp recording.
  const ctx = await b.newContext({ userAgent: devices["iPhone 13"].userAgent, isMobile: true, hasTouch: true,
    viewport: { width: 780, height: 1328 }, deviceScaleFactor: 1, serviceWorkers: "block",
    recordVideo: { dir: OUT, size: { width: 780, height: 1328 } } });
  await ctx.addInitScript(() => document.addEventListener("DOMContentLoaded", () => { document.documentElement.style.zoom = "2"; }));
  const p = await ctx.newPage();
  const wait = ms => p.waitForTimeout(ms);
  const smooth = async (y, ms = 900) => { await p.evaluate(([y, ms]) => new Promise(r => {
    const s = window.scrollY, t0 = performance.now();
    const f = now => { const k = Math.min(1, (now - t0) / ms), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      window.scrollTo(0, s + (y - s) * e); k < 1 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); }), [y, ms]); };
  await p.goto((process.env.BEAR_URL || "https://bear-with-me-xi.vercel.app/app/") + "?demo");
  await wait(2200);                                   // home screen
  await p.click("summary");                           // open the light list
  await wait(500);
  const y = await p.locator("[data-pick=tpms]").evaluate(e => e.getBoundingClientRect().top + window.scrollY - 260);
  await smooth(y, 1400);
  await wait(1200);
  await p.click("[data-pick=tpms]");                  // pick Low tire pressure
  await wait(2600);                                   // Stop & check banner
  await smooth(99999, 1600);                          // down to the bear's question
  await wait(2200);
  await smooth(0, 1200);                              // back up to the label
  await wait(1500);
  const v = p.video();
  await ctx.close();
  const src = await v.path();
  fs.renameSync(src, path.join(OUT, "app-tire-light.webm"));
  await b.close();
  console.log("saved", path.join(OUT, "app-tire-light.webm"));
})();
