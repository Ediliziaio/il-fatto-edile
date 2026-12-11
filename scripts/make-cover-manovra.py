#!/usr/bin/env python3
"""Copertina originale e immagine Open Graph per l'articolo dell'11 dicembre 2026."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path("/workspace")
SLUG = "manovra-2027-condono-salva-milano-cantiere"
COVER_DIR = ROOT / "public" / "images" / "covers"
OG_DIR = ROOT / "public" / "images" / "og"
LOGO = ROOT / "public" / "images" / "logo.png"

RED = (185, 28, 28)
RED_DEEP = (127, 29, 29)
INK = (12, 12, 12)
PANEL = (22, 22, 24)
WHITE = (250, 250, 249)
MUTED = (196, 196, 194)
LINE = (255, 255, 255, 70)
CREAM = (232, 226, 214)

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
    # tratti del marchio molto sottili: un leggero contrasto li rende leggibili in copertina
    return resized.filter(ImageFilter.UnsharpMask(radius=1.2, percent=160, threshold=2))


def draw_scaffold(base: Image.Image, box: tuple[int, int, int, int]) -> None:
    """Motivo geometrico originale: ponteggio fermo e sbarra, senza fotografie."""
    x0, y0, x1, y1 = box
    overlay = Image.new("RGBA", base.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    d.rectangle(box, fill=PANEL + (255,))
    d.rectangle((x0, y0, x0 + 8, y1), fill=RED + (255,))

    # griglia da cantiere
    for x in range(x0 + 36, x1 - 10, 46):
        d.line((x, y0 + 28, x, y1 - 36), fill=(255, 255, 255, 42), width=2)
    for y in range(y0 + 48, y1 - 20, 38):
        d.line((x0 + 24, y, x1 - 18, y), fill=(255, 255, 255, 34), width=2)
    # diagonali di controvento su due campate
    for i, x in enumerate(range(x0 + 36, x0 + 36 + 46 * 4, 46)):
        if i % 2 == 0:
            d.line((x, y0 + 86, x + 46, y0 + 162), fill=RED + (210,), width=3)
        else:
            d.line((x + 46, y0 + 86, x, y0 + 162), fill=(255, 255, 255, 90), width=2)

    # impalcato
    deck_y = y0 + 168
    d.rectangle((x0 + 28, deck_y, x1 - 22, deck_y + 10), fill=CREAM + (230,))
    # parapetto
    d.line((x0 + 28, deck_y - 28, x1 - 22, deck_y - 28), fill=WHITE + (180,), width=3)
    d.line((x0 + 28, deck_y - 14, x1 - 22, deck_y - 14), fill=WHITE + (120,), width=2)

    # sbarra di cantiere fermo
    bar_y = y1 - 118
    d.rectangle((x0 + 48, bar_y, x0 + 64, y1 - 42), fill=WHITE + (230,))
    d.rectangle((x1 - 78, bar_y, x1 - 62, y1 - 42), fill=WHITE + (230,))
    d.polygon(
        [
            (x0 + 56, bar_y + 8),
            (x1 - 70, bar_y + 36),
            (x1 - 70, bar_y + 52),
            (x0 + 56, bar_y + 24),
        ],
        fill=RED + (255,),
    )
    # strisce sulla sbarra
    for i in range(6):
        sx = x0 + 90 + i * 42
        d.line((sx, bar_y + 14, sx + 16, bar_y + 30), fill=WHITE + (220,), width=4)

    # cartiglio «bozza», non un documento reale
    card = (x0 + 54, y0 + 210, x0 + 210, y0 + 318)
    d.rounded_rectangle(card, radius=6, fill=(250, 250, 249, 235))
    d.rounded_rectangle(card, radius=6, outline=RED + (255,), width=2)
    cx = (card[0] + card[2]) // 2
    cy = (card[1] + card[3]) // 2
    # timbro ruotato disegnato a parte
    stamp = Image.new("RGBA", (180, 64), (0, 0, 0, 0))
    sd = ImageDraw.Draw(stamp)
    sd.rounded_rectangle((4, 8, 172, 54), radius=4, outline=RED + (255,), width=3)
    sf = font(FONT_SANS, 22)
    sd.text((28, 18), "BOZZA", font=sf, fill=RED + (255,))
    stamp = stamp.rotate(12, expand=True, resample=Image.Resampling.BICUBIC)
    overlay.alpha_composite(stamp, (card[0] + 8, card[1] + 18))

    base.alpha_composite(overlay)


def render(w: int, h: int, headline: list[str], deck: str, logo_w: int, sizes: dict) -> Image.Image:
    img = Image.new("RGBA", (w, h), INK + (255,))
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, w, 8), fill=RED)
    d.rectangle((0, h - 8, w, h), fill=RED)

    panel_x = int(w * 0.60)
    draw_scaffold(img, (panel_x, 8, w, h - 8))

    d = ImageDraw.Draw(img)
    kicker = font(FONT_SANS, sizes["kicker"])
    d.text((48, sizes["kicker_y"]), "11 DICEMBRE 2026", font=kicker, fill=RED)
    section = font(FONT_SANS_MED, sizes["kicker"] - 1)
    d.text((48, sizes["kicker_y"] + sizes["kicker"] + 8), "NORMATIVA  ·  CANTIERE", font=section, fill=MUTED)

    hy = sizes["head_y"]
    hf = font(FONT_SERIF, sizes["head"])
    for line in headline:
        d.text((46, hy), line, font=hf, fill=WHITE)
        hy += sizes["head"] + sizes["leading"]

    df = font(FONT_SANS_MED, sizes["deck"])
    d.text((48, hy + 8), deck, font=df, fill=CREAM)

    mark = logo_mark(logo_w)
    img.alpha_composite(mark, (48, h - mark.height - 36))
    return img.convert("RGB")


def save_pair(img: Image.Image, jpg: Path, webp: Path, webp_q: int = 78) -> None:
    jpg.parent.mkdir(parents=True, exist_ok=True)
    img.save(jpg, "JPEG", quality=84, optimize=True, progressive=True)
    img.save(webp, "WEBP", quality=webp_q, method=6)


def main() -> None:
    hero = render(
        1200,
        675,
        ["Il cantiere", "non riparte"],
        "Condono e Salva Milano  ·  la bozza non è legge",
        500,
        {"kicker": 18, "kicker_y": 48, "head": 78, "head_y": 150, "leading": 8, "deck": 22},
    )
    save_pair(
        hero,
        COVER_DIR / f"{SLUG}.jpg",
        COVER_DIR / f"{SLUG}.webp",
    )
    og = render(
        1200,
        630,
        ["Il cantiere", "non riparte"],
        "Condono e Salva Milano  ·  la bozza non è legge",
        460,
        {"kicker": 16, "kicker_y": 40, "head": 68, "head_y": 128, "leading": 6, "deck": 20},
    )
    og_path = OG_DIR / f"{SLUG}.webp"
    OG_DIR.mkdir(parents=True, exist_ok=True)
    og.save(og_path, "WEBP", quality=76, method=6)
    for p in (COVER_DIR / f"{SLUG}.jpg", COVER_DIR / f"{SLUG}.webp", og_path):
        print(f"{p.name} {p.stat().st_size} bytes")


if __name__ == "__main__":
    main()
