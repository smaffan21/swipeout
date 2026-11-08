"""Generate the Swipeout icon: assets/swipeout.ico (+ swipeout-256.png for review).

Design: rounded ink square, a heavy condensed bone "S" and a thick red "/"
beside it - the "S/" monogram from the header mark "SWIPEOUT/".
Below 32px the S turns to mush, so small sizes carry only the red slash.
"""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, "assets")
SIZES = [16, 24, 32, 48, 64, 128, 256]

INK = "#15130f"
BONE = "#ece6da"
RED = "#d63a1a"

FONTS = [
    os.path.join(os.environ.get("WINDIR", r"C:\Windows"), "Fonts", "bahnschrift.ttf"),
    os.path.join(os.environ.get("WINDIR", r"C:\Windows"), "Fonts", "impact.ttf"),
    os.path.join(os.environ.get("WINDIR", r"C:\Windows"), "Fonts", "arialbd.ttf"),
]


def load_font(px):
    for f in FONTS:
        if not os.path.isfile(f):
            continue
        try:
            font = ImageFont.truetype(f, px)
            try:
                font.set_variation_by_axes([700, 75])  # bold, condensed (Bahnschrift)
            except Exception:
                pass
            return font
        except Exception:
            continue
    return ImageFont.load_default(px)


def draw(size):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=round(size * 0.18), fill=INK)

    sw = size * 0.12          # slash stroke width
    slant = size * 0.28       # bottom->top horizontal shift (a "/" slants right)
    h = size * 0.62           # glyph height
    top = (size - h) / 2
    slash_w = slant + sw

    def slash(cx):
        bx, tx = cx - slant / 2, cx + slant / 2
        d.polygon([(bx - sw / 2, top + h), (bx + sw / 2, top + h),
                   (tx + sw / 2, top), (tx - sw / 2, top)], fill=RED)

    if size < 32:
        slash(size / 2)
        return img

    # "S" sized to the glyph height
    px = int(size * 0.8)
    for _ in range(8):
        font = load_font(px)
        b = d.textbbox((0, 0), "S", font=font)
        s_h, s_w = b[3] - b[1], b[2] - b[0]
        if abs(s_h - h) <= size * 0.03:
            break
        px = int(px * h / s_h)

    gap = size * 0.045
    group_w = s_w + gap + slash_w
    s_x = (size - group_w) / 2 - b[0]
    s_y = top + (h - s_h) / 2 - b[1]
    d.text((s_x, s_y), "S", font=font, fill=BONE)
    slash(s_x + b[0] + s_w + gap + slash_w / 2)
    return img


def main():
    os.makedirs(ASSETS, exist_ok=True)
    images = [draw(s) for s in SIZES]
    images[-1].save(os.path.join(ASSETS, "swipeout-256.png"))
    images[-1].save(  # Pillow embeds a provided frame for every requested size
        os.path.join(ASSETS, "swipeout.ico"),
        format="ICO",
        sizes=[(s, s) for s in SIZES],
        append_images=images[:-1],
    )
    print("wrote", os.path.join(ASSETS, "swipeout.ico"), "+ swipeout-256.png")


if __name__ == "__main__":
    main()
