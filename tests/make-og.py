#!/usr/bin/env python3
"""Generate public/og-image.png (1200×630) in the Midnight & Amber identity:
midnight ground, the hero photograph washed in midnight on the right, the
brand mark, and the wordmark set in the real brand fonts (Bricolage
Grotesque 800 + Manrope). Font files are fetched to /tmp/numora-fonts by
the operator before running; outputs are committed."""
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
import os

ROOT = os.path.expanduser("~/workspace/numora")
FONTS = "/tmp/numora-fonts"
W, H = 1200, 630
NIGHT = (10, 15, 30)
AMBER = (246, 162, 30)
AMBER_BRIGHT = (255, 178, 36)
CREAM = (250, 245, 235)
MUTED = (167, 158, 138)

img = Image.new("RGB", (W, H), NIGHT)

# Right-hand photograph, darkened into the midnight.
photo = Image.open(os.path.join(ROOT, "public/images/hero-desk.jpg")).convert("RGB")
pw = 560
ph = int(photo.height * pw / photo.width)
photo = photo.resize((pw, ph))
photo = ImageEnhance.Brightness(photo).enhance(0.62)
canvas = Image.new("RGB", (W, H), NIGHT)
canvas.paste(photo, (W - pw, (H - ph) // 2))
fade = Image.new("L", (W, H), 0)
fd = ImageDraw.Draw(fade)
for x in range(W):
    # photo fades in from x=560 to x=760, solid after
    a = 0 if x < 560 else min(255, int((x - 560) / 200 * 255))
    fd.line([(x, 0), (x, H)], fill=a)
img = Image.composite(canvas, img, fade)

d = ImageDraw.Draw(img, "RGBA")

# Amber baseline rule across the bottom.
d.rectangle([0, H - 10, W, H], fill=AMBER)

# Brand mark (same geometry as app/icon.svg, drawn large).
mx, my, ms = 72, 84, 118
s = ms / 64.0
d.rounded_rectangle([mx, my, mx + ms, my + ms], radius=14 * s, outline=AMBER, width=3)
for bx, by, bh, col in [(13, 36, 15, AMBER), (27.5, 27, 24, AMBER), (42, 16, 35, AMBER_BRIGHT)]:
    d.rounded_rectangle(
        [mx + bx * s, my + by * s, mx + (bx + 9) * s, my + (by + bh) * s],
        radius=2 * s, fill=col,
    )
d.line(
    [(mx + 17.5 * s, my + 31.5 * s), (mx + 32 * s, my + 22.5 * s), (mx + 46.5 * s, my + 11.5 * s)],
    fill=CREAM, width=max(3, int(3.4 * s)), joint="curve",
)
r = 3.1 * s
d.ellipse([mx + 46.5 * s - r, my + 11.5 * s - r, mx + 46.5 * s + r, my + 11.5 * s + r], fill=CREAM)

wordmark = ImageFont.truetype(os.path.join(FONTS, "bricolage-800.ttf"), 92)
tagline = ImageFont.truetype(os.path.join(FONTS, "bricolage-800.ttf"), 44)
body = ImageFont.truetype(os.path.join(FONTS, "manrope-500.ttf"), 27)
kicker = ImageFont.truetype(os.path.join(FONTS, "manrope-700.ttf"), 24)

d.text((72, 248), "Numora", font=wordmark, fill=(255, 255, 255))
d.text((74, 356), "Everyday calculators,", font=tagline, fill=CREAM)
d.text((74, 408), "with the working shown.", font=tagline, fill=AMBER_BRIGHT)
d.text(
    (74, 486),
    "Loans · mortgages · BMI · GPA · percentages — free, instant, private.",
    font=body, fill=MUTED,
)
d.text((74, 548), "17 CALCULATORS · FORMULAS PUBLISHED · NO SIGN-UP", font=kicker, fill=AMBER)

img.save(os.path.join(ROOT, "public/og-image.png"))
print("og-image.png written")
