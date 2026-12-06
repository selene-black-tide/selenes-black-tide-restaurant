#!/usr/bin/env python3
"""Fetch MIT-licensed danbooru-zh-dict CSV and build compact dict_full.js (< 5 MB)."""

import csv
import io
import json
import sys
import urllib.request
from pathlib import Path

SOURCE_URL = "https://raw.githubusercontent.com/wangjue520/danbooru-zh-dict/main/dist/danbooru_zh_dict.csv"
ALLOWED_CATS = {"通用": 0, "元标签": 1}
MAX_SIZE_BYTES = 5 * 1024 * 1024  # 5 MB git threshold


def main() -> int:
    plugin_root = Path(__file__).resolve().parent.parent
    out_path = plugin_root / "sidecars" / "prompt_pane" / "public" / "data" / "dict_full.js"
    out_path.parent.mkdir(parents=True, exist_ok=True)

    print(f"[build_dict] Fetching {SOURCE_URL} ...")
    req = urllib.request.Request(SOURCE_URL, headers={"User-Agent": "character-prompt-studio/1.0"})
    with urllib.request.urlopen(req, timeout=60) as resp:
        raw_text = resp.read().decode("utf-8-sig")

    rows = []
    has_desc = 0
    for row in csv.DictReader(io.StringIO(raw_text)):
        cat = (row.get("分类") or "").strip()
        if cat not in ALLOWED_CATS:
            continue
        prompt = (row.get("提示词写法") or "").strip()
        if not prompt:
            continue
        zh = (row.get("中文名") or "").strip()
        syn_list = [s.strip() for s in (row.get("中文同义词") or "").split("|") if s.strip() and s.strip() != zh]
        syn3 = "|".join(syn_list[:3])
        desc = (row.get("说明") or "").strip()
        if desc:
            has_desc += 1
        try:
            count = int(row.get("图数") or 0)
        except ValueError:
            count = 0
        rows.append([prompt, zh, syn3, desc, count, ALLOWED_CATS[cat]])

    rows.sort(key=lambda item: item[4], reverse=True)
    payload = "window.PROMPT_FULL_DICT=" + json.dumps(rows, ensure_ascii=False, separators=(",", ":")) + ";\n"
    encoded = payload.encode("utf-8")
    size_mb = len(encoded) / (1024 * 1024)

    if len(encoded) >= MAX_SIZE_BYTES:
        print(f"[build_dict] ERROR: Output size {size_mb:.2f} MB exceeds 5.0 MB limit!", file=sys.stderr)
        return 1

    out_path.write_bytes(encoded)
    pct = (has_desc / len(rows) * 100) if rows else 0.0
    print(f"[build_dict] Wrote {out_path}")
    print(f"[build_dict] Entries: {len(rows)}, with description: {has_desc} ({pct:.2f}%), size: {size_mb:.2f} MB")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
