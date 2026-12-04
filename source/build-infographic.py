"""Builds infographic.svg: the driver's road through Bear With Me, in the booklet's style.

    python3 source/build-infographic.py ../bear-with-me

Uses the app's own drawings (source/assets.json, from extract-assets.mjs), two real
walkthrough screenshots (source/phone/), and the booklet's real QR code from the app repo.
Every label is listed with its source in infographic-process.md.
"""
import base64
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
APP = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE.parent.parent / "bear-with-me"
A = json.loads((HERE / "assets.json").read_text())
L = {l["id"]: l for l in A["lights"]}
INK, ORANGE, LAV, SURF, TINT, WHITE, MUTED = "#231930", "#FF7044", "#B997F8", "#F8F4FC", "#F0EAF8", "#FFFFFF", "#665D70"
STOP, SOON, INFO, LINK = "#C42B3C", "#F2B705", "#2E7D4F", "#6B44C2"
PURPLE = "#7A5BC4"
BRAND = HERE / "brand"

def brand_img(name, x, y, w, h, rot=0):
    f = next(BRAND.glob(name + ".*"))
    mime = "image/png" if f.suffix == ".png" else "image/jpeg"
    b = base64.b64encode(f.read_bytes()).decode()
    t = f' transform="rotate({rot} {x + w / 2} {y + h / 2})"' if rot else ""
    return f'<image x="{x}" y="{y}" width="{w}" height="{h}" href="data:{mime};base64,{b}" preserveAspectRatio="none"{t}/>'

def esc(t):
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

def inner(svg):
    """Contents and viewBox of an <svg> string, for nesting."""
    vb = re.search(r'viewBox="([^"]+)"', svg).group(1)
    body = re.sub(r"^<svg[^>]*>", "", svg.strip())
    body = re.sub(r"</svg>$", "", body)
    attrs = re.match(r"<svg([^>]*)>", svg.strip()).group(1)
    keep = " ".join(m for m in re.findall(r'(?:fill|stroke|stroke-width|stroke-linecap|stroke-linejoin)="[^"]*"', attrs))
    return vb, body, keep

def place(svg, x, y, w, h, color=None):
    vb, body, keep = inner(svg)
    c = f' color="{color}"' if color else ""
    return f'<svg x="{x}" y="{y}" width="{w}" height="{h}" viewBox="{vb}" {keep}{c} overflow="visible">{body}</svg>'

def text(x, y, s, size=17, weight=600, fill=INK, anchor="start", cls="b", ls=None):
    l = f' letter-spacing="{ls}"' if ls else ""
    return f'<text x="{x}" y="{y}" class="{cls}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{l}>{esc(s)}</text>'

