"""Draws numbered callouts on the guide's real screenshots.

    python3 source/annotate.py screenshots guide/images              (phone shots: scale 3, 780 wide)
    python3 source/annotate.py screenshots/nodejs guide/images 2 1400  (desktop shots)

Reads screenshots/NN-name.png and screenshots/boxes.json (CSS px, from
guide-capture.cjs) and writes guide/images/NN-name.png at 780 px wide.
The screenshots themselves are not edited; only rings and numbers are added.
"""
import json
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

SRC, OUT = Path(sys.argv[1]), Path(sys.argv[2])
OUT.mkdir(parents=True, exist_ok=True)
SCALE = int(sys.argv[3]) if len(sys.argv) > 3 else 3     # device pixel ratio used by the capture
WIDTH = int(sys.argv[4]) if len(sys.argv) > 4 else 780   # output width
ORANGE, INK, WHITE = (255, 112, 68), (35, 25, 48), (255, 255, 255)

def font(size):
    for f in ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
              "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"):
        if Path(f).exists():
            return ImageFont.truetype(f, size)
    return ImageFont.load_default()

boxes = json.loads((SRC / "boxes.json").read_text())
for name, marks in boxes.items():
    img = Image.open(SRC / f"{name}.png").convert("RGB")
    d = ImageDraw.Draw(img)
    W, H = img.size
    f = font(46)
    for i, m in enumerate(marks, 1):
        pad = 10
        x0 = max(6, m["x"] * SCALE - pad); y0 = max(6, m["y"] * SCALE - pad)
        x1 = min(W - 6, (m["x"] + m["w"]) * SCALE + pad); y1 = min(H - 6, (m["y"] + m["h"]) * SCALE + pad)
        if y1 <= y0:
            continue
        d.rounded_rectangle([x0, y0, x1, y1], radius=28, outline=ORANGE, width=10)
        r = 34
        cx = min(max(x0 + r - 4, r + 4), W - r - 4); cy = min(max(y0, r + 4), H - r - 4)
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=INK, outline=WHITE, width=5)
        d.text((cx, cy), str(i), fill=WHITE, font=f, anchor="mm")
    img = img.resize((WIDTH, round(H * WIDTH / W)), Image.LANCZOS)
    img.save(OUT / f"{name}.png", optimize=True)
    print("annotated", name, len(marks))
