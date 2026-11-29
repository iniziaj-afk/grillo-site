#!/usr/bin/env python3
"""Build js/menu-data.js and assets/menu/*.webp from order.grillogo.com /pages/home JSON.

Usage:
  python3 scripts/build-menu-data.py /tmp/menu-src/pages_home_fanateer.json /tmp/menu-src/pages_home_firdous.json
If no args, looks for those default paths, then /workspace/grillo-ads/menu/pages_home_*.json.
"""
from __future__ import annotations

import hashlib
import io
import json
import re
import sys
import time
import urllib.request
from collections import OrderedDict
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUT_JS = ROOT / "js" / "menu-data.js"
OUT_IMG = ROOT / "assets" / "menu"
UA = "Mozilla/5.0 (compatible; GrilloMenuBuilder/1.0; +https://grillogo.com)"

DEFAULTS = [
    (Path("/tmp/menu-src/pages_home_fanateer.json"), Path("/tmp/menu-src/pages_home_firdous.json")),
    (Path("/workspace/grillo-ads/menu/pages_home_fanateer.json"), Path("/workspace/grillo-ads/menu/pages_home_firdous.json")),
]


def split_en_ar(name: str, ar_tr: str) -> tuple[str, str]:
    name = (name or "").strip()
    ar_tr = (ar_tr or "").strip()
    if " / " in name:
        en, ar = name.split(" / ", 1)
        return en.strip(), (ar_tr or ar.strip())
    # slash without spaces, or Arabic trailing the English name
    m = re.search(r"^(.*?)[/](.+)$", name)
    if m and re.search(r"[\u0600-\u06FF]", m.group(2)):
        return m.group(1).strip(), (ar_tr or m.group(2).strip())
    # "Soup شوربة" / "Cold Beverage المشروبات الباردة" (no slash)
    m = re.search(r"^(.*?)(?:\s+)([\u0600-\u06FF].*)$", name)
    if m:
        return m.group(1).strip(), (ar_tr or m.group(2).strip())
    if ar_tr:
        en = name
        if name.endswith(ar_tr):
            en = name[: -len(ar_tr)].strip()
        elif ar_tr in name:
            en = name.replace(ar_tr, "").replace("/", " ").strip()
        return en, ar_tr
    return name, name


