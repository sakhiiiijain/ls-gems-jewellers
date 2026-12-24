"""Prepares catalogue photographs so they share one set.

  python3 scripts/grade-photos.py <folder of originals> public/images/pieces

Black grounds are lifted to the site's espresso, so pieces float on the page;
white grounds are warmed to ivory. Stretched padding is trimmed. Pieces are
never retouched, recoloured or upscaled beyond 1.3x.
"""
import sys, glob, os
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd

ESP = np.array([33, 21, 15], float)
IVORY = np.array([247, 243, 234], float)
CARD = (1000, 1250)
# True photo width inside stretched padding, and where the card crop should start: (x0, x1, y0)
BUSTS = {
    "necklace-rani-haar-gaja": (.265, .745, .37), "necklace-rani-haar-jadeite-gaja": (.27, .745, .37),
    "necklace-mayur-grand-trousseau-combo": (.25, .755, .33), "necklace-meenakari-dholna-haar": (.26, .738, .37),
    "necklace-kamal-gajaraj-hasli-76": (.135, .865, .04),
}
# Card window for pieces shot on props: (left, top, width) of the square original.
WINDOW = {
    "kada-dual-rail": (.2, .14, .6), "kada-fluted": (.16, .2, .6), "kada-geometric-bypass": (.2, .2, .6), "kada-geometric-facet": (.17, .2, .6),
    "kada-geometric-rhodium": (.19, .15, .6), "kada-greek": (.1, .19, .62), "kada-jaali": (.17, .18, .58),
    "bracelet-byzantine": (.02, .02, .76), "bracelet-heavy-lion": (0, .02, .78), "bracelet-royal-lion": (.02, .01, .78), "bracelet-trio": (.02, 0, .76),
    "bracelet-lion-tiger": (.08, .1, .72), "necklace-zewar": (.15, 0, .8), "necklace-hasli": (.14, 0, .8), "chain-imperial": (.13, 0, .8), "chain-nawabi": (.13, 0, .8),
}
CLEAR = ("hathphool", "mangalsutra", "kada-faceted")  # flat ground runs into the corner behind the house mark
SIDEWAYS = ("necklace-mayur-paisley-floret-collar-suite-37g-tag", "necklace-padma-sunburst-rosette-collar-suite-38g-ref")
TEXTURED = ("chain-greek-key", "chain-imperial-filigree", "chain-maharaja", "chain-nawabi", "kada-faceted-floret", "kada-jaali", "bracelet-lion-tiger")

# The first carries another company's watermark ("SAJ JEWELLERY"); the others are poor duplicates.
SKIP = ("kada-maharani-melon-floret-gem-pair-angle", "chain-dual-tone-twisted-marquise-31g-tag", "necklace-padma-sunburst-rosette-collar-suite-38g-ref")

def espresso(a): return np.maximum(a, ESP)
def warm(a):
    ground = np.percentile(a.reshape(-1, 3), 90, axis=0)
    return a * np.clip(IVORY / np.maximum(ground, 1), .86, 1.04) if ground.min() > 200 else a

def save(a, path, q=86): Image.fromarray(np.clip(a, 0, 255).astype("uint8")).save(path, quality=q, optimize=True, progressive=True)

def trim(im):
    """Drop flat borders whatever their colour."""
    a = np.asarray(im, float); c = a[4:12, 4:12].mean((0, 1)); d = np.abs(a - c).max(2) > 7
    rows, cols = np.where(d.mean(1) > .4)[0], np.where(d.mean(0) > .4)[0]
    return im.crop((cols[0] + 4, rows[0] + 4, cols[-1] - 3, rows[-1] - 3)) if len(rows) > 200 and len(cols) > 200 else im

def cut(im, ratio, cx=.5, y0=None):
    w, h = im.size
    if w / h > ratio: nw = h * ratio; x = min(max(cx * w - nw / 2, 0), w - nw); return im.crop((int(x), 0, int(x + nw), h))
    nh = w / ratio; y = (h - nh) / 2 if y0 is None else min(y0 * h, h - nh); return im.crop((0, int(y), w, int(y + nh)))

