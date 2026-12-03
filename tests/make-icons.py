#!/usr/bin/env python3
"""Generate Numora's favicon.ico + apple-icon.png from the same geometry
as app/icon.svg (Midnight & Amber mark: three rising amber bars whose tops
trace an N, joined by a cream line, on a midnight tile). Run once; outputs
are committed, so this script is documentation as much as tooling."""
from PIL import Image, ImageDraw
import os

APP = os.path.expanduser("~/workspace/numora/app")
NIGHT = (10, 15, 30, 255)
AMBER = (246, 162, 30, 255)
AMBER_BRIGHT = (255, 178, 36, 255)
CREAM = (250, 245, 235, 255)


def draw(size):
    s = size / 64.0
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=14 * s, fill=NIGHT)
    for x, y, h, col in [
        (13, 36, 15, AMBER),
        (27.5, 27, 24, AMBER),
        (42, 16, 35, AMBER_BRIGHT),
    ]:
        d.rounded_rectangle(
            [x * s, y * s, (x + 9) * s, (y + h) * s], radius=2 * s, fill=col
        )
    d.line(
        [(17.5 * s, 31.5 * s), (32 * s, 22.5 * s), (46.5 * s, 11.5 * s)],
        fill=CREAM,
        width=max(2, int(3.4 * s)),
        joint="curve",
    )
    r = 3.1 * s
    d.ellipse(
        [46.5 * s - r, 11.5 * s - r, 46.5 * s + r, 11.5 * s + r], fill=CREAM
    )
    return img


master = draw(512)
master.save(
    os.path.join(APP, "favicon.ico"),
    sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64)],
)
apple = Image.new("RGBA", (180, 180), NIGHT)
apple.alpha_composite(draw(180))
apple.convert("RGB").save(os.path.join(APP, "apple-icon.png"))
print("favicon.ico + apple-icon.png written")
