#!/usr/bin/env python3
"""Smart 3x3 grid sheet slicer + WebP compressor + QA contact-sheet generator."""

import argparse
import json
import math
import os
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont


def _row_stats(gray, w, y, x0, x1):
    px = gray.load()
    n = max(1, x1 - x0)
    s = 0.0
    s2 = 0.0
    mid = 0
    for x in range(x0, x1):
        v = px[x, y]
        s += v
        s2 += v * v
        if 110 <= v <= 242:
            mid += 1
    mean = s / n
    var = max(0.0, s2 / n - mean * mean)
    return mean, math.sqrt(var), mid / n


def _col_stats(gray, h, x, y0, y1):
    px = gray.load()
    n = max(1, y1 - y0)
    s = 0.0
    s2 = 0.0
    mid = 0
    for y in range(y0, y1):
        v = px[x, y]
        s += v
        s2 += v * v
        if 110 <= v <= 242:
            mid += 1
    mean = s / n
    var = max(0.0, s2 / n - mean * mean)
    return mean, math.sqrt(var), mid / n


def detect_outer_bounds(gray):
    w, h = gray.size
    left, right, top, bottom = 0, w, 0, h
    max_x = int(w * 0.04)
    max_y = int(h * 0.04)

    for x in range(0, max_x):
        mean, std, mid = _col_stats(gray, h, x, max_y, h - max_y)
        if mid >= 0.65 and std < 45 and mean < 245:
            left = x + 1
    for x in range(w - 1, w - 1 - max_x, -1):
        mean, std, mid = _col_stats(gray, h, x, max_y, h - max_y)
        if mid >= 0.65 and std < 45 and mean < 245:
            right = x
    for y in range(0, max_y):
        mean, std, mid = _row_stats(gray, w, y, max_x, w - max_x)
        if mid >= 0.65 and std < 45 and mean < 245:
            top = y + 1
    for y in range(h - 1, h - 1 - max_y, -1):
        mean, std, mid = _row_stats(gray, w, y, max_x, w - max_x)
        if mid >= 0.65 and std < 45 and mean < 245:
            bottom = y
    return left, top, right, bottom


def find_split(gray, axis, approx, span_start, span_end, other_start, other_end):
    span = span_end - span_start
    win = max(6, int(span * 0.07))
    lo = max(span_start + 10, approx - win)
    hi = min(span_end - 10, approx + win)

    divider_candidates = []
    white_candidates = []
    for pos in range(lo, hi + 1):
        if axis == "x":
            mean, std, mid = _col_stats(gray, gray.size[1], pos, other_start, other_end)
        else:
            mean, std, mid = _row_stats(gray, gray.size[0], pos, other_start, other_end)

        dist = abs(pos - approx)
        if mid >= 0.60 and std < 42 and mean < 244:
            divider_candidates.append((dist, std, pos))
        if mean >= 248.0:
            white_candidates.append((-mean, dist, pos))

    if divider_candidates:
        divider_candidates.sort()
        return divider_candidates[0][2]
    if white_candidates:
        white_candidates.sort()
        return white_candidates[0][2]
    return approx


def find_ink_bbox(cell_rgb):
    w, h = cell_rgb.size
    px = cell_rgb.load()
    # Ignore outermost 3px border specks
    margin = 3 if min(w, h) > 20 else 0
    min_x, min_y = w, h
    max_x, max_y = -1, -1
    ink_count = 0
    total = max(1, (w - 2 * margin) * (h - 2 * margin))
    for y in range(margin, h - margin):
        for x in range(margin, w - margin):
            r, g, b = px[x, y]
            if r < 243 or g < 243 or b < 243:
                ink_count += 1
                if x < min_x:
                    min_x = x
                if x > max_x:
                    max_x = x
                if y < min_y:
                    min_y = y
                if y > max_y:
                    max_y = y
    ink_ratio = ink_count / total
    if max_x < min_x or max_y < min_y:
        return None, 0.0
    return (min_x, min_y, max_x + 1, max_y + 1), ink_ratio


def normalize_cell_to_square(cell_rgb, out_size=256, inner_max=224):
    bbox, ink_ratio = find_ink_bbox(cell_rgb)
    if bbox is None:
        return Image.new("RGB", (out_size, out_size), (255, 255, 255)), 0.0
    cropped = cell_rgb.crop(bbox)
    cw, ch = cropped.size
    scale = min(inner_max / max(1, cw), inner_max / max(1, ch))
    nw = max(1, int(round(cw * scale)))
    nh = max(1, int(round(ch * scale)))
    resized = cropped.resize((nw, nh), Image.Resampling.LANCZOS)
    canvas = Image.new("RGB", (out_size, out_size), (255, 255, 255))
    ox = (out_size - nw) // 2
    oy = (out_size - nh) // 2
    canvas.paste(resized, (ox, oy))
    return canvas, ink_ratio


