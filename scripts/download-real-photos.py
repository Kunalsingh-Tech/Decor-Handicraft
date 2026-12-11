import json
import os
import time
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from PIL import Image, ImageOps

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "images", "real")
os.makedirs(OUT_DIR, exist_ok=True)

COLLECTION_QUERIES = {
    "brass-bowls": ["brass bowl", "hammered brass bowl"],
    "brass-vases": ["brass vase", "metal vase"],
    "decorative-trays": ["brass tray", "inlaid tray"],
    "resin-bowls": ["lacquer bowl", "jade bowl"],
    "horn-mugs": ["horn cup", "ivory cup"],
    "decorative-spoons": ["brass spoon", "silver spoon ornate"],
    "candle-holders": ["brass candlestick", "brass candle holder"],
    "metal-sculptures": ["bronze sculpture india", "chola bronze"],
    "luxury-home-decor": ["indian brass vessel", "gilt bronze vessel"],
    "table-accessories": ["brass goblet", "silver cup vessel"],
    "wall-decor": ["brass plaque relief", "bronze plaque"],
    "decorative-boxes": ["inlaid box brass", "jewelry casket brass"],
    "copper-handicrafts": ["copper ewer", "copper pitcher"],
    "antique-handicrafts": ["indian brass ewer", "brass lamp india"],
    "kitchen-dining": ["copper bowl", "brass pitcher"],
    "gift-collections": ["bidriware", "indian metalwork"],
    "artisan-objects": ["armillary sphere", "brass astrolabe"],
    "interior-accessories": ["brass incense burner", "incense holder bronze"],
}


def fetch_json(url: str):
    req = urllib.request.Request(url, headers={"User-Agent": "DecorHandicraftShowroom/1.0"})
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read().decode("utf-8"))


def download_and_convert(url: str, dest_webp: str) -> bool:
    if os.path.exists(dest_webp) and os.path.getsize(dest_webp) > 4000:
        return True
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "DecorHandicraftShowroom/1.0"})
        with urllib.request.urlopen(req, timeout=20) as resp:
            raw = resp.read()
        tmp_path = dest_webp + ".tmp"
        with open(tmp_path, "wb") as f:
            f.write(raw)
        img = Image.open(tmp_path).convert("RGB")
        if img.width < 300 or img.height < 250:
            os.remove(tmp_path)
            return False
        fitted = ImageOps.fit(img, (640, 800), method=Image.Resampling.LANCZOS)
        fitted.save(dest_webp, "WEBP", quality=85, method=4)
        os.remove(tmp_path)
        return True
    except Exception:
        if os.path.exists(dest_webp + ".tmp"):
            os.remove(dest_webp + ".tmp")
        return False


def get_cma_urls(query: str):
    urls = []
    try:
        url = f"https://openaccess-api.clevelandart.org/api/artworks/?q={urllib.parse.quote(query)}&has_image=1&limit=10"
        data = fetch_json(url)
        for rec in data.get("data", []):
            web_url = rec.get("images", {}).get("web", {}).get("url")
            if web_url:
                urls.append(web_url)
    except Exception as exc:
        print(f"CMA WARN ({query}): {exc}", flush=True)
    return urls


def get_vam_urls(query: str):
    urls = []
    try:
        url = f"https://api.vam.ac.uk/v2/objects/search?q={urllib.parse.quote(query)}&images_exist=1&page_size=10"
        data = fetch_json(url)
        for rec in data.get("records", []):
            thumb = rec.get("_images", {}).get("_primary_thumbnail")
            if thumb:
                # Request high-res 800px IIIF rendition
                hi = thumb.replace("!100,100", "!800,1000")
                urls.append(hi)
    except Exception as exc:
        print(f"VAM WARN ({query}): {exc}", flush=True)
    return urls


def process_collection(col: str, queries: list[str]):
    # Keep existing valid files if already downloaded
    existing = []
    for idx in range(6):
        p = os.path.join(OUT_DIR, f"{col}-real-{idx}.webp")
        if os.path.exists(p) and os.path.getsize(p) > 4000:
            existing.append(f"/images/real/{col}-real-{idx}.webp")
    if len(existing) >= 6:
        print(f"{col}: already has {len(existing)} real photos", flush=True)
        return col, existing

    urls = []
    for q in queries:
        urls.extend(get_cma_urls(q))
        urls.extend(get_vam_urls(q))
        time.sleep(0.1)

    unique_urls = list(dict.fromkeys(urls))
    saved = list(existing)
    slot = len(saved)
    for url in unique_urls:
        if slot >= 6:
            break
        out_name = f"{col}-real-{slot}.webp"
        out_file = os.path.join(OUT_DIR, out_name)
        if download_and_convert(url, out_file):
            saved.append(f"/images/real/{out_name}")
            slot += 1

    print(f"{col}: {len(saved)} real photos ready", flush=True)
    return col, saved


manifest = {}
with ThreadPoolExecutor(max_workers=4) as pool:
    futures = [pool.submit(process_collection, col, qs) for col, qs in COLLECTION_QUERIES.items()]
    for fut in as_completed(futures):
        col, paths = fut.result()
        manifest[col] = paths

with open(os.path.join(os.path.dirname(__file__), "real_photos_manifest.json"), "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2)
print("Total real photos:", sum(len(v) for v in manifest.values()), flush=True)
