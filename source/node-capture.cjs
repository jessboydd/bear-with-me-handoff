// Screenshots of nodejs.org for Part 1, Step 1 of the guide, as seen from Windows and
// from a Mac (the site picks the installer from the browser's user agent).
//   node source/node-capture.cjs screenshots/nodejs
// Writes PNGs (1280x800 at 2x) and boxes.json (CSS px) for annotate.py with --scale 2.
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const OUT = process.argv[2] || "screenshots/nodejs";
fs.mkdirSync(OUT, { recursive: true });
const UA = {
  windows: { ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36", platform: "Win32" },
  mac: { ua: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36", platform: "MacIntel" }
};
const boxes = {};
(async () => {
  const b = await chromium.launch();
  for (const [os, u] of Object.entries(UA)) {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, userAgent: u.ua, locale: "en-US" });
    await ctx.addInitScript(p => Object.defineProperty(navigator, "platform", { get: () => p }), u.platform);
    const p = await ctx.newPage();
    const bb = async loc => { const r = await loc.boundingBox(); if (!r) throw new Error("no box"); return { x: r.x, y: r.y, w: r.width, h: r.height }; };

    if (os === "windows") {
      await p.goto("https://nodejs.org/en", { waitUntil: "domcontentloaded" });
      await p.waitForTimeout(4000);
      const get = p.locator("a:visible", { hasText: "Get Node.js" }).first();
      boxes["node-1-home"] = [await bb(get)];
      await p.screenshot({ path: path.join(OUT, "node-1-home.png") });
      console.log("home:", (await get.textContent()).trim());
    }

    await p.goto("https://nodejs.org/en/download", { waitUntil: "domcontentloaded" });
    await p.waitForTimeout(5000);
    await p.evaluate(() => window.scrollTo(0, 0));
    const version = p.locator('button[role="combobox"]:visible', { hasText: "LTS" }).first();
    const code = p.locator("pre:visible").first();
    const inst = p.locator("a:visible", { hasText: "Installer" }).first();
    boxes[`node-2-download-${os}`] = [await bb(version), await bb(code), await bb(inst)];
    console.log(os, "|", (await version.textContent()).trim(), "|", (await inst.textContent()).trim());
    await p.screenshot({ path: path.join(OUT, `node-2-download-${os}.png`) });
    await ctx.close();
  }
  fs.writeFileSync(path.join(OUT, "boxes.json"), JSON.stringify(boxes, null, 1));
  await b.close();
})();
