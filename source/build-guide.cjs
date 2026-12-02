// Builds guide.html (self-contained: screenshots embedded) and guide.pdf from
// source/guide.template.html and the annotated screenshots in guide/images/.
//   node source/build-guide.cjs        (needs Playwright for the PDF)
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const IMG = path.join(ROOT, "guide", "images");
const ALT = {
  "01-home": "Ask the Bear home screen in demo mode, with the demo bar, Snap it and Upload buttons, the text box and the My car's numbers card marked 1 to 4",
  "02-car-numbers-filled": "My car's numbers screen with 2017 Toyota RAV4 and 35 PSI front and rear entered",
  "03-home-with-call-button": "Home screen with a red Call roadside help button under Snap it and Upload",
  "04-light-list": "Dashboard light list with the Low tire pressure tile, tagged Stop and check, marked",
  "05-tire-stop-and-check": "Low tire pressure chat with the Stop and check label, three check steps and a Call roadside help button",
  "06-tire-bear-reply": "The bear asks what the gauge readings say, with suggestion buttons and the reply box",
  "07-after-reporting-readings": "The driver's message saying all four tires read 34 PSI, and the bear's demo reply",
  "08-label-after-readings": "The label at the top still reads Stop and check",
  "node-1-home": "The nodejs.org home page with the green Get Node.js button marked 1",
  "node-2-download-windows": "The Node.js download page on Windows: the LTS version marked 1, the box of commands to skip marked 2, and the Windows Installer (.msi) button marked 3",
  "node-2-download-mac": "The Node.js download page on a Mac, with the macOS Installer (.pkg) button marked 3",
  "09-trouble-no-demo": "Home screen showing the red error: That didn't go through. Check your signal and try again."
};
let html = fs.readFileSync(path.join(__dirname, "guide.template.html"), "utf8");
html = html.replace(/\{\{img:([\w-]+)\}\}/g, (_, name) => {
  const b64 = fs.readFileSync(path.join(IMG, name + ".png")).toString("base64");
  return `<img src="data:image/png;base64,${b64}" alt="${ALT[name] || name}" loading="lazy">`;
});
// The app's own drawings (source/assets.json, from extract-assets.mjs).
const A = JSON.parse(fs.readFileSync(path.join(__dirname, "assets.json"), "utf8"));
const lights = Object.fromEntries(A.lights.map(l => [l.id, l]));
html = html.split("{{bear}}").join(A.bear.replace("<svg ", '<svg class="bear" '));
html = html.replace(/\{\{sym:(\w+)\}\}/g, (_, id) => {
  const l = lights[id]; if (!l) throw new Error("unknown light " + id);
  return `<span class="dash" style="color:${l.glow}" title="${l.name}">${l.symbol}</span>`;
});
html = html.replace(/\{\{shape:(\w+)\}\}/g, (_, k) => A.shapes[k].replace('fill="currentColor"', 'fill="#FFFFFF"'));
// Jess's brand elements (source/brand/), embedded so the file works on its own.
html = html.replace(/__BRAND_([\w-]+)__/g, (_, n) => {
  const f = fs.readdirSync(path.join(__dirname, "brand")).find(x => x.startsWith(n + "."));
  if (!f) throw new Error("missing brand file " + n);
  const mime = f.endsWith(".png") ? "image/png" : "image/jpeg";
  return `data:${mime};base64,` + fs.readFileSync(path.join(__dirname, "brand", f)).toString("base64");
});
if (/\{\{\w+[:}]/.test(html)) throw new Error("unfilled placeholder " + html.match(/\{\{[^}]+\}\}/)[0]);
fs.writeFileSync(path.join(ROOT, "guide.html"), html);
console.log("guide.html", (fs.statSync(path.join(ROOT, "guide.html")).size / 1e6).toFixed(1), "MB");

(async () => {
  const { chromium } = require("playwright");
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto("file://" + path.join(ROOT, "guide.html"));
  await p.evaluate(() => { document.querySelectorAll("img").forEach(i => i.loading = "eager"); return document.fonts.ready; });
  await p.waitForTimeout(1500);
  await p.pdf({ path: path.join(ROOT, "guide.pdf"), format: "Letter", printBackground: true, margin: { top: "0.5in", bottom: "0.5in", left: "0.5in", right: "0.5in" } });
  await b.close();
  console.log("guide.pdf written");
})();
