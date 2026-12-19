#!/usr/bin/env python3
"""
Convert photos and videos into web-ready copies for the miXtape site.

Usage (run from the site folder, mixtape-summer.github.io):
    python3 tools/prep_media.py ../images/NEW_PHOTO.heic ../video/NEW_CLIP.mp4 ...

What it does
  Photos (.jpg .jpeg .png .heic):
    - HEIC is first converted to JPG with macOS's built-in `sips`
    - rotates the pixels upright using the phone's EXIF orientation tag
    - writes assets/img/NAME.jpg     (max 1600px, for the lightbox)
    - writes assets/img/NAME_sm.jpg  (max 640px, for the grid)
  Videos (.mp4 .mov):
    - re-encodes to H.264, max 1280px on the long side, AAC audio,
      "faststart" so playback begins before the whole file downloads
    - writes assets/video/NAME.mp4 and a poster frame assets/video/NAME.jpg

Your original files are never modified. At the end it prints the lines to
paste into js/content.js (the `photos` and `clips` lists).

Needs: Python 3 with Pillow (pip install pillow), ffmpeg (for videos), macOS (for HEIC).
"""
import os
import re
import subprocess
import sys
import tempfile

from PIL import Image, ImageOps

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG_DIR = os.path.join(SITE, "assets", "img")
VID_DIR = os.path.join(SITE, "assets", "video")
PHOTO_EXT = {".jpg", ".jpeg", ".png", ".heic"}
VIDEO_EXT = {".mp4", ".mov", ".m4v"}


def stamp_from_name(name):
    """IMG_20261218_162122 -> "'26 12 18" (the orange digicam date stamp)."""
    m = re.search(r"(20\d{2})(\d{2})(\d{2})", name)
    return f"'{m.group(1)[2:]} {m.group(2)} {m.group(3)}" if m else ""


def kb(path):
    return f"{os.path.getsize(path) / 1024:,.0f} KB"


def do_photo(src, name):
    tmp = None
    if src.lower().endswith(".heic"):
        tmp = tempfile.NamedTemporaryFile(suffix=".jpg", delete=False).name
        subprocess.run(["sips", "-s", "format", "jpeg", src, "--out", tmp],
                       check=True, capture_output=True)
        print(f"  HEIC -> JPG via sips")
        src = tmp
    im = Image.open(src)
    orient = im.getexif().get(274, 1)
    im = ImageOps.exif_transpose(im).convert("RGB")
    print(f"  original {im.size[0]}x{im.size[1]} (EXIF orientation {orient}"
          f"{', rotated upright' if orient != 1 else ''})")
    for suffix, size, q in (("", 1600, 80), ("_sm", 640, 76)):
        out = os.path.join(IMG_DIR, f"{name}{suffix}.jpg")
        c = im.copy()
        c.thumbnail((size, size), Image.LANCZOS)
        c.save(out, quality=q, optimize=True, progressive=True)
        print(f"  -> assets/img/{name}{suffix}.jpg  {c.size[0]}x{c.size[1]}  {kb(out)}")
    if tmp:
        os.remove(tmp)
    return f'    {{ file: "{name}", date: "{stamp_from_name(name)}", alt: "TODO describe the photo" }},'


def do_video(src, name):
    out = os.path.join(VID_DIR, f"{name}.mp4")
    poster = os.path.join(VID_DIR, f"{name}.jpg")
    scale = "scale='if(gt(iw,ih),min(1280,iw),-2)':'if(gt(iw,ih),-2,min(1280,ih))'"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-vf", scale,
                    "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-pix_fmt", "yuv420p",
                    "-c:a", "aac", "-b:a", "112k", "-movflags", "+faststart", out], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "2", "-i", out, "-frames:v", "1",
                    "-vf", "scale=640:-2", "-q:v", "5", poster], check=True)
    print(f"  -> assets/video/{name}.mp4  {kb(out)}  (was {kb(src)})")
    print(f"  -> assets/video/{name}.jpg  poster frame")
    d = stamp_from_name(name).replace("'", "").split()
    label = f"LIVE {d[1]}.{d[2]}.{d[0]}" if d else "LIVE"
    return f'    {{ file: "{name}", label: "{label} · TAPE ?" }},'


def main(paths):
    if not paths:
        sys.exit(__doc__)
    os.makedirs(IMG_DIR, exist_ok=True)
    os.makedirs(VID_DIR, exist_ok=True)
    photos, clips = [], []
    for p in paths:
        base, ext = os.path.splitext(os.path.basename(p))
        name = re.sub(r"-\d+$", "", base)  # "IMG_8654-1" -> "IMG_8654"
        ext = ext.lower()
        print(f"\n{os.path.basename(p)}  ({kb(p)})")
        if ext in PHOTO_EXT:
            photos.append(do_photo(p, name))
        elif ext in VIDEO_EXT:
            clips.append(do_video(p, name))
        else:
            print("  skipped: not a photo or video")
    if photos:
        print("\nPaste into `photos: [` in js/content.js:\n" + "\n".join(photos))
    if clips:
        print("\nPaste into `clips: [` in js/content.js:\n" + "\n".join(clips))


if __name__ == "__main__":
    main(sys.argv[1:])
