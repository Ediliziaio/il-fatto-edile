#!/usr/bin/env python3
"""Copertina originale e Open Graph per lo stop allo spalmacrediti, 19 dicembre 2026."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path("/agent/repos/il-fatto-edile")
SLUG = "manovra-2027-superbonus-stop-spalmacrediti"
COVER_DIR = ROOT / "public" / "images" / "covers"
OG_DIR = ROOT / "public" / "images" / "og"
LOGO = ROOT / "public" / "images" / "logo.png"

RED = (185, 28, 28)
INK = (12, 12, 12)
PANEL = (24, 24, 26)
WHITE = (250, 250, 249)
MUTED = (186, 186, 184)
CREAM = (232, 226, 214)
BAR = (92, 92, 96)
BAR_HOT = (185, 28, 28)

FONT_SERIF = "/usr/share/fonts/truetype/noto/NotoSerif-Bold.ttf"
FONT_SANS = "/usr/share/fonts/truetype/macos/Inter-SemiBold.ttf"
FONT_SANS_MED = "/usr/share/fonts/truetype/macos/Inter-Medium.ttf"


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def logo_mark(max_w: int) -> Image.Image:
    src = Image.open(LOGO).convert("RGBA")
    out = Image.new("RGBA", src.size, (0, 0, 0, 0))
    pix = src.load()
    dest = out.load()
    for y in range(src.height):
        for x in range(src.width):
            r, g, b, _a = pix[x, y]
            lum = (r + g + b) / 3
            alpha = int(min(255, max(0, (lum - 18) * 1.35)))
            if alpha:
                dest[x, y] = (250, 250, 249, alpha)
    bbox = out.getbbox()
    if bbox:
        out = out.crop(bbox)
    ratio = max_w / out.width
    resized = out.resize((max_w, max(1, int(out.height * ratio))), Image.Resampling.LANCZOS)
    return resized.filter(ImageFilter.UnsharpMask(radius=1.2, percent=160, threshold=2))


def draw_rates(base: Image.Image, box: tuple[int, int, int, int]) -> None:
    """Dieci rate stilizzate, la prima ancora intera. Nessuna fotografia."""
    x0, y0, x1, y1 = box
    overlay = Image.new("RGBA", base.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    d.rectangle(box, fill=PANEL + (255,))
    d.rectangle((x0, y0, x0 + 8, y1), fill=RED + (255,))

    # facciata ridotta, a destra del grafico
    bx0 = x1 - 168
    by0 = y0 + 42
    bx1 = x1 - 28
    by1 = y1 - 118
    d.rectangle((bx0, by0, bx1, by1), fill=(36, 36, 40, 255), outline=CREAM + (90,), width=2)
    d.polygon([(bx0 - 10, by0 + 8), ((bx0 + bx1) // 2, by0 - 26), (bx1 + 10, by0 + 8)], fill=(48, 48, 52, 255))
    for r in range(4):
        for c in range(2):
            wx = bx0 + 16 + c * 52
            wy = by0 + 22 + r * 36
            d.rectangle((wx, wy, wx + 28, wy + 22), outline=CREAM + (150,), width=2)

    # dieci barre: la quota 2027 intera, le altre spezzate e barrate
    chart_x = x0 + 36
    chart_bottom = y1 - 78
    chart_top = y0 + 56
    max_h = chart_bottom - chart_top
    gap = 10
    bar_w = 22
    label_f = font(FONT_SANS, 13)
    years = ["27", "28", "29", "30", "31", "32", "33", "34", "35", "36"]
    for i, year in enumerate(years):
        x = chart_x + i * (bar_w + gap)
        if i == 0:
            h = int(max_h * 0.92)
            color = CREAM + (240,)
        else:
            h = int(max_h * 0.18)
            color = BAR + (220,)
        d.rectangle((x, chart_bottom - h, x + bar_w, chart_bottom), fill=color)
        d.text((x + 2, chart_bottom + 8), year, font=label_f, fill=MUTED + (255,))

    # sbarra rossa sulle nove rate successive
    d.line(
        (chart_x + bar_w + gap - 4, chart_bottom - int(max_h * 0.28), chart_x + 9 * (bar_w + gap) + bar_w, chart_top + 36),
        fill=RED + (230,),
        width=6,
    )

    stamp = Image.new("RGBA", (250, 78), (0, 0, 0, 0))
    sd = ImageDraw.Draw(stamp)
    sd.rounded_rectangle((4, 6, 240, 68), radius=4, fill=(250, 250, 249, 235), outline=RED + (255,), width=3)
    sf = font(FONT_SANS, 22)
    sd.text((22, 22), "NON È LEGGE", font=sf, fill=RED + (255,))
    stamp = stamp.rotate(-8, expand=True, resample=Image.Resampling.BICUBIC)
    overlay.alpha_composite(stamp, (x0 + 28, y1 - 168))

    base.alpha_composite(overlay)


def render(w: int, h: int, headline: list[str], deck: str, logo_w: int, sizes: dict) -> Image.Image:
    img = Image.new("RGBA", (w, h), INK + (255,))
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, w, 8), fill=RED)
    d.rectangle((0, h - 8, w, h), fill=RED)

    panel_x = int(w * 0.52)
    draw_rates(img, (panel_x, 8, w, h - 8))

    d = ImageDraw.Draw(img)
    kicker = font(FONT_SANS, sizes["kicker"])
    d.text((48, sizes["kicker_y"]), "19 DICEMBRE 2026", font=kicker, fill=RED)
    section = font(FONT_SANS_MED, sizes["kicker"] - 1)
    d.text((48, sizes["kicker_y"] + sizes["kicker"] + 8), "MANOVRA  ·  SUPERBONUS", font=section, fill=MUTED)

    hy = sizes["head_y"]
    hf = font(FONT_SERIF, sizes["head"])
    for line in headline:
        d.text((46, hy), line, font=hf, fill=WHITE)
        hy += sizes["head"] + sizes["leading"]

    df = font(FONT_SANS_MED, sizes["deck"])
    d.text((48, hy + 10), deck, font=df, fill=CREAM)

    mark = logo_mark(logo_w)
    img.alpha_composite(mark, (48, h - mark.height - 28))
    return img.convert("RGB")


def save_pair(img: Image.Image, jpg: Path, webp: Path, webp_q: int = 76) -> None:
    jpg.parent.mkdir(parents=True, exist_ok=True)
    img.save(jpg, "JPEG", quality=84, optimize=True, progressive=True)
    img.save(webp, "WEBP", quality=webp_q, method=6)


def main() -> None:
    hero = render(
        1200,
        675,
        ["Stop alle", "dieci rate.", "Non è legge."],
        "Emendamento 37.43 sui crediti Superbonus 2023",
        460,
        {"kicker": 18, "kicker_y": 36, "head": 58, "head_y": 118, "leading": 4, "deck": 18},
    )
    save_pair(
        hero,
        COVER_DIR / f"{SLUG}.jpg",
        COVER_DIR / f"{SLUG}.webp",
    )
    og = render(
        1200,
        630,
        ["Stop alle", "dieci rate.", "Non è legge."],
        "Emendamento 37.43 sui crediti Superbonus 2023",
        420,
        {"kicker": 16, "kicker_y": 28, "head": 52, "head_y": 100, "leading": 2, "deck": 17},
    )
    og_path = OG_DIR / f"{SLUG}.webp"
    OG_DIR.mkdir(parents=True, exist_ok=True)
    og.save(og_path, "WEBP", quality=74, method=6)
    for p in (COVER_DIR / f"{SLUG}.jpg", COVER_DIR / f"{SLUG}.webp", og_path):
        print(f"{p.name} {p.stat().st_size} bytes")


if __name__ == "__main__":
    main()