def cat_slug(en: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", en.lower())
    return s.strip("-")


def public_id(url: str) -> str:
    m = re.search(r"/v\d+/(.+)$", url)
    raw = m.group(1) if m else url.rsplit("/", 1)[-1]
    raw = raw.split("?")[0]
    stem = Path(raw).stem
    stem = re.sub(r"[^A-Za-z0-9_-]+", "", stem) or hashlib.sha1(url.encode()).hexdigest()[:12]
    return stem


def transform_url(url: str) -> str:
    """Ask Cloudinary for a smaller raster; fall back to the original URL."""
    if "res.cloudinary.com" in url and "/image/upload/" in url:
        return re.sub(
            r"/image/upload/[^/]+/",
            "/image/upload/c_limit,w_400,h_400,q_70,f_jpg/",
            url,
            count=1,
        )
    return url


def load_pages(fan_path: Path, fir_path: Path):
    fan = json.loads(fan_path.read_text())
    fir = json.loads(fir_path.read_text())
    return fan, fir


def index_branch(menu: dict) -> dict:
    """Map item id -> item dict, walking cat.items and size children only."""
    by_id = {}

    def add(it, parent=None):
        by_id[it["id"]] = it
        if it.get("unit_price") is None:
            for c in it.get("items") or []:
                add(c, it)

    for cat in menu["categories"]:
        for it in cat.get("items") or []:
            add(it)
    return by_id


def card_list(menu: dict) -> list:
    """Display cards: singles or size-groups, in category order. No subcategory duplicates."""
    cards = []
    for cat in menu["categories"]:
        c_en, c_ar = split_en_ar(cat.get("name") or "", (cat.get("translations") or {}).get("ar", {}).get("name") or "")
        for it in cat.get("items") or []:
            kids = it.get("items") or []
            if it.get("unit_price") is None and kids:
                cards.append({"kind": "group", "cat_en": c_en, "cat_ar": c_ar, "item": it, "sizes": kids})
            elif it.get("unit_price") is not None:
                cards.append({"kind": "single", "cat_en": c_en, "cat_ar": c_ar, "item": it, "sizes": None})
    return cards


def item_text(it: dict) -> tuple[str, str, str, str]:
    tr = (it.get("translations") or {}).get("ar") or {}
    en, ar = split_en_ar(it.get("name") or "", tr.get("name") or "")
    desc_en = (it.get("short_description") or it.get("description") or "").strip()
    desc_ar = (tr.get("description") or "").strip()
    return ar, en, desc_ar, desc_en


def card_image(it: dict, sizes=None) -> str:
    u = it.get("image_url") or ""
    if not u and sizes:
        for c in sizes:
            if c.get("image_url"):
                return c["image_url"]
    return u


def build_catalog(fan_menu, fir_menu):
    fan_cards = card_list(fan_menu)
    fir_ids = set(index_branch(fir_menu))
    fan_ids = set(index_branch(fan_menu))

    # Firdous-only cards (not present as a fanateer card id or size id)
    fan_card_ids = set()
    for c in fan_cards:
        fan_card_ids.add(c["item"]["id"])
        if c["sizes"]:
            fan_card_ids.update(s["id"] for s in c["sizes"])

    fir_only = []
    for c in card_list(fir_menu):
        if c["item"]["id"] not in fan_card_ids:
            # also skip if all sizes already in fan
            if c["sizes"] and all(s["id"] in fan_card_ids for s in c["sizes"]):
                continue
            fir_only.append(c)

    def branches_for(it, sizes):
        ids = [it["id"]] + ([s["id"] for s in sizes] if sizes else [])
        has_f = any(i in fan_ids for i in ids)
        has_d = any(i in fir_ids for i in ids)
        b = []
        if has_f:
            b.append("fanateer")
        if has_d:
            b.append("firdous")
        return b

    cats = OrderedDict()
    images = {}  # url -> local path

    def add_card(c, insert_cat_order=None):
        it, sizes = c["item"], c["sizes"]
        ar, en, da, de = item_text(it)
        slug = cat_slug(c["cat_en"])
        if slug not in cats:
            cats[slug] = {"id": slug, "ar": c["cat_ar"], "en": c["cat_en"], "items": []}
        rec = {"id": it["id"], "ar": ar, "en": en}
        if da:
            rec["da"] = da
        if de:
            rec["de"] = de
        url = card_image(it, sizes)
        if url:
            rec["_url"] = url
        b = branches_for(it, sizes)
        if b != ["fanateer", "firdous"]:
            rec["b"] = b
        if sizes:
            rec["s"] = []
            for s in sizes:
                sa, se, sda, sde = item_text(s)
                sr = {"id": s["id"], "ar": sa, "en": se, "p": _price(s.get("unit_price"))}
                sb = branches_for(s, None)
                # only mark size if it differs from the parent card's branches
                if sb != b and sb != ["fanateer", "firdous"]:
                    sr["b"] = sb
                rec["s"].append(sr)
        else:
            rec["p"] = _price(it.get("unit_price"))
        cats[slug]["items"].append(rec)

    for c in fan_cards:
        add_card(c)
    # append firdous-only into the matching category (or create)
    for c in fir_only:
        add_card(c)

    return list(cats.values())


def _price(v):
    if v is None:
        return None
    n = float(v)
    return int(n) if n.is_integer() else n


def download_one(url: str, dest: Path) -> tuple[str, bool, int, str]:
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists() and dest.stat().st_size > 0:
        return url, True, dest.stat().st_size, "cached"
    last_err = ""
    for attempt, fetch in enumerate((transform_url(url), url)):
        try:
            req = urllib.request.Request(fetch, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=25) as r:
                data = r.read()
            im = Image.open(io.BytesIO(data))
            if im.mode not in ("RGB", "L"):
                # keep transparency if present by converting to RGBA then webp
                if "A" in im.getbands():
                    im = im.convert("RGBA")
                else:
                    im = im.convert("RGB")
            im.thumbnail((400, 400))
            # quality tuned to keep the folder under 8 MB
            if im.mode == "RGBA":
                im.save(dest, "WEBP", quality=62, method=6)
            else:
                if im.mode != "RGB":
                    im = im.convert("RGB")
                im.save(dest, "WEBP", quality=62, method=6)
            return url, True, dest.stat().st_size, "ok"
        except Exception as e:
            last_err = f"{type(e).__name__}: {e}"
    return url, False, 0, last_err


def main():
    args = [Path(a) for a in sys.argv[1:]]
    if len(args) >= 2:
        fan_path, fir_path = args[0], args[1]
    else:
        fan_path = fir_path = None
        for a, b in DEFAULTS:
            if a.exists() and b.exists():
                fan_path, fir_path = a, b
                break
        if not fan_path:
            sys.exit("Need pages_home_fanateer.json and pages_home_firdous.json")

    fan, fir = load_pages(fan_path, fir_path)
    fan_menu, fir_menu = fan["menu"], fir["menu"]
    categories = build_catalog(fan_menu, fir_menu)

    # downloads
    url_to_file = {}
    wanted = []
    for cat in categories:
        for it in cat["items"]:
            u = it.pop("_url", None)
            if not u:
                continue
            pid = public_id(u)
            rel = f"assets/menu/{pid}.webp"
            url_to_file[u] = rel
            wanted.append((u, OUT_IMG / f"{pid}.webp"))
            it["img"] = rel

    # unique
    seen = {}
    jobs = []
    for u, p in wanted:
        if u not in seen:
            seen[u] = p
            jobs.append((u, p))

    print(f"Downloading {len(jobs)} unique item photos…")
    ok = fail = 0
    total = 0
    failed = []
    with ThreadPoolExecutor(max_workers=12) as ex:
        futs = [ex.submit(download_one, u, p) for u, p in jobs]
        for i, fut in enumerate(as_completed(futs), 1):
            url, success, size, msg = fut.result()
            if success:
                ok += 1
                total += size
            else:
                fail += 1
                failed.append((url, msg))
            if i % 40 == 0 or i == len(jobs):
                print(f"  {i}/{len(jobs)}  ok={ok} fail={fail}  {total/1024:.0f} KB")

    if failed:
        print("FAILED:")
        for u, m in failed:
            print(" ", m, u)
        # drop img from items whose file is missing
        missing = {url_to_file[u] for u, _ in failed if u in url_to_file}
        for cat in categories:
            for it in cat["items"]:
                if it.get("img") in missing:
                    it.pop("img", None)

    # stats
    def count_priced(cats, branch=None):
        n = 0
        for cat in cats:
            for it in cat["items"]:
                b = it.get("b") or ["fanateer", "firdous"]
                sizes = it.get("s")
                if sizes:
                    for s in sizes:
                        sb = s.get("b") or b
                        if branch is None or branch in sb:
                            n += 1
                else:
                    if branch is None or branch in b:
                        n += 1
        return n

    payload = {
        "source": "https://order.grillogo.com/",
        "retrieved": "2026-11-29",
        "via": "PUT /delivery_areas/{720|721}/ then GET /pages/home (Accept: application/json)",
        "currency": "SAR",
        "taxInclusive": True,
        "branchesSamePrices": True,
        "categories": categories,
    }
    text = "/* Full restaurant menu from order.grillogo.com — generated by scripts/build-menu-data.py. Do not edit by hand. */\n"
    text += "window.GRILLO_MENU = "
    text += json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    text += ";\n"
    OUT_JS.write_text(text, encoding="utf-8")

    folder = sum(p.stat().st_size for p in OUT_IMG.glob("*.webp")) if OUT_IMG.exists() else 0
    print(f"Wrote {OUT_JS} ({OUT_JS.stat().st_size} bytes)")
    print(f"Photos: {ok} files, {folder} bytes ({folder/1024/1024:.2f} MB) in {OUT_IMG}")
    print(f"Priced items: all={count_priced(categories)} fanateer={count_priced(categories,'fanateer')} firdous={count_priced(categories,'firdous')}")
    print(f"Categories: {len(categories)}  display cards: {sum(len(c['items']) for c in categories)}")
    if folder > 8 * 1024 * 1024:
        print("WARNING: assets/menu exceeds 8 MB — recompress")
        sys.exit(2)


if __name__ == "__main__":
    main()
