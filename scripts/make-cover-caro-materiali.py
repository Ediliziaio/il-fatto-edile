#!/usr/bin/env python3
"""Copertina originale e Open Graph: caro materiali, 950 milioni, 19 dicembre 2026."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path("/agent/repos/il-fatto-edile")
SLUG = "caro-materiali-dl-infrastrutture-950-milioni-ance"
COVER_DIR = ROOT / "public" / "images" / "covers"
OG_DIR = ROOT / "public" / "images" / "og"
LOGO = ROOT / "public" / "images" / "logo.png"

RED = (185, 28, 28)
INK = (12, 12, 12)
PANEL = (24, 24, 26)
WHITE = (250, 250, 249)
MUTED = (186, 186, 184)
CREAM = (232, 226, 214)
STEEL = (92, 92, 96)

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


def draw_gap(base: Image.Image, box: tuple[int, int, int, int]) -> None:
    """Cantiere stilizzato e barra incompleta: 300 coperti, il resto scoperto. Nessuna fotografia."""
    x0, y0, x1, y1 = box
    overlay = Image.new("RGBA", base.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    d.rectangle(box, fill=PANEL + (255,))
    d.rectangle((x0, y0, x0 + 8, y1), fill=RED + (255,))

    # gru e volume di cantiere, a destra
    gx = x1 - 150
    gy = y0 + 48
    d.rectangle((gx + 54, gy + 36, gx + 66, y1 - 168), fill=CREAM + (210,))
    d.polygon([(gx + 18, gy + 36), (gx + 102, gy + 36), (gx + 60, gy + 8)], fill=RED + (230,))
    d.line((gx + 60, gy + 36, gx + 18, gy + 92), fill=CREAM + (180,), width=3)
    d.rectangle((gx + 8, gy + 92, gx + 28, gy + 108), outline=CREAM + (200,), width=2)
    bx0, by0, bx1, by1 = x0 + 28, y1 - 250, x1 - 188, y1 - 132
    d.rectangle((bx0, by0, bx1, by1), fill=(36, 36, 40, 255), outline=CREAM + (80,), width=2)
    for r in range(2):
        for c in range(4):
            wx = bx0 + 14 + c * 42
            wy = by0 + 16 + r * 42
            d.rectangle((wx, wy, wx + 24, wy + 22), outline=CREAM + (140,), width=2)

    # barra del fabbisogno: tratto pieno = 300 milioni del decreto, resto vuoto
    bar_x = x0 + 32
    bar_y = y0 + 78
    bar_w = x1 - x0 - 64
    bar_h = 28
    d.rectangle((bar_x, bar_y, bar_x + bar_w, bar_y + bar_h), outline=CREAM + (160,), width=2)
    filled = int(bar_w * 0.24)
    d.rectangle((bar_x + 2, bar_y + 2, bar_x + filled, bar_y + bar_h - 2), fill=CREAM + (230,))
    d.rectangle((bar_x + filled, bar_y + 2, bar_x + bar_w - 2, bar_y + bar_h - 2), fill=STEEL + (180,))
    small = font(FONT_SANS, 14)
    d.text((bar_x, bar_y + 38), "300 mln  ·  quota del decreto", font=small, fill=CREAM + (255,))
    d.text((bar_x, bar_y + 58), "il resto della stima ANCE resta scoperto", font=small, fill=MUTED + (255,))

    big = font(FONT_SERIF, 54)
    d.text((bar_x, bar_y + 92), "950", font=big, fill=WHITE + (255,))
    unit = font(FONT_SANS, 18)
    d.text((bar_x + 132, bar_y + 122), "milioni", font=unit, fill=RED + (255,))
    note = font(FONT_SANS_MED, 15)
    d.text((bar_x, bar_y + 162), "stima ANCE, non uno stanziamento", font=note, fill=MUTED + (255,))

    stamp = Image.new("RGBA", (268, 78), (0, 0, 0, 0))
    sd = ImageDraw.Draw(stamp)
    sd.rounded_rectangle((4, 6, 258, 68), radius=4, fill=(250, 250, 249, 235), outline=RED + (255,), width=3)
    sf = font(FONT_SANS, 20)
    sd.text((18, 24), "NON È UN PAGAMENTO", font=sf, fill=RED + (255,))
    stamp = stamp.rotate(-7, expand=True, resample=Image.Resampling.BICUBIC)
    overlay.alpha_composite(stamp, (x0 + 24, y1 - 118))

    base.alpha_composite(overlay)


def render(w: int, h: int, headline: list[str], deck: str, logo_w: int, sizes: dict) -> Image.Image:
    img = Image.new("RGBA", (w, h), INK + (255,))
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, w, 8), fill=RED)
    d.rectangle((0, h - 8, w, h), fill=RED)

    panel_x = int(w * 0.52)
    draw_gap(img, (panel_x, 8, w, h - 8))

    d = ImageDraw.Draw(img)
    kicker = font(FONT_SANS, sizes["kicker"])
    d.text((48, sizes["kicker_y"]), "19 DICEMBRE 2026", font=kicker, fill=RED)
    section = font(FONT_SANS_MED, sizes["kicker"] - 1)
    d.text((48, sizes["kicker_y"] + sizes["kicker"] + 8), "MERCATO  ·  OPERE PUBBLICHE", font=section, fill=MUTED)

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
        ["Mancano", "950 milioni.", "Il cantiere aspetta."],
        "ANCE, decreto Infrastrutture e la risposta di Salvini",
        460,
        {"kicker": 18, "kicker_y": 36, "head": 52, "head_y": 118, "leading": 4, "deck": 17},
    )
    save_pair(
        hero,
        COVER_DIR / f"{SLUG}.jpg",
        COVER_DIR / f"{SLUG}.webp",
    )
    og = render(
        1200,
        630,
        ["Mancano", "950 milioni.", "Il cantiere aspetta."],
        "ANCE, decreto Infrastrutture e la risposta di Salvini",
        420,
        {"kicker": 16, "kicker_y": 28, "head": 48, "head_y": 100, "leading": 2, "deck": 16},
    )
    og_path = OG_DIR / f"{SLUG}.webp"
    OG_DIR.mkdir(parents=True, exist_ok=True)
    og.save(og_path, "WEBP", quality=74, method=6)
    for p in (COVER_DIR / f"{SLUG}.jpg", COVER_DIR / f"{SLUG}.webp", og_path):
        print(f"{p.name} {p.stat().st_size} bytes")


if __name__ == "__main__":
    main()
