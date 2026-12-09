#!/usr/bin/env python3
"""Deploy ./dist to Hostinger subdomain directory (hallo.matices.ch) via FTP."""

import ftplib
import os
import posixpath
import sys
import time
from concurrent.futures import ThreadPoolExecutor, as_completed

DIST_DIR = os.path.abspath("dist")
RAW_HOST = os.environ["FTP_SERVER"].strip()
FTP_HOST = RAW_HOST.removeprefix("ftp://").removeprefix("ftps://").split("/")[0].split(":")[0]
FTP_PORT = int(RAW_HOST.split(":")[-1]) if ":" in RAW_HOST.split("/")[-1] and RAW_HOST.split(":")[-1].isdigit() else 21
FTP_USER = os.environ["FTP_USERNAME"]
FTP_PASS = os.environ["FTP_PASSWORD"]


def connect_ftp() -> ftplib.FTP:
    ftp = ftplib.FTP()
    ftp.connect(FTP_HOST, FTP_PORT, timeout=30)
    ftp.login(FTP_USER, FTP_PASS)
    ftp.set_pasv(True)
    return ftp


def ensure_remote_dir(ftp: ftplib.FTP, remote_dir: str) -> None:
    parts = [p for p in remote_dir.strip("/").split("/") if p]
    curr = "/" if remote_dir.startswith("/") else ""
    for part in parts:
        curr = posixpath.join(curr, part) if curr else part
        try:
            ftp.cwd(curr)
        except ftplib.error_perm:
            ftp.mkd(curr)
            ftp.cwd(curr)


def get_remote_sizes(ftp: ftplib.FTP, remote_dir: str) -> dict[str, int]:
    sizes: dict[str, int] = {}
    try:
        for name, facts in ftp.mlsd(remote_dir):
            if facts.get("type") == "file" and "size" in facts:
                sizes[name] = int(facts["size"])
    except Exception:
        pass
    return sizes


def upload_one(rel_path: str, target_root: str) -> tuple[str, str]:
    local_path = os.path.join(DIST_DIR, rel_path)
    remote_path = posixpath.join(target_root, rel_path.replace(os.sep, "/"))
    remote_dir = posixpath.dirname(remote_path)
    filename = posixpath.basename(remote_path)

    last_err: Exception | None = None
    for attempt in range(3):
        ftp = connect_ftp()
        try:
            ensure_remote_dir(ftp, remote_dir)
            with open(local_path, "rb") as f:
                ftp.storbinary(f"STOR {filename}", f, blocksize=65536)
            return rel_path, "uploaded"
        except Exception as exc:
            last_err = exc
            time.sleep(1 + attempt)
        finally:
            try:
                ftp.quit()
            except Exception:
                ftp.close()
    raise RuntimeError(f"Failed uploading {rel_path}: {last_err}")


def main() -> int:
    ftp = connect_ftp()
    try:
        home_dir = ftp.pwd()
        root_entries = sorted(os.path.basename(p) for p in ftp.nlst(home_dir))
        print(f"FTP home '{home_dir}' entries: {root_entries}")

        target_root = None
        for candidate in ("public_html/hallomatices", "hallomatices"):
            full_candidate = posixpath.normpath(posixpath.join(home_dir, candidate))
            try:
                ftp.cwd(full_candidate)
                target_root = ftp.pwd()
                sub_entries = sorted(os.path.basename(p) for p in ftp.nlst("."))
                print(f"Found target '{target_root}', existing entries ({len(sub_entries)}): {sub_entries[:20]}")
                break
            except ftplib.error_perm as exc:
                print(f"Candidate '{full_candidate}' not accessible: {exc}")

        if not target_root:
            print("ERROR: Could not locate hallomatices target directory on FTP server.", file=sys.stderr)
            return 1

        # Remove stale Hostinger placeholder if removable
        try:
            ftp.cwd(target_root)
            ftp.delete("default.php")
            print("Deleted stale default.php")
        except Exception as exc:
            print(f"Note removing default.php: {exc}")

        # Collect all files in dist/, prioritizing non-image files first
        core_files: list[str] = []
        image_files: list[str] = []
        for root, _dirs, files in os.walk(DIST_DIR):
            for fname in sorted(files):
                full = os.path.join(root, fname)
                rel = os.path.relpath(full, DIST_DIR).replace(os.sep, "/")
                if rel.startswith("images/"):
                    image_files.append(rel)
                else:
                    core_files.append(rel)

        # Create required directories cleanly on main session first
        all_dirs = sorted({posixpath.dirname(posixpath.join(target_root, r)) for r in core_files + image_files})
        for d in all_dirs:
            ensure_remote_dir(ftp, d)

        # Upload core files synchronously first so subdomain goes live immediately
        print(f"Uploading {len(core_files)} core files to {target_root}...")
        for rel in core_files:
            local_path = os.path.join(DIST_DIR, rel)
            remote_dir = posixpath.dirname(posixpath.join(target_root, rel))
            fname = posixpath.basename(rel)
            ftp.cwd(remote_dir)
            with open(local_path, "rb") as f:
                ftp.storbinary(f"STOR {fname}", f, blocksize=65536)
        print("Core files uploaded successfully.")

        # Cache remote sizes per image directory so unchanged files can be skipped
        remote_size_cache: dict[str, dict[str, int]] = {}
        for d in sorted({posixpath.dirname(posixpath.join(target_root, r)) for r in image_files}):
            remote_size_cache[d] = get_remote_sizes(ftp, d)
    finally:
        try:
            ftp.quit()
        except Exception:
            ftp.close()

    pending_images: list[str] = []
    for rel in image_files:
        local_size = os.path.getsize(os.path.join(DIST_DIR, rel))
        remote_dir = posixpath.dirname(posixpath.join(target_root, rel))
        fname = posixpath.basename(rel)
        if remote_size_cache.get(remote_dir, {}).get(fname) == local_size:
            continue
        pending_images.append(rel)

    print(f"Images total={len(image_files)}, to upload={len(pending_images)}...")
    if pending_images:
        errors: list[str] = []
        uploaded_count = 0
        with ThreadPoolExecutor(max_workers=4) as pool:
            futures = {pool.submit(upload_one, rel, target_root): rel for rel in pending_images}
            for fut in as_completed(futures):
                rel = futures[fut]
                try:
                    fut.result()
                    uploaded_count += 1
                    if uploaded_count % 50 == 0 or uploaded_count == len(pending_images):
                        print(f"Uploaded {uploaded_count}/{len(pending_images)} images")
                except Exception as exc:
                    errors.append(f"{rel}: {exc}")
        if errors:
            print(f"ERROR uploading {len(errors)} images, first 5: {errors[:5]}", file=sys.stderr)
            return 1

    print("hallomatices deployment complete.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
