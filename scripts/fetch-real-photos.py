import json
import os
import urllib.parse
import urllib.request

QUERIES = {
    "brass-bowls": ["Hand beaten brass bowl", "Brass bowl India", "Hammered brass bowl"],
    "brass-vases": ["Metal spinning brass vase", "Brass vase India", "Moradabad brass"],
    "decorative-trays": ["Brass tray inlaid", "Brass serving tray", "Moradabad brassware"],
    "resin-bowls": ["Resin bowl", "Decorative wooden bowl", "Lacquer bowl"],
    "horn-mugs": ["Drinking horn", "Horn mug", "Horn cup"],
    "decorative-spoons": ["Brass spoon", "Ornate serving spoon", "Wooden spoon carved"],
    "candle-holders": ["Brass candlestick", "Brass candle holder", "Brass oil lamp diya"],
    "metal-sculptures": ["Bronze sculpture India", "Nataraja bronze", "Dhokra brass sculpture"],
    "luxury-home-decor": ["Designer Brass Showpieces of Moradabad", "Brass Handicrafts of Moradabad"],
    "table-accessories": ["Brass goblet", "Copper cup hammered", "Brass coaster"],
    "wall-decor": ["Brass wall plaque", "Repousse brass", "Metal wall relief"],
    "decorative-boxes": ["Inlaid wooden box", "Brass jewelry box", "Carved wooden box India"],
    "copper-handicrafts": ["Copper pitcher", "Copper ewer", "Hammered copper jug"],
    "antique-handicrafts": ["Antique brass ewer", "Aftab Moradabad", "Brass kalash"],
    "kitchen-dining": ["Brass lota", "Copper utensil India", "Hammered copper bowl"],
    "gift-collections": ["Indian brass handicraft", "Bidriware India", "Moradabad brass"],
    "artisan-objects": ["Brass armillary sphere", "Astrolabe brass", "Brass bell India"],
    "interior-accessories": ["Brass incense burner", "Incense holder brass", "Brass lantern"],
}

BAD_WORDS = [
    "cover", "frontis", "page", "book", "stamp", "map", "portrait",
    "toilet", "logo", "flag", "diagram", "blueprint", "grave", "tomb",
    "building", "facade", "street", "people", "man", "woman", "selfie"
]

results = {}
for col, qs in QUERIES.items():
    items = []
    seen = set()
    for q in qs:
        url = (
            "https://commons.wikimedia.org/w/api.php?action=query&generator=search"
            f"&gsrnamespace=6&gsrsearch={urllib.parse.quote(q)}&gsrlimit=8"
            "&prop=imageinfo&iiprop=url|mime|size&format=json"
        )
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "DecorHandicraftShowroom/1.0"})
            with urllib.request.urlopen(req, timeout=15) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                pages = data.get("query", {}).get("pages", {})
                for _, page in pages.items():
                    title = page.get("title", "")
                    info = page.get("imageinfo", [{}])[0]
                    mime = info.get("mime", "")
                    w = info.get("width", 0)
                    h = info.get("height", 0)
                    img_url = info.get("url", "")
                    tl = title.lower()
                    if (
                        mime in ("image/jpeg", "image/png", "image/webp")
                        and w >= 450
                        and h >= 400
                        and img_url not in seen
                        and not any(b in tl for b in BAD_WORDS)
                    ):
                        seen.add(img_url)
                        items.append({"title": title, "w": w, "h": h, "url": img_url})
        except Exception as exc:
            print(f"WARN {col} ({q}): {exc}")
    results[col] = items[:8]
    print(f"{col}: {len(results[col])} photos -> {[i['title'].replace('File:', '')[:42] for i in results[col][:3]]}")

out_path = os.path.join(os.path.dirname(__file__), "wikimedia_candidates.json")
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(results, f, indent=2)
print("Saved candidates to", out_path)
