#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real lab UI: dark violet glass, purple #b18cff accent,
slider levers on a route line (left), big demand/revenue/load numbers
(right), preset comparison table below. Deterministic fictional values
from the demo presets; the GIF sweeps the frequency slider.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (13, 10, 29)
PANEL = (30, 24, 58)
LINE = (76, 63, 125)
PURPLE = (177, 140, 255)
TEAL = (45, 212, 191)
TEXT = (243, 239, 255)
MUTED = (196, 181, 232)
DIM = (143, 131, 184)
RED = (251, 113, 133)

# (label, demand, capacity, load%, wait, revenue, cost, balance) — demo presets.
PRESETS = [
    ("Base", 420, 480, 88, "5.0", "34,020", "29,160", "+4,860"),
    ("More frequency", 504, 720, 70, "3.3", "40,830", "45,360", "-4,530"),
    ("Lower fare", 484, 480, 101, "5.0", "25,920", "29,160", "-3,240"),
    ("Larger fleet", 478, 640, 75, "3.8", "38,722", "38,880", "-158"),
]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def slider(d, x, y, w, label, value, frac):
    d.ellipse([x - 8, y + 2, x + 8, y + 18], fill=BG, outline=PURPLE, width=4)
    d.text((x + 26, y), label, font=font(19), fill=MUTED)
    tw = d.textlength(value, font=font(30, True))
    d.text((x + w - tw, y - 6), value, font=font(30, True), fill=TEXT)
    ty = y + 46
    d.rounded_rectangle([x + 26, ty, x + w, ty + 12], radius=6, fill=(0, 0, 0))
    d.rounded_rectangle([x + 26, ty, x + 26 + (w - 26) * frac, ty + 12], radius=6, fill=PURPLE)
    kx = x + 26 + (w - 26) * frac
    d.ellipse([kx - 13, ty - 7, kx + 13, ty + 19], fill=TEXT, outline=PURPLE, width=4)


