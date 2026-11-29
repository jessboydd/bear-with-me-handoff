// Captures the guide's screenshots from the real running app (demo mode) and records
// where the parts the guide talks about are, so they can be marked with numbered callouts.
//   (in bear-with-me) npm run dev      then:   node source/guide-capture.cjs <out dir>
// Writes <out>/NN-name.png (raw, iPhone 13 at 3x) and <out>/boxes.json (CSS px).
const { chromium, devices } = require("playwright");
const fs = require("fs");
const path = require("path");
const OUT = process.argv[2] || "screenshots";
const BASE = process.env.BEAR_URL || "http://localhost:3000/app/";
fs.mkdirSync(OUT, { recursive: true });
const boxes = {};

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices["iPhone 13"], serviceWorkers: "block" });
  const p = await ctx.newPage();
  // Union of the boxes of every element matching the selector (viewport coordinates).
  const box = async (sel, nth) => {
    const loc = nth == null ? p.locator(sel) : p.locator(sel).nth(nth);
    const all = [];
    for (const h of await loc.elementHandles()) { const bb = await h.boundingBox(); if (bb && bb.height) all.push(bb); }
    if (!all.length) throw new Error("not found: " + sel);
    const x = Math.min(...all.map(r => r.x)), y = Math.min(...all.map(r => r.y));
    return { x, y, w: Math.max(...all.map(r => r.x + r.width)) - x, h: Math.max(...all.map(r => r.y + r.height)) - y };
  };
  const shot = async (name, marks) => {
    await p.waitForTimeout(500);
    const m = [];
    for (const [sel, nth] of marks) m.push(await box(sel, nth));
    boxes[name] = m;
    await p.screenshot({ path: path.join(OUT, name + ".png") });
    console.log("saved", name, m.length, "marks");
  };
  const top = () => p.evaluate(() => window.scrollTo(0, 0));
  const bottom = () => p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

  await p.goto(BASE + "?demo");
  await shot("01-home", [[".demo"], ["#snap, #up"], ["#desc"], ["#openCar"]]);

  await p.click("#openCar"); await p.waitForTimeout(300);
  const ins = await p.$$("input:visible");
  await ins[0].fill("2017 Toyota RAV4"); await ins[1].fill("35"); await ins[2].fill("35");
  await p.click("text=Inflator kit");
  await p.fill('input[placeholder="Number to call"]', "555-0100"); await p.click("text=Insurance");
  await top();
  await shot("02-car-numbers-filled", [["input:visible", 0], [".carsec", 2]]);

  await p.click("#home"); await p.waitForTimeout(300); await top();
  await shot("03-home-with-call-button", [["a.btn.call"]]);

  await p.click("summary"); await p.waitForTimeout(300);
  await p.locator("[data-pick=tpms]").evaluate(e => e.scrollIntoView({ block: "center" }));
  await shot("04-light-list", [["[data-pick=tpms]"]]);

  await p.click("[data-pick=tpms]"); await p.waitForTimeout(800); await top();
  await shot("05-tire-stop-and-check", [[".headrow .chip", 0], [".banner ol"], [".banner .callbtn"]]);

  await bottom();
  await shot("06-tire-bear-reply", [[".msg.bot", 0], [".quick"], ["#msg"]]);

  await p.fill("#msg", "I checked with my gauge. All four tires read 34 PSI.");
  await p.click("#chatForm .send");
  await p.waitForFunction(() => !document.querySelector(".msg.think")); await p.waitForTimeout(600);
  await bottom();
  await shot("07-after-reporting-readings", [[".msg.me", -1 + (await p.locator(".msg.me").count())], [".msg.bot", -1 + (await p.locator(".msg.bot").count())]]);

  await top();
  await shot("08-label-after-readings", [[".headrow .chip", 0]]);
  await ctx.close();

  // Troubleshooting: the app opened locally WITHOUT ?demo and without an API key.
  const ctx2 = await b.newContext({ ...devices["iPhone 13"], serviceWorkers: "block" });
  const p2 = await ctx2.newPage();
  await p2.goto(BASE);
  await p2.fill("#desc", "My tire pressure light just came on");
  await p2.click("#descForm button");
  await p2.waitForTimeout(1500);
  const err = p2.locator(".err").first();
  const has = await err.count();
  if (has) { await err.evaluate(e => e.scrollIntoView({ block: "center" })); await p2.waitForTimeout(300); }
  const bb = has ? await err.boundingBox() : null;
  boxes["09-trouble-no-demo"] = bb ? [{ x: bb.x, y: bb.y, w: bb.width, h: bb.height }] : [];
  await p2.screenshot({ path: path.join(OUT, "09-trouble-no-demo.png") });
  console.log("saved 09-trouble-no-demo", has ? "error text: " + (await err.textContent()) : "(no .err element found)");
  await ctx2.close();

  fs.writeFileSync(path.join(OUT, "boxes.json"), JSON.stringify(boxes, null, 1));
  await b.close();
})();
