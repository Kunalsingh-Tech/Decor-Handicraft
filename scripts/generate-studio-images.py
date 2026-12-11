import os
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "images", "studio")
os.makedirs(OUT_DIR, exist_ok=True)

WIDTH, HEIGHT = 640, 800  # 4:5 luxury portrait studio ratio

COLLECTIONS = [
    ("brass-bowls", "bowl", "brass"),
    ("brass-vases", "vase", "brass"),
    ("decorative-trays", "tray", "brass"),
    ("resin-bowls", "bowl", "resin"),
    ("horn-mugs", "mug", "horn"),
    ("decorative-spoons", "spoon", "brass"),
    ("candle-holders", "candle", "brass"),
    ("metal-sculptures", "sculpture", "bronze"),
    ("luxury-home-decor", "sculpture", "brass"),
    ("table-accessories", "tray", "copper"),
    ("wall-decor", "wall", "brass"),
    ("decorative-boxes", "box", "brass"),
    ("copper-handicrafts", "vase", "copper"),
    ("antique-handicrafts", "bowl", "antique"),
    ("kitchen-dining", "spoon", "copper"),
    ("gift-collections", "box", "copper"),
    ("artisan-objects", "sculpture", "antique"),
    ("interior-accessories", "candle", "obsidian"),
]

MATERIALS = {
    "brass": {"base": np.array([175, 138, 72]), "spec": np.array([250, 228, 175]), "rim": np.array([218, 182, 112]), "grain": 0.08},
    "copper": {"base": np.array([178, 102, 54]), "spec": np.array([248, 195, 150]), "rim": np.array([215, 132, 74]), "grain": 0.07},
    "bronze": {"base": np.array([112, 92, 68]), "spec": np.array([215, 185, 135]), "rim": np.array([185, 152, 98]), "grain": 0.10},
    "antique": {"base": np.array([138, 110, 62]), "spec": np.array([225, 198, 138]), "rim": np.array([196, 158, 92]), "grain": 0.14},
    "resin": {"base": np.array([48, 44, 42]), "spec": np.array([224, 196, 145]), "rim": np.array([201, 169, 110]), "grain": 0.04},
    "horn": {"base": np.array([72, 56, 42]), "spec": np.array([232, 212, 184]), "rim": np.array([188, 156, 112]), "grain": 0.11},
    "obsidian": {"base": np.array([42, 40, 38]), "spec": np.array([216, 186, 132]), "rim": np.array([195, 160, 96]), "grain": 0.06},
}

ANGLES = ["front", "side", "top", "texture", "lifestyle", "scale"]

# Precompute normalized grid
yy, xx = np.mgrid[0:HEIGHT, 0:WIDTH].astype(np.float32)
nx = (xx - WIDTH / 2.0) / (WIDTH / 2.0)
ny = (yy - HEIGHT * 0.48) / (WIDTH / 2.0)


def make_backdrop(variant_idx: int, angle: str) -> np.ndarray:
    img = np.zeros((HEIGHT, WIDTH, 3), dtype=np.float32)
    # Obsidian base (#080808 -> 8, 8, 8)
    img[:, :] = np.array([8.0, 8.0, 8.0])

    # Volumetric gold studio spotlight behind object
    lx = -0.15 + 0.12 * (variant_idx % 3 - 1)
    ly = -0.18 if angle != "top" else 0.0
    dist = np.sqrt((nx - lx) ** 2 + (ny - ly) ** 2)
    glow = np.exp(-dist * 1.9) * (0.28 if angle != "lifestyle" else 0.36)
    img += glow[:, :, None] * np.array([201.0, 169.0, 110.0])

    # Subtle floor plane horizon reflection
    if angle in ("front", "side", "lifestyle", "scale"):
        floor_mask = np.clip((yy - HEIGHT * 0.68) / (HEIGHT * 0.32), 0.0, 1.0)
        horizon_line = np.exp(-((yy - HEIGHT * 0.68) / 8.0) ** 2) * 14.0
        img += (floor_mask[:, :, None] * np.array([12.0, 10.0, 8.0])) + horizon_line[:, :, None] * np.array([0.8, 0.68, 0.45])

    return img


