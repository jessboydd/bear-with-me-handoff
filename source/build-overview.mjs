// Builds overview.html from overview.template.html. Everything is embedded, so the file
// opens on its own: the app's light facts and symbols (source/assets.json, made by
// extract-assets.mjs), the five phone screenshots in source/phone/, and the bear.
//   node source/extract-assets.mjs ../bear-with-me   (only when the app changes)
//   node source/build-overview.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const A = JSON.parse(fs.readFileSync(path.join(here, "assets.json"), "utf8"));
const js = v => JSON.stringify(v).replace(/</g, "\\u003c");
const SCREENS = ["01-home", "02-car-numbers-filled", "04-light-list", "05-tire-stop-and-check", "07-after-reporting-readings"]
  .map(n => "data:image/jpeg;base64," + fs.readFileSync(path.join(here, "phone", n + ".jpg")).toString("base64"));
const bear = A.bear.replace("<svg ", '<svg class="bear" ');
const bearLav = bear.replace(/fill="#231930"/g, 'fill="#B997F8"').replace(/fill="#F8F4FC"/g, 'fill="#231930"');
// The booklet cover's waving bear: the same bear plus a raised paw.
const coverBear = '<svg viewBox="0 0 300 260" aria-hidden="true"><g transform="translate(10 20)">' +
  A.bear.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "") + '</g><g transform="rotate(-18 262 190)">' +
  '<ellipse cx="262" cy="190" rx="30" ry="36" fill="#231930"/><ellipse cx="262" cy="200" rx="13" ry="11" fill="#F8F4FC"/>' +
  '<circle cx="247" cy="178" r="5.5" fill="#F8F4FC"/><circle cx="262" cy="172" r="5.5" fill="#F8F4FC"/><circle cx="277" cy="178" r="5.5" fill="#F8F4FC"/></g></svg>';
let html = fs.readFileSync(path.join(here, "overview.template.html"), "utf8");
const fill = { __LIGHTS__: js(A.lights), __SHAPES__: js(A.shapes), __SCREENS__: js(SCREENS),
  __COVER_BEAR__: coverBear, __BEAR_LAV__: bearLav, __BEAR__: bear };
for (const [k, v] of Object.entries(fill)) html = html.split(k).join(v);
// Jess's brand elements (source/brand/), embedded so the file works on its own.
html = html.replace(/__BRAND_([\w-]+)__/g, (_, n) => {
  const f = fs.readdirSync(path.join(here, "brand")).find(x => x.startsWith(n + "."));
  if (!f) throw new Error("missing brand file " + n);
  return `data:${f.endsWith(".png") ? "image/png" : "image/jpeg"};base64,` + fs.readFileSync(path.join(here, "brand", f)).toString("base64");
});
const left = html.match(/__[A-Z_]+__/);
if (left) throw new Error("unfilled placeholder " + left[0]);
fs.writeFileSync(path.resolve(here, "../overview.html"), html);
console.log(`overview.html written: ${A.lights.length} lights, ${SCREENS.length} screens, ${(html.length / 1e3).toFixed(0)} KB`);