def work(job):
    src, out = job; name = os.path.splitext(os.path.basename(src))[0]; dst = f"{out}/{name}.jpg"
    im = Image.open(src).convert("RGB")
    if name.endswith(("-tag", "-ref", "-angle", "-detail")):
        im = trim(im)
        if name in SIDEWAYS: im = im.rotate(90, expand=True)
        a = np.asarray(im, float); save(espresso(a) if (a.max(2) < 40).mean() > .15 else a, dst); return name, "alt"
    if name in BUSTS:
        x0, x1, y0 = BUSTS[name]; full = im.crop((int(x0 * 1024), 36, int(x1 * 1024), 988))
        save(warm(np.asarray(full, float)), f"{out}/{name}-full.jpg"); save(warm(np.asarray(cut(full, .8, y0=y0), float)), dst); return name, "bust"
    im = im.crop((38, 38, 986, 986)); a = np.asarray(im, float); n = len(a)
    edge = np.concatenate([a[:, :30].reshape(-1, 3), a[-30:].reshape(-1, 3)])
    if np.median(edge.max(1)) > 45 or name.startswith(TEXTURED) or name.startswith("mangalsutra"):
        dark = np.median(edge.max(1)) < 60
        if name.startswith(CLEAR):
            x, y = int(n * (.63 if 'kada' in name else .7)), int(n * .27); a[:y, x:] = nd.gaussian_filter1d(np.repeat(a[y:y + 1, x:], y, 0), 8, axis=1) if not dark else 0
            im = Image.fromarray(a.astype("uint8"))
        win = next((v for k, v in WINDOW.items() if name.startswith(k)), (.1, 0, .8)); w = win[2] * n
        card = im.crop((int(win[0] * n), int(win[1] * n), int(win[0] * n + w), int(min(n, win[1] * n + w * 1.25))))
        if win[2] < .7: save(warm(np.asarray(im, float)), f"{out}/{name}-full.jpg")
        save(espresso(np.asarray(card, float)) if dark else warm(np.asarray(card, float)), dst); return name, "crop"
    # Dark ground: find the piece, frame it, set it on flat espresso.
    m = nd.binary_dilation(a.max(2) > 62, iterations=2 if name.startswith('mathapatti') else 3); lab, k = nd.label(m); keep = np.zeros_like(m)
    for i, s in enumerate(nd.find_objects(lab), 1):
        y0, y1, x0, x1 = s[0].start / n, s[0].stop / n, s[1].start / n, s[1].stop / n
        mark = x0 > .66 and y1 < .32 and x1 - x0 < .17 and y1 - y0 < .22
        if name.startswith("mathapatti"): mark = x0 > .74 and y1 < .24 and (y1 - y0 > .09 or y1 < .15)
        elif name.startswith("necklace"): mark = (mark and not (y0 > .16 and x0 < .72)) or (x0 > .76 and y1 < .45 and x1 - x0 < .17 and .08 < y1 - y0 < .22)
        if not mark and (lab[s] == i).sum() > 120: keep[s] |= lab[s] == i
    soft = nd.gaussian_filter(nd.binary_dilation(keep, iterations=14).astype(float), 6)[..., None]
    b = espresso(a) * soft + ESP * (1 - soft)
    ys, xs = np.where(keep); x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    k = min(CARD[0] * .84 / (x1 - x0), CARD[1] * .8 / (y1 - y0), 1.3)
    piece = Image.fromarray(b.astype("uint8")).crop((max(0, x0 - 12), max(0, y0 - 12), min(n, x1 + 12), min(n, y1 + 12)))
    piece = piece.resize((round(piece.width * k), round(piece.height * k)), Image.LANCZOS)
    card = Image.new("RGB", CARD, tuple(int(v) for v in ESP)); card.paste(piece, ((CARD[0] - piece.width) // 2, (CARD[1] - piece.height) // 2))
    card.save(dst, quality=88, optimize=True, progressive=True); return name, "float"

if __name__ == "__main__":
    files = [f for f in sorted(glob.glob(sys.argv[1] + "/*.jpg")) if not os.path.basename(f).startswith(("category-", "editorial-", *SKIP))]
    with ProcessPoolExecutor() as ex:
        for r in ex.map(work, [(f, sys.argv[2]) for f in files]): print(*r)