def build_qa_sheet(cells_info, qa_out_path, sheet_id):
    cell_w, cell_h = 210, 232
    pad = 10
    total_w = cell_w * 3 + pad * 4
    total_h = cell_h * 3 + pad * 4 + 26
    sheet = Image.new("RGB", (total_w, total_h), (242, 244, 248))
    draw = ImageDraw.Draw(sheet)
    try:
        font = ImageFont.truetype("C:/Windows/Fonts/msyh.ttc", 12)
        font_title = ImageFont.truetype("C:/Windows/Fonts/msyhbd.ttc", 14)
    except Exception:
        font = ImageFont.load_default()
        font_title = font

    draw.text((pad, 6), f"QA Contact Sheet: {sheet_id}", fill=(25, 28, 38), font=font_title)
    for idx, info in enumerate(cells_info):
        r, c = divmod(idx, 3)
        x0 = pad + c * (cell_w + pad)
        y0 = 28 + pad + r * (cell_h + pad)
        draw.rectangle([x0 - 1, y0 - 1, x0 + cell_w, y0 + cell_h], outline=(60, 66, 84), fill=(255, 255, 255))
        thumb = info["img"].resize((196, 196), Image.Resampling.LANCZOS)
        sheet.paste(thumb, (x0 + 7, y0 + 4))
        label = f"#{idx+1} {'[SKIP]' if info['skip'] else info['zh']}"
        sub = f"{info['id']} ({info['ink']*100:.0f}%)"
        draw.text((x0 + 6, y0 + 201), label[:20], fill=(20, 22, 30), font=font)
        draw.text((x0 + 6, y0 + 216), sub[:28], fill=(95, 102, 120), font=font)

    Path(qa_out_path).parent.mkdir(parents=True, exist_ok=True)
    sheet.save(qa_out_path, format="JPEG", quality=85)


def slice_one(manifest_path, sheet_id, image_path, out_dir, qa_out, strict):
    manifest = json.loads(Path(manifest_path).read_text(encoding="utf-8"))
    sheet = next((s for s in manifest["sheets"] if s["sheetId"] == sheet_id), None)
    if sheet is None:
        raise ValueError(f"Sheet not found in manifest: {sheet_id}")

    im = Image.open(image_path).convert("RGB")
    gray = im.convert("L")
    left, top, right, bottom = detect_outer_bounds(gray)
    ew = right - left
    eh = bottom - top

    x1 = find_split(gray, "x", left + ew // 3, left, right, top + 8, bottom - 8)
    x2 = find_split(gray, "x", left + (2 * ew) // 3, left, right, top + 8, bottom - 8)
    y1 = find_split(gray, "y", top + eh // 3, top, bottom, left + 8, right - 8)
    y2 = find_split(gray, "y", top + (2 * eh) // 3, top, bottom, left + 8, right - 8)

    xs = [left, x1, x2, right]
    ys = [top, y1, y2, bottom]

    Path(out_dir).mkdir(parents=True, exist_ok=True)
    cells_info = []
    warnings = []
    saved = 0

    for idx, slot in enumerate(sheet["slots"]):
        r, c = divmod(idx, 3)
        cx0, cx1 = xs[c], xs[c + 1]
        cy0, cy1 = ys[r], ys[r + 1]
        pad = max(4, int(min(cx1 - cx0, cy1 - cy0) * 0.035))
        cell = im.crop((cx0 + pad, cy0 + pad, cx1 - pad, cy1 - pad))
        norm_img, ink_ratio = normalize_cell_to_square(cell, out_size=256, inner_max=224)

        is_skip = bool(slot.get("skip"))
        if not is_skip:
            if ink_ratio < 0.015 or ink_ratio > 0.92:
                warnings.append(f"{sheet_id} slot#{idx+1} ({slot['id']}) abnormal ink_ratio={ink_ratio:.3f}")
            out_path = Path(out_dir) / f"{slot['id']}.webp"
            norm_img.save(out_path, format="WEBP", quality=80, method=6)
            saved += 1

        cells_info.append({
            "id": slot["id"],
            "zh": slot["zh"],
            "skip": is_skip,
            "img": norm_img,
            "ink": ink_ratio,
        })

    if qa_out:
        build_qa_sheet(cells_info, qa_out, sheet_id)

    print(
        f"[slice] {sheet_id}: grid=({xs} x {ys}), saved={saved} webps -> {out_dir}"
        + (f", qa={qa_out}" if qa_out else "")
    )
    if warnings:
        for w in warnings:
            print(f"[slice] WARNING: {w}", file=sys.stderr)
        if strict:
            sys.exit(2)


def main():
    p = argparse.ArgumentParser(description="Slice 3x3 reference grid into 256x256 WebPs")
    p.add_argument("--manifest", required=True)
    p.add_argument("--sheet", required=True)
    p.add_argument("--image", required=True)
    p.add_argument("--out-dir", required=True)
    p.add_argument("--qa-out", default="")
    p.add_argument("--strict", action="store_true")
    args = p.parse_args()
    slice_one(args.manifest, args.sheet, args.image, args.out_dir, args.qa_out, args.strict)


if __name__ == "__main__":
    main()