def checker(x, y, w, h, c1=INK, c2=SURF, s=8):
    out = [f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c2}"/>']
    for i in range(int(w // s)):
        for j in range(int(h // s)):
            if (i + j) % 2 == 0:
                out.append(f'<rect x="{x + i * s}" y="{y + j * s}" width="{s}" height="{s}" fill="{c1}"/>')
    return "".join(out)

def disc(cx, cy, n, r=26):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{ORANGE}" stroke="{INK}" stroke-width="4"/>'
            + text(cx, cy + 10, str(n), 28, 800, INK, "middle", "d"))

def img(path, x, y, w, h, mime="image/jpeg"):
    b = base64.b64encode(path.read_bytes()).decode()
    return f'<image x="{x}" y="{y}" width="{w}" height="{h}" href="data:{mime};base64,{b}" preserveAspectRatio="xMidYMin slice"/>'

def phone(x, y, w, shot):
    h = round(w * 664 / 390)
    clip = f"clip{shot[:2]}"
    return (f'<rect x="{x - 8}" y="{y - 8}" width="{w + 16}" height="{h + 16}" rx="26" fill="{INK}"/>'
            f'<clipPath id="{clip}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="18"/></clipPath>'
            f'<g clip-path="url(#{clip})">{img(HERE / "phone" / (shot + ".jpg"), x, y, w, h)}</g>')

bear_vb, bear_body, _ = inner(A["bear"])
def bear(x, y, size, ink=INK, face=SURF, paw=False):
    body = bear_body.replace(f'fill="{INK}"', "fill=\"INKX\"").replace(f'fill="{SURF}"', f'fill="{face}"').replace("INKX", ink)
    body = body.replace(f'stroke="{INK}"', f'stroke="{ink}"')
    out = f'<svg x="{x}" y="{y}" width="{size}" height="{size}" viewBox="{bear_vb}">{body}</svg>'
    if paw:
        s = size / 240
        px, py = x + 228 * s, y + 160 * s
        out += (f'<g transform="translate({px} {py}) scale({s}) rotate(-18)"><ellipse cx="0" cy="0" rx="30" ry="36" fill="{ink}"/>'
                f'<ellipse cx="0" cy="10" rx="13" ry="11" fill="{face}"/><circle cx="-15" cy="-12" r="5.5" fill="{face}"/>'
                f'<circle cx="0" cy="-18" r="5.5" fill="{face}"/><circle cx="15" cy="-12" r="5.5" fill="{face}"/></g>')
    return out

def dash(x, y, size, lid):
    l = L[lid]
    return (f'<rect x="{x}" y="{y}" width="{size}" height="{size}" rx="{size * .26}" fill="{INK}"/>'
            + place(l["symbol"], x + size * .16, y + size * .16, size * .68, size * .68, l["glow"]))

W, H = 1600, 1240
o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-labelledby="t d">',
     '<title id="t">Bear With Me: the driver\'s road through the Ready Kit and Ask the Bear</title>',
     '<desc id="d">A driver sees a dashboard light, checks the pocket booklet, scans its QR code, snaps or types in the Ask the Bear app, and gets an urgency label with the next safe step. Below: how the app works under the hood, the five urgency labels with example symbols, and what was checked on Nov 29, 2026.</desc>',
     '<defs><style>@import url(\'https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@600;700;800;900&amp;family=Figtree:wght@400;600;700&amp;display=swap\');'
     '.d{font-family:"Roboto Condensed","Arial Narrow",Arial,sans-serif;letter-spacing:0}'
     '.b{font-family:Figtree,Aptos,"Segoe UI",Arial,sans-serif}'
     '.m{font-family:ui-monospace,Menlo,Consolas,monospace}</style>'
     '<filter id="sh" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="6" stdDeviation="7" flood-color="#231930" flood-opacity=".16"/></filter></defs>',
     f'<rect width="{W}" height="{H}" fill="{SURF}"/>']

# ---------- Header: the sizzle reel's lavender end card ----------
o.append(f'<rect width="{W}" height="230" fill="{LAV}"/>')
o.append(checker(0, 0, W, 16))
o.append(checker(0, 214, W, 16))
o.append(text(56, 64, "BEAR WITH ME · THE READY KIT", 16, 800, INK, cls="d", ls="3"))
o.append(text(52, 136, "How the Kit Gets You", 66, 900, INK, cls="d"))
o.append(f'<text x="52" y="194" class="d" font-size="50" font-weight="900" fill="{INK}">to Your <tspan fill="{WHITE}">Next Safe Step</tspan></text>')
o.append(text(1150, 96, "A little more ready", 24, 800, WHITE, "end"))
o.append(text(1150, 126, "for the road ahead.", 24, 800, WHITE, "end"))
o.append(text(1150, 170, "A map for the teammate taking over", 16, 600, INK, "end"))
o.append(text(1150, 194, "Status as of Dec 4, 2026", 16, 600, INK, "end"))
o.append(brand_img("ready-plate", 1268, 96, 280, 152, rot=4))
o.append(brand_img("bear-sticker", 1196, 22, 122, 122, rot=-8))

# ---------- The road ----------
o.append(checker(56, 286 - 34, 96, 12, INK, SURF, 6))
o.append(text(56, 286, "1 · THE DRIVER'S ROAD", 17, 800, PURPLE, cls="d", ls="2.6"))
ROAD_Y = 694
o.append(f'<rect x="40" y="{ROAD_Y - 30}" width="{W - 80}" height="60" rx="30" fill="{INK}"/>')
o.append(f'<line x1="80" y1="{ROAD_Y}" x2="{W - 120}" y2="{ROAD_Y}" stroke="{SOON}" stroke-width="5" stroke-dasharray="22 18"/>')
o.append(checker(W - 108, ROAD_Y - 30, 56, 60, SURF, INK, 10))

CW, GAP, X0, TOP = 268, 24, 56, 306
stops = [
    ("A Light Comes On", "Something new on the dash"),
    ("Check the Booklet", "Lights pp. 4–11 · works offline"),
    ("Scan the QR Code", "Booklet p. 18 and back"),
    ("Snap, Type or Pick", "Photo · words · light list"),
    ("Get the Next Safe Step", "Label · steps · call help"),
]
for i, (title, sub) in enumerate(stops):
    x = X0 + i * (CW + GAP)
    cx = x + CW / 2
    o.append(f'<line x1="{cx}" y1="{TOP + 340}" x2="{cx}" y2="{ROAD_Y - 30}" stroke="{INK}" stroke-width="4"/>')
    o.append(f'<rect x="{x}" y="{TOP}" width="{CW}" height="340" rx="28" fill="{WHITE}" filter="url(#sh)"/>')
    vis_y = TOP + 22
    if i == 0:
        o.append(f'<rect x="{x + 22}" y="{vis_y}" width="{CW - 44}" height="226" rx="22" fill="#120c19"/>')
        o.append(dash(cx - 70, vis_y + 42, 140, "tpms"))
        o.append(place(A["shapes"]["check"], cx + 52, vis_y + 150, 40, 40))
    elif i == 1:
        bx, by, bw, bh = cx - 78, vis_y + 4, 156, 210
        o.append(f'<rect x="{bx + 8}" y="{by + 8}" width="{bw}" height="{bh}" rx="10" fill="{LAV}"/>')
        o.append(f'<rect x="{bx}" y="{by}" width="{bw}" height="{bh}" rx="10" fill="{ORANGE}" stroke="{INK}" stroke-width="3"/>')
        o.append(text(bx + 14, by + 42, "BEAR", 30, 800, INK, cls="d"))
        o.append(text(bx + 14, by + 72, "WITH ME", 30, 800, INK, cls="d"))
        o.append(text(bx + 14, by + 94, "THE READY KIT", 11, 800, INK, cls="d", ls="1.5"))
        o.append(bear(bx + 60, by + 106, 86))
        o.append(checker(bx + 3, by + bh - 17, bw - 6, 14, INK, ORANGE, 7))
    elif i == 2:
        qr = (APP / "qr" / "qr-live-app.svg").read_text()
        o.append(f'<rect x="{cx - 92}" y="{vis_y + 8}" width="184" height="184" rx="18" fill="{WHITE}" stroke="{INK}" stroke-width="4"/>')
        o.append(place(qr, cx - 80, vis_y + 20, 160, 160))
        o.append(text(cx, vis_y + 222, "opens the live app", 15, 600, MUTED, "middle"))
    else:
        shot = "01-home" if i == 3 else "05-tire-stop-and-check"
        o.append(phone(cx - 64, vis_y + 6, 128, shot))
    o.append(text(cx, TOP + 286, title, 23, 900, INK, "middle", "d"))
    o.append(text(cx, TOP + 316, sub, 16, 600, MUTED, "middle"))

    o.append(disc(cx, ROAD_Y, i + 1))

# ---------- Bottom panels ----------
PY = 790
# A: under the hood
o.append(checker(56, PY - 34, 96, 12, INK, SURF, 6))
o.append(text(56, PY, "2 · UNDER THE HOOD", 17, 800, PURPLE, cls="d", ls="2.6"))
o.append(f'<rect x="40" y="{PY + 16}" width="520" height="400" rx="28" fill="{INK}"/>')
hood = [("Phone", "Safety rules run here", "app/safety.js", LAV),
        ("Server", "Keeps the key secret", "api/chat.js", SURF),
        ("Claude", "Writes the bear's reply", "claude-sonnet-5-5*", ORANGE)]
for k, (name, cap, f, col) in enumerate(hood):
    yy = PY + 44 + k * 104
    o.append(f'<rect x="68" y="{yy}" width="464" height="80" rx="18" fill="{col}"/>')
    o.append(text(92, yy + 36, name, 26, 800, INK, cls="d"))
    o.append(text(92, yy + 62, f, 13, 400, INK, cls="m"))
    o.append(text(512, yy + 48, cap, 18, 700, INK, "end"))
    if k < 2:
        o.append(f'<path d="M300 {yy + 82}v20m-8 -9l8 9l8 -9" fill="none" stroke="{SURF}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>')
o.append(text(68, PY + 384, "Demo mode: no server, no AI, sample answers.", 15, 600, "#D9CCEF"))
o.append(text(68, PY + 406, "*the app's default model", 13, 400, "#D9CCEF"))

# B: the five labels with real symbols
o.append(checker(588, PY - 34, 96, 12, INK, SURF, 6))
o.append(text(588, PY, "3 · THE FIVE URGENCY LABELS", 17, 800, PURPLE, cls="d", ls="2.6"))
o.append(f'<rect x="580" y="{PY + 16}" width="520" height="400" rx="28" fill="{WHITE}"/>')
labels = [("stop", "Stop safely now", "oil_pressure", "Pull over safely|and get help", STOP, WHITE),
          ("check", "Stop & check", "tpms", "Stop, look, decide", ORANGE, INK),
          ("soon", "Check soon", "check_engine", "Get it checked", SOON, INK),
          ("info", "FYI", "high_beam", "Informational,|no action needed", INFO, WHITE),
          ("unsure", "Not sure yet", "master_warning", "Bear asks more", TINT, INK)]
for k, (lv, name, lid, mean, bg, fg) in enumerate(labels):
    yy = PY + 36 + k * 74
    o.append(dash(604, yy, 58, lid))
    o.append(f'<rect x="680" y="{yy + 9}" width="224" height="40" rx="20" fill="{bg}"/>')
    shp = A["shapes"][lv].replace('fill="currentColor"', f'fill="{fg}"').replace('stroke="currentColor"', f'stroke="{fg}"')
    o.append(place(shp, 692, yy + 17, 24, 24))
    o.append(text(724, yy + 37, name.upper(), 18, 800, fg, cls="d", ls="0.8"))
    if "|" in mean:  # two short lines, so the longer wording fits beside the pill
        a, b = mean.split("|")
        o.append(text(1080, yy + 27, a, 16, 600, INK, "end"))
        o.append(text(1080, yy + 47, b, 16, 600, INK, "end"))
    else:
        o.append(text(1080, yy + 36, mean, 18, 600, INK, "end"))
o.append(text(604, PY + 404, "A label only drops when the bear agrees.", 15, 600, MUTED))

# C: checked / not yet
o.append(checker(1128, PY - 34, 96, 12, INK, SURF, 6))
o.append(text(1128, PY, "4 · WHAT'S BEEN TESTED", 17, 800, PURPLE, cls="d", ls="2.6"))
o.append(f'<rect x="1120" y="{PY + 16}" width="440" height="400" rx="28" fill="{LAV}"/>')
# (main line, optional second line). Wording from Jess's Dec 4 review: say what was
# checked without overstating it.
ok = [("Nov 1: 3 testers, 15/15 resource finds", None),
      ("Dec 4: 59/60 criteria checks passed", "10 trials across 8 scenarios"),
      ("18/18 unit tests pass", None),
      ("23/23 safety checks pass", None),
      ("Cut-off reply fix verified", "in controlled testing"),
      ("Guide followed on a Mac", None)]
yy = PY + 50
for s, sub in ok:
    o.append(f'<circle cx="1158" cy="{yy - 6}" r="14" fill="{INFO}"/><path d="M1151 {yy - 6}l5 5l9 -10" fill="none" stroke="{WHITE}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>')
    o.append(text(1184, yy, s, 18, 700))
    if sub:
        yy += 21
        o.append(text(1184, yy, sub, 15, 600, MUTED))
    yy += 32
o.append(text(1144, PY + 292, "NOT VERIFIED YET", 16, 800, INK, cls="d", ls="1.5"))
no = ["Revised app with new testers", "Owner's manual upload", "Real driving situations"]
for k, s in enumerate(no):
    yy = PY + 324 + k * 31
    o.append(f'<circle cx="1158" cy="{yy - 6}" r="13" fill="none" stroke="{INK}" stroke-width="3" stroke-dasharray="4 4"/>')
    o.append(text(1184, yy, s, 18, 600))
o.append(brand_img("bear-sticker", 1468, PY - 56, 84, 84, rot=-8))

# Footer
o.append(checker(0, H - 34, W, 16, LAV, SURF))
o.append(f'<rect x="0" y="{H - 18}" width="{W}" height="18" fill="{INK}"/>')
o.append(text(W / 2, H - 4, "Sources for every label: infographic-process.md · app: bear-with-me main @ 821d649", 12, 600, SURF, "middle"))
o.append("</svg>")
(HERE.parent / "infographic.svg").write_text("\n".join(o))
print("infographic.svg written", round(sum(len(x) for x in o) / 1e3), "KB")
