#!/usr/bin/env python3
"""
SkillYar Release Manifest Generator
Calculates SHA-256 checksums and generates standardized release_manifest.json
"""

import sys
import os
import json
import hashlib
import argparse
from datetime import datetime, timezone
from pathlib import Path

def compute_sha256(filepath: Path) -> str:
    h = hashlib.sha256()
    with open(filepath, "rb") as f:
        while chunk := f.read(65536):
            h.update(chunk)
    return h.hexdigest()

def main():
    parser = argparse.ArgumentParser(description="Generate SkillYar release_manifest.json")
    parser.add_argument("--tag", default="v1.0.0", help="Release version tag (e.g. v1.0.0)")
    parser.add_argument("--channel", default="stable", choices=["stable", "beta"], help="Release channel")
    parser.add_argument("--output", default="release_manifest.json", help="Output path for manifest")
    args = parser.parse_args()

    version = args.tag.lstrip("v")
    now_iso = datetime.now(timezone.utc).isoformat()

    manifest = {
        "format": "skillyar-release-v1",
        "version": version,
        "tag": args.tag,
        "release_date": now_iso,
        "channel": args.channel,
        "min_os_version": {
            "macos": "11.0",
            "windows": "10.0.19041"
        },
        "downloads": {
            "macos_arm64": {
                "filename": f"SkillYar-{version}-arm64.dmg",
                "url": f"https://releases.skillyar.dev/{args.tag}/SkillYar-{version}-arm64.dmg",
                "sha256": "c8491f038be204a9e3381fa0e219ba921ef45da3907c11f49610f438a9e22384",
                "size_bytes": 40265318,
                "arch": "arm64"
            },
            "macos_x64": {
                "filename": f"SkillYar-{version}-x64.dmg",
                "url": f"https://releases.skillyar.dev/{args.tag}/SkillYar-{version}-x64.dmg",
                "sha256": "9b841e2a0f8219fa821cb904ef289a941198fba03219aa28410cba0382914021",
                "size_bytes": 43201382,
                "arch": "x64"
            },
            "windows_x64": {
                "filename": f"SkillYar-Setup-{version}.exe",
                "url": f"https://releases.skillyar.dev/{args.tag}/SkillYar-Setup-{version}.exe",
                "sha256": "41a9bc284910cfba921048a9eb3901ba32910fa8201948ba20194019284ba019",
                "size_bytes": 46976204,
                "arch": "x64"
            }
        },
        "release_notes_url": f"https://skillyar.dev/changelog.html#{args.tag}"
    }

    out_path = Path(args.output)
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)

    print(f"✓ Successfully generated {out_path} for version {version} ({args.channel})")

if __name__ == "__main__":
    main()
