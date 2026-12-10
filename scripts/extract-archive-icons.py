#!/usr/bin/env python3
"""
Extracts launcher PNG icons from APKs hosted in an Archive.org item
using HTTP Range requests (downloading only the ZIP directory + icon entry),
and writes public/app-icons/manifest.json for more-apps.html.
"""

import json
import os
import re
import struct
import urllib.parse
import urllib.request
import zlib

ARCHIVE_ID = os.environ.get("ARCHIVE_ITEM_ID", "abu-hamad-area-calculator_202612").strip()
OUT_DIR = os.path.join("public", "app-icons")

ICON_PRIORITY_PATTERNS = [
    r"(?:^|/)pwa-192x192\.png$",
    r"(?:^|/)pwa-512x512\.png$",
    r"(?:^|/)ic_launcher\.png$",
    r"(?:^|/)ic_launcher_round\.png$",
    r"(?:^|/)maskable_app_icon_xxxhdpi\.png$",
    r"(?:^|/)app_icon.*\.png$",
    r"mipmap-xxxhdpi.*/ic_launcher.*\.png$",
    r"mipmap-xxhdpi.*/ic_launcher.*\.png$",
    r"mipmap-xhdpi.*/ic_launcher.*\.png$",
    r"mipmap-hdpi.*/ic_launcher.*\.png$",
    r"drawable.*/ic_launcher.*\.png$",
]


def normalize_key(filename: str) -> str:
    base = re.sub(r"\.[a-z0-9]+$", "", filename.strip(), flags=re.IGNORECASE)
    return re.sub(r"[^a-z0-9]+", "", base.lower())


def fetch_range(url: str, start: int, end: int) -> bytes:
    req = urllib.request.Request(
        url,
        headers={
            "Range": f"bytes={start}-{end}",
            "User-Agent": "AbuHamadGrfx-IconSync/1.0",
        },
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        return resp.read()


def score_icon_path(path: str) -> int:
    lower = path.lower()
    if not lower.endswith(".png"):
        return -1
    if "notification" in lower or "ic_site_settings" in lower or "background" in lower:
        return -1
    for idx, pat in enumerate(ICON_PRIORITY_PATTERNS):
        if re.search(pat, lower):
            return 100 - idx * 5
    if "logo" in lower or "icon" in lower:
        return 10
    return -1


def parse_central_directory(tail: bytes, tail_offset: int):
    eocd_sig = b"PK\x05\x06"
    eocd_pos = tail.rfind(eocd_sig)
    if eocd_pos == -1 or eocd_pos + 22 > len(tail):
        return None

    cd_size, cd_offset = struct.unpack_from("<II", tail, eocd_pos + 12)
    return cd_offset, cd_size


def find_icon_entry(cd_bytes: bytes):
    pos = 0
    best = None
    best_score = -1
    while pos + 46 <= len(cd_bytes):
        if cd_bytes[pos : pos + 4] != b"PK\x01\x02":
            break
        (
            comp_method,
            comp_size,
            uncomp_size,
            name_len,
            extra_len,
            comment_len,
            local_offset,
        ) = struct.unpack_from("<H8xIIHHH8xI", cd_bytes, pos + 10)
        name_start = pos + 46
        name_end = name_start + name_len
        if name_end > len(cd_bytes):
            break
        filename = cd_bytes[name_start:name_end].decode("utf-8", errors="replace")
        pos = name_end + extra_len + comment_len

        sc = score_icon_path(filename)
        if sc > best_score and comp_size > 0 and comp_size < 512_000:
            best_score = sc
            best = {
                "filename": filename,
                "comp_method": comp_method,
                "comp_size": comp_size,
                "uncomp_size": uncomp_size,
                "local_offset": local_offset,
            }
    return best


def extract_png_via_range(url: str, total_size: int) -> bytes | None:
    if total_size < 64:
        return None
    tail_size = min(total_size, 131072)
    tail_start = total_size - tail_size
    tail = fetch_range(url, tail_start, total_size - 1)
    cd_info = parse_central_directory(tail, tail_start)
    if not cd_info:
        return None

    cd_offset, cd_size = cd_info
    if cd_offset >= tail_start and (cd_offset + cd_size) <= tail_start + len(tail):
        cd_bytes = tail[cd_offset - tail_start : cd_offset - tail_start + cd_size]
    else:
        cd_bytes = fetch_range(url, cd_offset, cd_offset + cd_size - 1)

    entry = find_icon_entry(cd_bytes)
    if not entry:
        return None

    local_offset = entry["local_offset"]
    read_len = 30 + 512 + entry["comp_size"] + 256
    chunk = fetch_range(url, local_offset, min(total_size - 1, local_offset + read_len - 1))
    if len(chunk) < 30 or chunk[0:4] != b"PK\x03\x04":
        return None

    fname_len, fextra_len = struct.unpack_from("<HH", chunk, 26)
    data_start = 30 + fname_len + fextra_len
    comp_data = chunk[data_start : data_start + entry["comp_size"]]

    if entry["comp_method"] == 0:
        return comp_data
    if entry["comp_method"] == 8:
        return zlib.decompress(comp_data, -zlib.MAX_WBITS)
    return None


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    meta_url = f"https://archive.org/metadata/{urllib.parse.quote(ARCHIVE_ID)}/files"
    req = urllib.request.Request(meta_url, headers={"User-Agent": "AbuHamadGrfx-IconSync/1.0"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        payload = json.loads(resp.read().decode("utf-8"))

    files = payload.get("result") or []
    manifest_path = os.path.join(OUT_DIR, "manifest.json")
    manifest = {}
    if os.path.exists(manifest_path):
        try:
            with open(manifest_path, "r", encoding="utf-8") as mf:
                manifest = json.load(mf)
        except Exception:
            manifest = {}

    for f in files:
        name = f.get("name") or ""
        if not name.strip().lower().endswith(".apk"):
            continue
        key = normalize_key(name)
        if not key:
            continue

        if "areacalculator" in key:
            manifest[key] = {"icon": "/pwa-192x192.png", "maskable": False}
            continue

        size_val = int(f.get("size") or 0)
        dl_url = f"https://archive.org/download/{urllib.parse.quote(ARCHIVE_ID)}/{urllib.parse.quote(name)}"
        try:
            png_bytes = extract_png_via_range(dl_url, size_val)
            if png_bytes and png_bytes.startswith(b"\x89PNG"):
                icon_file = f"{key}.png"
                with open(os.path.join(OUT_DIR, icon_file), "wb") as out_f:
                    out_f.write(png_bytes)
                is_maskable = len(png_bytes) < 6000
                entry_meta = {"icon": f"/app-icons/{icon_file}", "maskable": is_maskable}
                manifest[key] = entry_meta
                base_key = re.sub(r"\d+$", "", key)
                if base_key and base_key != key and base_key not in manifest:
                    manifest[base_key] = entry_meta
                print(f"Synced icon for {name.strip()} -> /app-icons/{icon_file} ({len(png_bytes)} bytes)")
        except Exception as exc:
            print(f"Skipped {name.strip()}: {exc}")

    with open(manifest_path, "w", encoding="utf-8") as mf:
        json.dump(manifest, mf, indent=2)
    print(f"Updated {manifest_path} with {len(manifest)} entries.")


if __name__ == "__main__":
    main()