def shade_object(mask: np.ndarray, normal_x: np.ndarray, normal_y: np.ndarray, normal_z: np.ndarray,
                 mat_key: str, variant_idx: int, angle: str, seed: int) -> np.ndarray:
    mat = MATERIALS[mat_key]
    rng = np.random.default_rng(seed)

    # Light direction depends on variant & angle
    ld_x = -0.45 + 0.25 * (variant_idx - 1)
    ld_y = -0.55 if angle != "side" else -0.35
    ld_z = 0.70
    norm_l = math.sqrt(ld_x * ld_x + ld_y * ld_y + ld_z * ld_z)
    ld_x, ld_y, ld_z = ld_x / norm_l, ld_y / norm_l, ld_z / norm_l

    # Hammered or brushed texture perturbation
    if angle == "texture":
        freq = 32.0
    else:
        freq = 16.0 + variant_idx * 4.0

    hammer = np.sin(nx * freq + variant_idx) * np.cos(ny * freq) * mat["grain"]
    noise = rng.normal(0.0, 0.025, (HEIGHT, WIDTH)).astype(np.float32)

    px = np.clip(normal_x + hammer + noise, -1.0, 1.0)
    py = np.clip(normal_y + hammer * 0.8 + noise, -1.0, 1.0)
    pz = np.sqrt(np.clip(1.0 - px * px - py * py, 0.02, 1.0))

    ndotl = np.clip(px * ld_x + py * ld_y + pz * ld_z, 0.0, 1.0)
    # Fresnel rim light
    fresnel = np.power(1.0 - np.clip(pz, 0.0, 1.0), 2.4)
    # Specular highlight
    hx, hy, hz = ld_x, ld_y, ld_z + 1.0
    hn = math.sqrt(hx * hx + hy * hy + hz * hz)
    ndoth = np.clip(px * (hx / hn) + py * (hy / hn) + pz * (hz / hn), 0.0, 1.0)
    spec_pow = 28.0 if mat_key in ("brass", "copper", "resin") else 16.0
    spec = np.power(ndoth, spec_pow)

    ambient = 0.14
    col = (
        mat["base"][None, None, :] * (ambient + ndotl[:, :, None] * 0.88)
        + mat["spec"][None, None, :] * spec[:, :, None] * 0.95
        + mat["rim"][None, None, :] * fresnel[:, :, None] * 0.68
    )
    # Subtle variant tint shift
    if variant_idx == 1:
        col *= np.array([1.03, 0.98, 0.92])
    elif variant_idx == 2:
        col *= np.array([0.88, 0.84, 0.80])

    return np.where(mask[:, :, None], col, 0.0)