def frame(freq=6.0, demand=420, revenue="34,020", load=88):
    w, h = 1280, 800
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([w - 560, -300, w + 180, 320], fill=(80, 55, 160, 90))
    d.ellipse([-300, 420, 340, 900], fill=(20, 90, 84, 70))
    # bus mark
    d.rounded_rectangle([48, 38, 128, 96], radius=14, outline=PURPLE, width=5)
    d.line([48, 66, 128, 66], fill=PURPLE, width=4)
    d.rounded_rectangle([60, 48, 82, 58], radius=3, fill=TEAL)
    d.rounded_rectangle([92, 48, 114, 58], radius=3, fill=(45, 212, 191, 140))
    for cx in (68, 108):
        d.ellipse([cx - 9, 96, cx + 9, 114], fill=BG, outline=TEXT, width=4)
    d.text((148, 40), "ARA 1069 · Public Transport Lab", font=font(38, True), fill=TEXT)
    d.text((150, 90), "Move the sliders: demand, revenue and crowding react live",
           font=font(19), fill=MUTED)
    # language pills
    x = w - 268
    d.rounded_rectangle([x, 44, x + 220, 90], radius=23, fill=PANEL, outline=LINE, width=2)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        px = x + 8 + i * 70
        if i == 0:
            d.rounded_rectangle([px, 50, px + 62, 84], radius=17, fill=PURPLE)
            d.text((px + 16, 57), lab, font=font(18, True), fill=(28, 16, 56))
        else:
            d.text((px + 16, 57), lab, font=font(18, True), fill=MUTED)
    # left card: levers on a route line
    d.rounded_rectangle([48, 140, 500, 540], radius=24, fill=PANEL, outline=LINE, width=2)
    d.text((76, 162), "Experiment levers", font=font(21, True), fill=TEXT)
    d.line([92, 220, 92, 500], fill=LINE, width=4)
    slider(d, 92, 222, 372, "Frequency (vehicles/hour)", f"{freq:.1f}/h", (freq - 1) / 14)
    slider(d, 92, 332, 372, "Fare", "4.50", 0.45)
    slider(d, 92, 442, 372, "Fleet (vehicles)", "12", 10 / 28)
    # right card: big numbers
    d.rounded_rectangle([524, 140, 1232, 540], radius=24, fill=PANEL, outline=LINE, width=2)
    d.text((552, 162), "Projected outcome", font=font(21, True), fill=TEXT)
    metrics = [("Demand / hour", f"{demand}", PURPLE),
               ("Revenue / day", revenue, TEAL),
               ("Load", f"{load}%", PURPLE)]
    for i, (k, v, c) in enumerate(metrics):
        mx = 552 + i * 228
        d.rounded_rectangle([mx, 200, mx + 212, 316], radius=18,
                            fill=(177, 140, 255, 38) if c == PURPLE else (45, 212, 191, 34),
                            outline=c, width=2)
        d.text((mx + 18, 218), k, font=font(17), fill=MUTED)
        d.text((mx + 18, 248), v, font=font(42, True), fill=TEXT)
    # load meter
    d.rounded_rectangle([552, 344, 1204, 368], radius=12, fill=(0, 0, 0), outline=LINE, width=2)
    mw = 652 * min(load, 100) / 100
    d.rounded_rectangle([552, 344, 552 + mw, 368], radius=12, fill=PURPLE)
    small = [("Wait (min)", f"{30/freq:.1f}"), ("Cost / day", "29,160"),
             ("Balance / day", "+4,860"), ("Vehicles in use", "9")]
    for i, (k, v) in enumerate(small):
        mx = 552 + i * 168
        d.rounded_rectangle([mx, 392, mx + 156, 472], radius=14, fill=(0, 0, 0, 90), outline=LINE)
        d.text((mx + 14, 406), k, font=font(15), fill=DIM)
        d.text((mx + 14, 430), v, font=font(26, True), fill=TEAL if v.startswith("+") else TEXT)
    d.rounded_rectangle([552, 490, 760, 528], radius=19, fill=PURPLE)
    d.text((572, 498), "Verdict: Crowded", font=font(18, True), fill=(28, 16, 56))
    # preset table
    d.rounded_rectangle([48, 562, 1232, 752], radius=24, fill=PANEL, outline=LINE, width=2)
    d.text((76, 580), "Compare the demo presets (click to load)", font=font(20, True), fill=TEXT)
    cols = [76, 360, 500, 640, 740, 860, 1000, 1120]
    heads = ["Preset", "Demand/h", "Capacity/h", "Load", "Wait", "Revenue/day", "Cost/day", "Balance"]
    for cx, hd in zip(cols, heads):
        d.text((cx, 616), hd, font=font(16, True), fill=DIM)
    for r, row in enumerate(PRESETS):
        y = 648 + r * 26
        vals = [row[0], str(row[1]), str(row[2]), f"{row[3]}%", row[4], row[5], row[6], row[7]]
        for cx, v in zip(cols, vals):
            col = TEXT
            if v.startswith("+"):
                col = TEAL
            elif v.startswith("-"):
                col = RED
            d.text((cx, y), v, font=font(17), fill=col)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    frame().save(ASSETS / "print.png")
    # GIF: frequency slider sweeps 4 -> 10 veh/h; demand/load follow the
    # documented elasticity (base 420 at 6/h, capacity 80/vehicle).
    frames = []
    for i in range(24):
        f = 4 + 6 * (i / 23)
        demand = round(420 * (f / 6) ** 0.45)
        load = round(demand / (f * 80) * 100)
        revenue = f"{round(min(demand, f * 80) * 4.5 * 18):,}"
        frames.append(frame(freq=f, demand=demand, revenue=revenue, load=load)
                      .resize((960, 600), Image.LANCZOS))
    frames += frames[::-1][:6]
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=110, loop=0)
    print("wrote assets/print.png and assets/demo.gif")


if __name__ == "__main__":
    main()
