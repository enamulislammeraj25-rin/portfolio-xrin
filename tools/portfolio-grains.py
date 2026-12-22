"""Builds public/img/portfolio/grains.webp, the texture behind the Portfolio opening (GrainStage.astro).

Each scene is one real photo, model output or map from the site, resampled to W x H grains.
Left half of the atlas: colour. Right half: relief height, 0 = no grain here.
Run from the repo root:  python3 tools/portfolio-grains.py
Needs Pillow, numpy and pdftoppm (for the ICACE paper page).
"""
import subprocess, tempfile, os
import numpy as np
from PIL import Image, ImageFilter

W, H = 400, 300
TITLE, ABSTRACT = (.088, .205), (.3, .558)   # vertical extents on page 1, as a share of its height
IMG = 'public/img/'
rng = np.random.default_rng(7)


aspect = {}   # true width / height of each picture; GrainStage.astro uses it so nothing looks stretched


def fit(im, box, name):
    w, h = im.size
    im = im.crop((int(box[0] * w), int(box[1] * h), int(box[2] * w), int(box[3] * h)))
    aspect[name] = round(im.width / im.height, 3)
    return im.resize((W, H), Image.LANCZOS)


def smooth_noise(n, seed):
    r = np.random.default_rng(seed)
    a = Image.fromarray((r.random((n * 3 // 4 + 2, n + 2)) * 255).astype('uint8'))
    return np.asarray(a.resize((W, H), Image.BICUBIC), float) / 255


def ragged(seed, asp, reach=.15):
    """Photo edge that breaks up into loose grains instead of a straight frame."""
    x = np.minimum(np.linspace(0, 1, W), np.linspace(1, 0, W))[None, :] * asp
    y = np.minimum(np.linspace(0, 1, H), np.linspace(1, 0, H))[:, None]
    d = np.minimum(np.broadcast_to(x, (H, W)), np.broadcast_to(y, (H, W)))
    edge = d / reach + (smooth_noise(9, seed) - .5) * .9
    return rng.random((H, W)) < np.clip(edge, 0, 1) ** 1.2


def lum(a):
    return (a * [.299, .587, .114]).sum(-1) / 255


def blur(a, r):
    return np.asarray(Image.fromarray(np.clip(a * 255, 0, 255).astype('uint8')).filter(ImageFilter.GaussianBlur(r)), float) / 255


def grade(a, gain=1.12, sat=1.18):
    g = lum(a)[..., None] * 255
    return np.clip((g + (a - g) * sat) * gain, 0, 255)


def photo(name, path, box, seed, depth):
    a = np.asarray(fit(Image.open(path).convert('RGB'), box, name), float)
    v = np.linspace(0, 1, H)[:, None] * np.ones((1, W))
    h = depth(blur(lum(a), 1.2), v)
    return grade(a), np.where(ragged(seed, aspect[name]), .06 + .94 * np.clip(h, 0, 1), 0)


def dmdp():
    a = np.asarray(fit(Image.open(IMG + 'research/dmdp-elevation.webp'), (0, 0, 1, 1), 'dmdp'), float)
    rgb, al = a[..., :3], a[..., 3]
    # the map's colour ramp runs green -> yellow -> red with elevation, so red minus green gives the relief
    e = np.clip((rgb[..., 0] - rgb[..., 1] + 130) / 330, 0, 1)
    return grade(rgb, 1.25, 1.05), np.where(al > 120, .08 + .92 * blur(e, 1.6), 0)


def mesh():
    im = Image.open(IMG + 'work/mesh.webp').convert('RGB').crop((84, 22, 1114, 524))
    aspect['mesh'] = round(im.width / im.height, 3)
    a = np.asarray(im.resize((W, H), Image.LANCZOS), float)
    # each soil layer sits at its own depth, so the section opens like a stack of slabs
    keys = [((144, 238, 144), .46), ((255, 255, 90), .62), ((152, 255, 255), .52), ((255, 160, 235), .3), ((255, 200, 170), .12), ((190, 235, 250), .72)]
    ref = np.array([k for k, _ in keys], float); dep = np.array([d for _, d in keys])
    row = np.median(a[:, 100:], axis=1)                       # layers are level, so one depth per row
    h = np.repeat(dep[((row[:, None] - ref) ** 2).sum(-1).argmin(-1)][:, None], W, 1)
    frame = (a[..., 2] > a[..., 1] + 60) & (a[..., 0] < 190) & (np.arange(W)[None, :] < 60)   # wall, struts, columns
    a = np.where(frame[..., None], np.clip(a * .55 + [70, 95, 125], 0, 255), a)               # lifted so blue reads on dark
    h = np.where(frame, .98, h)
    return grade(a, .97, 1.25), .05 + .95 * h


def bulb():
    im = Image.open(IMG + 'work/p3d-pexcess-distribution.webp').convert('RGB').crop((190, 145, 1130, 800))
    a = np.asarray(fit(im, (0, 0, 1, 1), 'bulb'), float)
    ink = a.min(-1) < 236
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    heat = np.clip((r - b) / 255 * .5 + .5, 0, 1) * (np.ptp(a, axis=-1) > 60)
    line = lum(a) < .75
    c = np.where((np.ptp(a, axis=-1) < 60)[..., None], [150, 176, 214], a)   # mesh lines read on dark
    c = np.where(((b > r + 40) & (b > g + 20))[..., None], np.clip(c * .7 + [70, 95, 90], 0, 255), c)
    return grade(c, 1.15, 1.1), np.where(ink, .1 + .9 * blur(heat, 1.5), 0)


def paper():
    with tempfile.TemporaryDirectory() as t:
        pdf = 'public/files/icace-2024/meraj-2024-icace-single-pile-sloping-ground.pdf'
        subprocess.run(['pdftoppm', '-r', '130', '-f', '1', '-l', '1', '-gray', pdf, t + '/p'], check=True)
        im = Image.open(t + '/' + os.listdir(t)[0]).convert('L')
    w, h = im.size
    # title and authors, then the abstract; the e-mail lines between them are left out
    cut = lambda y0, y1: im.crop((int(.1 * w), int(y0 * h), int(.9 * w), int(y1 * h)))
    top, body = cut(*TITLE), cut(*ABSTRACT)
    sheet = Image.new('L', (top.width, top.height + body.height), 255)
    sheet.paste(top, (0, 0)); sheet.paste(body, (0, top.height))
    os.makedirs(IMG + 'portfolio', exist_ok=True)
    sheet.save(IMG + 'portfolio/icace-paper.webp', quality=82, method=6)
    a = 1 - np.asarray(fit(sheet, (0, 0, 1, 1), 'paper'), float) / 255
    ink = np.clip(a * 1.9, 0, 1)
    c = np.array([244, 226, 192]) * (.35 + .65 * ink[..., None])
    return c, np.where(rng.random((H, W)) < ink * 1.35, .5 + .4 * ink, 0)


scenes = [
    ('classroom', photo('classroom', IMG + 'work/crack2.webp', (.06, .03, .98, 1), 3, lambda l, v: .25 + .3 * l + .5 * np.clip((v - .78) / .22, 0, 1))),
    ('ert', photo('ert', IMG + 'work/ert-electrode-line.webp', (.05, .14, .95, 1), 11, lambda l, v: .1 + .72 * v ** 1.6 + .2 * l)),
    ('pile', photo('pile', IMG + 'covers/pile-test-setup.webp', (0, 0, 1, 1), 5, lambda l, v: .15 + .45 * l + .35 * v)),
    ('mesh', mesh()),
    ('bulb', bulb()),
    ('dmdp', dmdp()),
    ('paper', paper()),
]
atlas = np.zeros((H * len(scenes), W * 2, 3), 'uint8')
for i, (name, (c, h)) in enumerate(scenes):
    atlas[i * H:(i + 1) * H, :W] = np.where(h[..., None] > 0, c, blur(lum(c), 3)[..., None] * 120)
    # heights keep clear of the 0 / 1 threshold so compression cannot flip a grain on or off
    atlas[i * H:(i + 1) * H, W:] = np.where(h > 0, 60 + 195 * h, 0)[..., None]
    print(name, f'{(h > 0).mean():.0%} grains in use')
os.makedirs(IMG + 'portfolio', exist_ok=True)
Image.fromarray(atlas).save(IMG + 'portfolio/grains.webp', quality=84, method=6)
print(os.path.getsize(IMG + 'portfolio/grains.webp') // 1024, 'KB')
print('aspect', [aspect[n] for n, _ in scenes])

