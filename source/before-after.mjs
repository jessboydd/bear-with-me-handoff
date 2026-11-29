// Retrospective before/after for "Stop the bear's replies from being cut off" (e576455).
// Runs the real api/chat.js from BEFORE the fix (e576455~1) and from AFTER (current main)
// against a stubbed Anthropic API that reproduces the two failures seen on Nov 22:
//   cutoff: the reply runs out of room mid-sentence (stop_reason max_tokens, no URGENCY line)
//   empty:  thinking uses the whole limit, so no reply text comes back at all
// The handler's JSON is then shown in the real app (phone-sized browser) for screenshots.
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
const require = createRequire("/opt/node22/lib/node_modules/");
const { chromium, devices } = require("playwright");

const [BEFORE_DIR, AFTER_DIR, OUT] = process.argv.slice(2);
fs.mkdirSync(OUT, { recursive: true });
process.env.ANTHROPIC_API_KEY = "dummy-not-a-real-key";
delete process.env.BEAR_ACCESS_CODE;

const COMPLETE = "Okay, let's take this one step at a time. When it's safe, pull over somewhere off the road. Then check all four tires with your gauge and compare them with the sticker inside the driver's door.\nURGENCY: check\nTOPIC: Tire light came on\nLIGHT: tpms\nLOWER: none\nSUGGESTIONS: How do I use the gauge? | Where's my tire number?";
const CUT = "Okay, let's take this one step at a time. When it's safe, pull over somewhere off the road. Then check all four tires with your";
const CASES = {
  cutoff: [{ stop_reason: "max_tokens", text: CUT }, { stop_reason: "end_turn", text: COMPLETE }],
  empty: [{ stop_reason: "max_tokens", text: "" }, { stop_reason: "max_tokens", text: "" }]
};

async function run(dir, caseName) {
  const queue = [...CASES[caseName]];
  const calls = [];
  globalThis.fetch = async (url, init) => {
    const req = JSON.parse(init.body);
    calls.push({ max_tokens: req.max_tokens });
    const r = queue.shift() || { stop_reason: "end_turn", text: COMPLETE };
    return new Response(JSON.stringify({ stop_reason: r.stop_reason, content: [{ type: "thinking", thinking: "..." }, { type: "text", text: r.text }] }), { status: 200 });
  };
  const { default: handler } = await import(path.join(dir, "api/chat.js") + "?v=" + Math.random());
  let status, json;
  const res = { status(c) { status = c; return res; }, json(o) { json = o; return res; } };
  const origWarn = console.warn; console.warn = () => {};
  await handler({ method: "POST", headers: {}, body: { messages: [{ role: "user", content: "My tire pressure light just came on" }] } }, res);
  console.warn = origWarn;
  return { status, json, calls };
}

const results = {};
for (const c of Object.keys(CASES)) for (const [label, dir] of [["before", BEFORE_DIR], ["after", AFTER_DIR]])
  results[`${c}-${label}`] = await run(dir, c);
fs.writeFileSync(path.join(OUT, "before-after-results.json"), JSON.stringify(results, null, 2));
for (const [k, r] of Object.entries(results))
  console.log(k.padEnd(14), `calls=${r.calls.length} max_tokens=${r.calls.map(c => c.max_tokens)}`, `urgency="${r.json.urgency}"`, JSON.stringify(r.json.text).slice(0, 90));

// Show each reply in the current app so the screenshots show what the driver sees.
// The app itself is the same for both; only the server reply differs.
const browser = await chromium.launch();
for (const [k, r] of Object.entries(results)) {
  const ctx = await browser.newContext({ ...devices["iPhone 13"], serviceWorkers: "block" });
  const page = await ctx.newPage();
  await page.route("**/api/chat", route => route.request().method() === "GET"
    ? route.fulfill({ json: { needsCode: false, codeOk: true } })
    : route.fulfill({ json: r.json }));
  await page.goto("http://localhost:3000/app/");
  await page.fill("#desc", "My tire pressure light just came on");
  await page.click("#descForm button");
  await page.waitForFunction(() => !document.querySelector(".msg.think"));
  await page.waitForTimeout(500);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.screenshot({ path: path.join(OUT, `${k}.png`) });
  await ctx.close();
}
await browser.close();
console.log("screenshots saved to", OUT);
