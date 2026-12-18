#!/usr/bin/env python3
"""Copertina originale e Open Graph per il parere motivato case green, 18 dicembre 2026."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path("/agent/repos/il-fatto-edile")
SLUG = "parere-motivato-case-green-due-mesi-cantiere"
COVER_DIR = ROOT / "public" / "images" / "covers"
OG_DIR = ROOT / "public" / "images" / "og"
LOGO = ROOT / "public" / "images" / "logo.png"

RED = (185, 28, 28)
INK = (12, 16, 14)
PANEL = (16, 36, 28)
WHITE = (250, 250, 249)
MUTED = (186, 196, 188)
CREAM = (232, 226, 214)
LEAF = (74, 140, 96)
BAR = (210, 214, 206)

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


def draw_facade(base: Image.Image, box: tuple[int, int, int, int]) -> None:
    """Sezione editoriale: involucro, finestre e scala A-G. Nessuna fotografia."""
    x0, y0, x1, y1 = box
    overlay = Image.new("RGBA", base.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    d.rectangle(box, fill=PANEL + (255,))
    d.rectangle((x0, y0, x0 + 8, y1), fill=RED + (255,))

    # scala energetica A-G, a sinistra del fabbricato
    labels = ["A", "B", "C", "D", "E", "F", "G"]
    scale_x = x0 + 28
    scale_top = y0 + 36
    row_h = 28
    lf = font(FONT_SANS, 16)
    for i, lab in enumerate(labels):
        y = scale_top + i * (row_h + 6)
        width = 36 + i * 14
        tone = int(210 - i * 22)
        color = (tone, max(40, 170 - i * 16), max(40, 90 - i * 6), 230)
        if i == 0:
            color = LEAF + (240,)
        if i == 6:
            color = RED + (230,)
        d.rounded_rectangle((scale_x, y, scale_x + width, y + row_h), radius=3, fill=color)
        d.text((scale_x + 8, y + 4), lab, font=lf, fill=INK + (255,))

    # fabbricato in sezione
    bx0 = x0 + 210
    bx1 = x1 - 36
    by0 = y0 + 48
    by1 = y1 - 78
    d.rectangle((bx0, by0, bx1, by1), fill=(28, 48, 40, 255))
    # cappotto, strato esterno
    d.rectangle((bx0 - 18, by0 + 10, bx0, by1), fill=LEAF + (230,))
    d.rectangle((bx0 - 18, by0 + 10, bx0 - 14, by1), fill=CREAM + (180,))
    # solaio di copertura
    d.polygon([(bx0 - 28, by0 + 18), ((bx0 + bx1) // 2, by0 - 28), (bx1 + 10, by0 + 18)], fill=(40, 62, 52, 255))
    d.line([(bx0 - 28, by0 + 18), ((bx0 + bx1) // 2, by0 - 28), (bx1 + 10, by0 + 18)], fill=CREAM + (160,), width=2)

    # finestre, tre piani
    win_w, win_h = 36, 28
    floors = 4
    cols = 3
    inner_w = bx1 - bx0
    for r in range(floors):
        for c in range(cols):
            wx = bx0 + 22 + c * ((inner_w - 44) // cols)
            wy = by0 + 28 + r * ((by1 - by0 - 40) // floors)
            d.rectangle((wx, wy, wx + win_w, wy + win_h), fill=CREAM + (40,), outline=BAR + (200,), width=2)
            d.line((wx + win_w // 2, wy, wx + win_w // 2, wy + win_h), fill=BAR + (160,), width=1)

    # terreno
    d.rectangle((x0 + 24, by1, x1 - 20, by1 + 8), fill=CREAM + (200,))

    # cartiglio dei due mesi
    stamp = Image.new("RGBA", (220, 78), (0, 0, 0, 0))
    sd = ImageDraw.Draw(stamp)
    sd.rounded_rectangle((4, 6, 210, 68), radius=4, fill=(250, 250, 249, 235), outline=RED + (255,), width=3)
    sf = font(FONT_SANS, 28)
    sd.text((28, 20), "2 MESI", font=sf, fill=RED + (255,))
    stamp = stamp.rotate(-8, expand=True, resample=Image.Resampling.BICUBIC)
    overlay.alpha_composite(stamp, (bx0 + 8, by1 - 36))

    base.alpha_composite(overlay)


def render(w: int, h: int, headline: list[str], deck: str, logo_w: int, sizes: dict) -> Image.Image:
    img = Image.new("RGBA", (w, h), INK + (255,))
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, w, 8), fill=RED)
    d.rectangle((0, h - 8, w, h), fill=RED)

    panel_x = int(w * 0.56)
    draw_facade(img, (panel_x, 8, w, h - 8))

    d = ImageDraw.Draw(img)
    kicker = font(FONT_SANS, sizes["kicker"])
    d.text((48, sizes["kicker_y"]), "18 DICEMBRE 2026", font=kicker, fill=RED)
    section = font(FONT_SANS_MED, sizes["kicker"] - 1)
    d.text((48, sizes["kicker_y"] + sizes["kicker"] + 8), "NORMATIVA  ·  CANTIERE", font=section, fill=MUTED)

    hy = sizes["head_y"]
    hf = font(FONT_SERIF, sizes["head"])
    for line in headline:
        d.text((46, hy), line, font=hf, fill=WHITE)
        hy += sizes["head"] + sizes["leading"]

    df = font(FONT_SANS_MED, sizes["deck"])
    # deck può andare su due righe se lungo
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
        ["Due mesi.", "Il cantiere", "non cambia."],
        "Parere motivato sulla direttiva case green",
        460,
        {"kicker": 18, "kicker_y": 36, "head": 64, "head_y": 118, "leading": 4, "deck": 20},
    )
    save_pair(
        hero,
        COVER_DIR / f"{SLUG}.jpg",
        COVER_DIR / f"{SLUG}.webp",
    )
    og = render(
        1200,
        630,
        ["Due mesi.", "Il cantiere", "non cambia."],
        "Parere motivato sulla direttiva case green",
        420,
        {"kicker": 16, "kicker_y": 28, "head": 58, "head_y": 100, "leading": 2, "deck": 18},
    )
    og_path = OG_DIR / f"{SLUG}.webp"
    OG_DIR.mkdir(parents=True, exist_ok=True)
    og.save(og_path, "WEBP", quality=74, method=6)
    for p in (COVER_DIR / f"{SLUG}.jpg", COVER_DIR / f"{SLUG}.webp", og_path):
        print(f"{p.name} {p.stat().st_size} bytes")


if __name__ == "__main__":
    main()
