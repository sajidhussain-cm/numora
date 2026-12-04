#!/usr/bin/env python3
"""Generate Numora's favicon.ico + apple-icon.png from the same geometry
as app/icon.svg (Playbook mark: a navy calculator with a white display and
keypad dots, on a sunny yellow disc). Run once; outputs are committed, so
this script is documentation as much as tooling."""
from PIL import Image, ImageDraw
import os

APP = os.path.expanduser("~/workspace/numora/app")
SUN = (255, 201, 60, 255)
NAVY = (23, 58, 94, 255)
WHITE = (255, 255, 255, 255)
SKY = (234, 244, 255, 255)


def draw(size):
    s = size / 64.0
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.ellipse([2 * s, 2 * s, 62 * s, 62 * s], fill=SUN)
    d.rounded_rectangle(
        [19 * s, 13 * s, 45 * s, 51 * s], radius=6 * s, fill=NAVY
    )
    d.rounded_rectangle(
        [24 * s, 18 * s, 40 * s, 25 * s], radius=2 * s, fill=WHITE
    )
    for cx in (26, 32, 38):
        for cy in (32, 39):
            r = 2.2 * s
            d.ellipse(
                [cx * s - r, cy * s - r, cx * s + r, cy * s + r], fill=WHITE
            )
    return img


master = draw(512)
master.save(
    os.path.join(APP, "favicon.ico"),
    sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64)],
)
apple = Image.new("RGBA", (180, 180), SKY)
apple.alpha_composite(draw(180))
apple.convert("RGB").save(os.path.join(APP, "apple-icon.png"))
print("favicon.ico + apple-icon.png written")
