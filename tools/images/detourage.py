# Détoure une image générée sur fond vert (#00FF00) et l'enregistre en WebP transparent.
# Usage : python tools/images/detourage.py entree.png sortie.webp [largeur_en_pixels]
# Nécessite Pillow : pip install pillow
import sys
from PIL import Image, ImageChops, ImageDraw, ImageFilter


def key(src):
    im = Image.open(src).convert("RGB")
    r, g, b = im.split()
    dom = ImageChops.subtract(g, ImageChops.lighter(r, b))
    green = dom.point(lambda v: 255 if v > 45 else 0)
    w, h = im.size
    for s in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1), (w // 2, 0), (w // 2, h - 1), (0, h // 2), (w - 1, h // 2)]:
        if green.getpixel(s) == 255:
            ImageDraw.floodfill(green, s, 128)
    bg = green.point(lambda v: 255 if v == 128 else 0)
    strict = ImageChops.multiply(dom.point(lambda v: 255 if v > 110 else 0), g.point(lambda v: 255 if v > 170 else 0))
    bg = ImageChops.lighter(bg, strict.filter(ImageFilter.MaxFilter(3)))
    alpha = ImageChops.invert(bg).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.9))
    near = bg.filter(ImageFilter.MaxFilter(11))
    g = Image.composite(ImageChops.darker(g, ImageChops.lighter(r, b)), g, near)
    return Image.merge("RGBA", (r, g, b, alpha))


if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit(__doc__ or "Usage : python tools/images/detourage.py entree.png sortie.webp [largeur]")
    im = key(sys.argv[1])
    im = im.crop(im.split()[3].point(lambda v: 255 if v > 8 else 0).getbbox())
    if len(sys.argv) > 3:
        w = int(sys.argv[3]); im = im.resize((w, round(im.size[1] * w / im.size[0])), Image.LANCZOS)
    im.save(sys.argv[2], "WEBP", quality=84, method=6)
    print(sys.argv[2], im.size)