def silhouette_mask(shape: str, angle: str, v_idx: int):
    # Scale / offset based on angle
    if angle == "texture":
        # Full zoomed-in curved surface
        r2 = (nx * 0.45) ** 2 + (ny * 0.45) ** 2
        mask = np.ones((HEIGHT, WIDTH), dtype=bool)
        return mask, nx * 0.42, ny * 0.42, np.sqrt(np.clip(1.0 - r2, 0.1, 1.0))

    sx = 1.0 + (v_idx - 1) * 0.05
    sy = 1.0
    x = nx / sx
    y = ny / sy

    if angle == "side":
        x = (nx - 0.04) / (0.88 * sx)
    elif angle == "scale":
        x = (nx + 0.06) / 0.82
        y = (ny - 0.06) / 0.82
    elif angle == "lifestyle":
        x = (nx - 0.05) / 0.88
        y = (ny - 0.03) / 0.88

    if angle == "top" and shape in ("bowl", "tray", "vase", "candle", "box"):
        # Overhead circular/elliptical architectural view
        rad = 0.62 if shape in ("bowl", "tray") else 0.48
        d = np.sqrt(x * x + y * y)
        outer = d < rad
        inner = d < rad * 0.72
        rim = outer & (~inner)
        bowl_mask = outer
        # Concave inner + convex rim
        znx = np.where(rim, x / rad, -x / (rad * 0.9))
        zny = np.where(rim, y / rad, -y / (rad * 0.9))
        znz = np.sqrt(np.clip(1.0 - znx * znx - zny * zny, 0.05, 1.0))
        return bowl_mask, znx, zny, znz

    if shape == "bowl":
        # Sculptural pedestal bowl silhouette
        body = (np.abs(x) < 0.66 * np.sqrt(np.clip(1.0 - ((y + 0.1) / 0.56) ** 2, 0, 1))) & (y > -0.16) & (y < 0.36)
        pedestal = (np.abs(x) < 0.22 + 0.14 * np.clip((y - 0.34) / 0.22, 0, 1)) & (y >= 0.34) & (y < 0.54)
        rim_lip = (np.abs(x) < 0.68) & (y >= -0.20) & (y <= -0.14)
        mask = body | pedestal | rim_lip
        return mask, np.clip(x * 1.35, -0.95, 0.95), np.clip((y - 0.1) * 1.1, -0.95, 0.95), np.ones_like(x) * 0.6

    if shape == "vase":
        # Tall tapered architectural amphora / vase
        profile = 0.24 + 0.22 * np.sin(np.clip((y + 0.62) / 1.15, 0, 1) * math.pi) - 0.06 * np.cos((y + 0.62) * 5.0)
        mask = (np.abs(x) < profile) & (y > -0.62) & (y < 0.52)
        return mask, np.clip(x / np.maximum(profile, 0.1), -0.95, 0.95), np.clip(y * 0.65, -0.95, 0.95), np.ones_like(x) * 0.65

    if shape == "tray":
        # Sleek angled platter / architectural tray
        ellipse = (x / 0.78) ** 2 + ((y - 0.08) / 0.28) ** 2 < 1.0
        rim = (x / 0.80) ** 2 + ((y - 0.04) / 0.30) ** 2 < 1.0
        mask = ellipse | rim
        return mask, np.clip(x * 1.05, -0.9, 0.9), np.clip((y - 0.05) * 2.2, -0.9, 0.9), np.ones_like(x) * 0.7

    if shape == "mug":
        # Fluted horn mug with handle
        body = (np.abs(x + 0.06) < 0.34 - 0.04 * y) & (y > -0.45) & (y < 0.48)
        handle_outer = ((x - 0.28) ** 2 / 0.22 ** 2 + (y) ** 2 / 0.30 ** 2) < 1.0
        handle_inner = ((x - 0.26) ** 2 / 0.12 ** 2 + (y) ** 2 / 0.19 ** 2) < 1.0
        mask = body | (handle_outer & (~handle_inner))
        return mask, np.clip((x + 0.06) * 2.2, -0.95, 0.95), np.clip(y * 0.7, -0.95, 0.95), np.ones_like(x) * 0.6

    if shape == "spoon":
        # Ceremonial decorative spoon / ladle trio
        bowl_part = ((x / 0.28) ** 2 + ((y + 0.30) / 0.22) ** 2) < 1.0
        stem = (np.abs(x) < 0.045) & (y >= -0.12) & (y < 0.56)
        finial = ((x / 0.10) ** 2 + ((y - 0.56) / 0.08) ** 2) < 1.0
        mask = bowl_part | stem | finial
        return mask, np.clip(x * 2.5, -0.95, 0.95), np.clip(y * 0.8, -0.95, 0.95), np.ones_like(x) * 0.7

    if shape == "candle":
        # Tiered pillar candle holder / hurricane
        base = (np.abs(x) < 0.32) & (y > 0.36) & (y < 0.50)
        stem = (np.abs(x) < 0.08 + 0.05 * np.sin(y * 12)) & (y > -0.05) & (y <= 0.38)
        cup = (np.abs(x) < 0.26 + 0.06 * np.clip((-y) / 0.4, 0, 1)) & (y > -0.46) & (y <= -0.04)
        mask = base | stem | cup
        return mask, np.clip(x * 2.4, -0.95, 0.95), np.clip(y * 0.75, -0.95, 0.95), np.ones_like(x) * 0.65

    if shape == "wall":
        # Concentric solar / geometric wall medallion
        d = np.sqrt(x * x + y * y)
        outer_ring = (d < 0.66) & (d > 0.44)
        mid_ring = (d < 0.36) & (d > 0.22)
        core = d < 0.14
        rays = (d < 0.74) & (d > 0.42) & (np.abs(np.sin(np.arctan2(y, x) * 12.0)) > 0.78)
        mask = outer_ring | mid_ring | core | rays
        return mask, np.clip(x * 1.4, -0.95, 0.95), np.clip(y * 1.4, -0.95, 0.95), np.ones_like(x) * 0.7

    if shape == "box":
        # Architectural keepsake / organizer chest with stepped lid
        body = (np.abs(x) < 0.56) & (y > -0.18) & (y < 0.42)
        lid = (np.abs(x) < 0.58) & (y > -0.32) & (y <= -0.18)
        knob = (x * x + (y + 0.36) ** 2) < 0.07 ** 2
        mask = body | lid | knob
        return mask, np.clip(x * 1.3, -0.9, 0.9), np.clip((y + 0.05) * 1.2, -0.9, 0.9), np.ones_like(x) * 0.7

    # Default: sculpture (interlocking orbital Möbius / abstract bronze figure)
    d1 = np.sqrt((x + 0.10) ** 2 + (y + 0.08) ** 2)
    d2 = np.sqrt((x - 0.12) ** 2 + (y - 0.02) ** 2)
    ring1 = (d1 < 0.44) & (d1 > 0.24)
    ring2 = (d2 < 0.40) & (d2 > 0.22)
    plinth = (np.abs(x) < 0.30) & (y >= 0.38) & (y < 0.54)
    mask = ring1 | ring2 | plinth
    return mask, np.clip(x * 1.6, -0.95, 0.95), np.clip(y * 1.2, -0.95, 0.95), np.ones_like(x) * 0.65


