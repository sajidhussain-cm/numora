#!/usr/bin/env python3
"""Generate Numora's favicon.ico + apple-icon.png from the same geometry
as app/icon.svg (Ledger navy tile, white geometric N). Run once; outputs are
committed, so this script is documentation as much as tooling."""
from PIL import Image, ImageDraw
import os

APP = os.path.expanduser("~/workspace/numora/app")
NAVY = (11, 53, 86, 255)
WHITE = (255, 255, 255, 255)

def draw(size):
    s = size / 64.0
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=12 * s, fill=NAVY)
    d.rectangle([14 * s, 14 * s, 24 * s, 50 * s], fill=WHITE)
    d.rectangle([40 * s, 14 * s, 50 * s, 50 * s], fill=WHITE)
    d.polygon(
        [(24 * s, 16 * s), (31.5 * s, 16 * s), (40 * s, 40.5 * s),
         (40 * s, 48 * s), (32.5 * s, 48 * s), (24 * s, 23.5 * s)],
        fill=WHITE,
    )
    return img

master = draw(512)
master.save(os.path.join(APP, "favicon.ico"),
            sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64)])
apple = Image.new("RGBA", (180, 180), NAVY)
apple.alpha_composite(draw(180))
apple.convert("RGB").save(os.path.join(APP, "apple-icon.png"))
print("favicon.ico + apple-icon.png written")