def add_scale_or_lifestyle_overlays(pil_img: Image.Image, angle: str, col_slug: str):
    draw = ImageDraw.Draw(pil_img, "RGBA")
    if angle == "scale":
        # Minimalist champagne gold architectural dimension callout lines
        gold = (201, 169, 110, 175)
        draw.line([(96, 650), (544, 650)], fill=gold, width=2)
        draw.line([(96, 640), (96, 660)], fill=gold, width=2)
        draw.line([(544, 640), (544, 660)], fill=gold, width=2)
        draw.line([(565, 160), (565, 610)], fill=gold, width=2)
        draw.line([(555, 160), (575, 160)], fill=gold, width=2)
        draw.line([(555, 610), (575, 610)], fill=gold, width=2)
    elif angle == "lifestyle":
        # Subtle obsidian architectural plinth shadow + warm candlelight bokeh dot
        draw.ellipse([(140, 560), (500, 625)], fill=(20, 18, 16, 150))
        draw.ellipse([(490, 210), (535, 255)], fill=(201, 169, 110, 55))
        draw.ellipse([(502, 222), (523, 243)], fill=(245, 220, 165, 95))
    return pil_img


count = 0
for c_idx, (col_slug, shape, mat_key) in enumerate(COLLECTIONS):
    for v_idx in range(3):
        for a_idx, angle in enumerate(ANGLES):
            bg = make_backdrop(v_idx, angle)
            mask, px, py, pz = silhouette_mask(shape, angle, v_idx)
            obj = shade_object(mask, px, py, pz, mat_key, v_idx, angle, seed=c_idx * 100 + v_idx * 10 + a_idx)

            # Soft shadow under object
            comp = np.where(mask[:, :, None], obj, bg)
            comp = np.clip(comp, 0, 255).astype(np.uint8)
            pil_img = Image.fromarray(comp, mode="RGB")

            # Subtle edge anti-aliasing bloom
            pil_img = add_scale_or_lifestyle_overlays(pil_img, angle, col_slug)
            if angle != "texture":
                pil_img = ImageEnhance.Contrast(pil_img).enhance(1.08)

            out_name = f"{col_slug}-v{v_idx}-{angle}.webp"
            pil_img.save(os.path.join(OUT_DIR, out_name), "WEBP", quality=82, method=4)
            count += 1

print(f"Generated {count} luxury studio WebP images in {OUT_DIR}")
