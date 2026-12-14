#!/usr/bin/env python3
"""
Auto-generate PredatorOS source changelogs (JSON + Markdown) from repositories
in the PredatorOS organization.

Prefers reading PredatorOS/manifest (predator.xml) via GitHub API when
CHANGELOG_TOKEN has access to private repos, and falls back to listing all
accessible organization repositories so GitHub Actions works out of the box
even with the default GITHUB_TOKEN.

Uses only Python 3 standard library.
"""

from __future__ import annotations

import concurrent.futures
import datetime as dt
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ORG = os.environ.get("PREDATOR_ORG", "PredatorOS")
DEFAULT_BRANCH = os.environ.get("PREDATOR_BRANCH", "celerity")
LOOKBACK_DAYS = int(os.environ.get("CHANGELOG_DAYS", "45"))
MAX_COMMITS = int(os.environ.get("CHANGELOG_MAX_COMMITS", "250"))
PER_REPO_LIMIT = int(os.environ.get("CHANGELOG_PER_REPO", "30"))
TOKEN = os.environ.get("CHANGELOG_TOKEN") or os.environ.get("GITHUB_TOKEN") or ""

ROOT_DIR = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT_DIR / "changelogs"
OUT_JSON = OUT_DIR / "source_changelog.json"
OUT_MD = OUT_DIR / "source_changelog.md"

EXCLUDED_REPOS = {"OTA", "website"}

NOISY_MERGE_RE = re.compile(
    r"^(Merge pull request #\d+|Merge branch '|Merge remote-tracking branch ')",
    re.IGNORECASE,
)

COMPONENT_MAP = {
    "packages_apps_PredatorWings": "PredatorWings",
    "packages_apps_Updater": "System Updater",
    "packages_apps_Settings": "Settings",
    "packages_apps_Launcher3": "Launcher",
    "packages_apps_PredatorDex": "Predator DeX",
    "packages_apps_PredatorSystemUI": "SystemUI",
    "packages_apps_PredatorSetupWizard": "Setup Wizard",
    "packages_apps_GameSpace": "GameSpace",
    "packages_apps_LMOFreeform": "Freeform",
    "packages_apps_ParanoidSense": "Face Unlock",
    "packages_apps_ThemePicker": "Theme Picker",
    "packages_apps_WallpaperPicker2": "Wallpaper Picker",
    "packages_apps_Dialer": "Dialer",
    "frameworks_base": "Frameworks",
    "android_frameworks_native": "Frameworks Native",
    "frameworks_av": "Media & Audio",
    "frameworks_libs_systemui": "SystemUI Libs",
    "frameworks_opt_telephony": "Telephony",
    "system_sepolicy": "SEPolicy",
    "system_core": "System Core",
    "system_update_engine": "Update Engine",
    "system_security": "Security",
    "system_netd": "Networking",
    "system_memory_lmkd": "Memory Manager",
    "android_vendor_aospa": "Vendor",
    "android_vendor_addons": "Vendor Addons",
    "manifest": "Manifest",
    "bionic": "Bionic",
    "build_make": "Build System",
    "build_soong": "Build System",
    "android_build_release": "Release Config",
}


def component_label(repo: str) -> str:
    if repo in COMPONENT_MAP:
        return COMPONENT_MAP[repo]
    cleaned = repo
    for prefix in (
        "android_",
        "packages_apps_",
        "packages_modules_",
        "packages_services_",
        "packages_providers_",
        "vendor_qcom_opensource_",
    ):
        if cleaned.startswith(prefix):
            cleaned = cleaned[len(prefix) :]
            break
    return cleaned.replace("_", " ").strip() or repo


def http_get(url: str, accept: str = "application/vnd.github+json") -> bytes:
    headers = {
        "User-Agent": "PredatorOS-Changelog-Bot/1.0",
        "Accept": accept,
    }
    if TOKEN and "api.github.com" in url:
        headers["Authorization"] = f"Bearer {TOKEN}"
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=25) as resp:
        return resp.read()


def fetch_org_repo_metadata() -> dict[str, dict]:
    """Return {repo_name: {private: bool, default_branch: str}} for accessible org repos."""
    meta: dict[str, dict] = {}
    page = 1
    while True:
        url = f"https://api.github.com/orgs/{ORG}/repos?per_page=100&page={page}&type=all"
        try:
            items = json.loads(http_get(url).decode("utf-8"))
        except Exception as e:
            print(f"[warn] Failed listing org repos page {page}: {e}", file=sys.stderr)
            break
        if not isinstance(items, list) or not items:
            break
        for r in items:
            name = r.get("name")
            if not name or name in EXCLUDED_REPOS:
                continue
            meta[name] = {
                "private": bool(r.get("private", False)),
                "default_branch": r.get("default_branch") or DEFAULT_BRANCH,
            }
        if len(items) < 100:
            break
        page += 1
    return meta


def fetch_manifest_repos() -> list[tuple[str, str]] | None:
    url = f"https://api.github.com/repos/{ORG}/manifest/contents/predator.xml?ref={DEFAULT_BRANCH}"
    try:
        raw = http_get(url, accept="application/vnd.github.raw")
    except urllib.error.HTTPError as e:
        print(
            f"[info] Manifest API returned HTTP {e.code}; falling back to org repo listing.",
            file=sys.stderr,
        )
        return None
    except Exception as e:
        print(f"[info] Manifest fetch failed ({e}); falling back to org repo listing.", file=sys.stderr)
        return None

    root = ET.fromstring(raw)
    repos: list[tuple[str, str]] = []
    seen: set[str] = set()
    for proj in root.findall("project"):
        if proj.attrib.get("remote") != "predator":
            continue
        full_name = proj.attrib.get("name", "")
        if not full_name.startswith(f"{ORG}/"):
            continue
        repo = full_name.split("/", 1)[1]
        if repo in seen or repo in EXCLUDED_REPOS:
            continue
        seen.add(repo)
        rev = proj.attrib.get("revision") or DEFAULT_BRANCH
        repos.append((repo, rev))
    return repos


def parse_iso_timestamp(value: str) -> int:
    parsed = dt.datetime.fromisoformat(value.replace("Z", "+00:00"))
    return int(parsed.timestamp())


def fetch_repo_commits(
    repo: str,
    branch: str,
    since_iso: str,
    is_private: bool,
) -> list[dict]:
    params = urllib.parse.urlencode(
        {
            "sha": branch,
            "since": since_iso,
            "per_page": str(PER_REPO_LIMIT),
        }
    )
    url = f"https://api.github.com/repos/{ORG}/{repo}/commits?{params}"
    try:
        payload = json.loads(http_get(url).decode("utf-8"))
    except urllib.error.HTTPError as e:
        if e.code in (403, 404, 409):
            print(f"[skip] {ORG}/{repo}@{branch}: HTTP {e.code}", file=sys.stderr)
            return []
        raise
    except Exception as e:
        print(f"[warn] {ORG}/{repo}@{branch}: {e}", file=sys.stderr)
        return []

    if not isinstance(payload, list):
        return []

    items: list[dict] = []
    comp = component_label(repo)
    for entry in payload:
        commit_obj = entry.get("commit") or {}
        message = (commit_obj.get("message") or "").strip()
        title = message.splitlines()[0].strip() if message else ""
        if not title or NOISY_MERGE_RE.match(title):
            continue

        # Prefer committer date so cherry-picked commits reflect when they landed in PredatorOS.
        committer = commit_obj.get("committer") or {}
        author = commit_obj.get("author") or {}
        date_str = committer.get("date") or author.get("date")
        if not date_str:
            continue

        ts = parse_iso_timestamp(date_str)
        date_day = dt.datetime.fromtimestamp(ts, tz=dt.timezone.utc).strftime("%Y-%m-%d")
        sha_full = entry.get("sha") or ""
        sha_short = sha_full[:7]
        author_name = (
            author.get("name")
            or (entry.get("author") or {}).get("login")
            or committer.get("name")
            or "PredatorOS"
        )
        # Omit direct commit URL for private repos so public users don't hit GitHub 404 pages.
        html_url = (
            ""
            if is_private
            else (entry.get("html_url") or f"https://github.com/{ORG}/{repo}/commit/{sha_full}")
        )

        items.append(
            {
                "timestamp": ts,
                "date": date_day,
                "repo": repo,
                "component": comp,
                "sha": sha_short,
                "title": title,
                "author": author_name,
                "url": html_url,
            }
        )
    return items


def render_markdown(commits: list[dict], generated_ts: int) -> str:
    gen_date = dt.datetime.fromtimestamp(generated_ts, tz=dt.timezone.utc).strftime(
        "%Y-%m-%d %H:%M UTC"
    )
    lines = [
        "# PredatorOS Source Changelog",
        "",
        f"> Automatically generated from `{ORG}` (`{DEFAULT_BRANCH}`) · Last updated: {gen_date}",
        "",
    ]
    if not commits:
        lines.append("_No recent source commits found._")
        lines.append("")
        return "\n".join(lines)

    current_day: str | None = None
    for c in commits:
        if c["date"] != current_day:
            if current_day is not None:
                lines.append("")
            current_day = c["date"]
            lines.append(f"## {current_day}")
            lines.append("")
        sha_part = f"[`{c['sha']}`]({c['url']})" if c["url"] else f"`{c['sha']}`"
        lines.append(f"- **[{c['component']}]** {c['title']} ({sha_part} — {c['author']})")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    now = dt.datetime.now(tz=dt.timezone.utc)
    since = now - dt.timedelta(days=LOOKBACK_DAYS)
    since_iso = since.strftime("%Y-%m-%dT%H:%M:%SZ")

    org_meta = fetch_org_repo_metadata()
    repos = fetch_manifest_repos()
    if not repos:
        repos = [
            (name, info["default_branch"])
            for name, info in sorted(org_meta.items())
            if info["default_branch"] == DEFAULT_BRANCH
        ]

    print(f"Scanning {len(repos)} repositories since {since_iso}...")

    all_commits: list[dict] = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        futures = {
            pool.submit(
                fetch_repo_commits,
                repo,
                rev,
                since_iso,
                org_meta.get(repo, {}).get("private", False),
            ): repo
            for repo, rev in repos
        }
        for fut in concurrent.futures.as_completed(futures):
            all_commits.extend(fut.result())

    # Deduplicate by (repo, date, title) so cherry-picked PR commits merged from
    # maintenance branches don't appear twice under the same day.
    dedup: dict[tuple[str, str, str], dict] = {}
    for c in sorted(all_commits, key=lambda x: x["timestamp"], reverse=True):
        key = (c["repo"], c["date"], c["title"])
        if key not in dedup:
            dedup[key] = c
    commits = sorted(
        dedup.values(),
        key=lambda c: (c["timestamp"], c["repo"], c["sha"]),
        reverse=True,
    )[:MAX_COMMITS]

    generated_ts = int(now.timestamp())
    if OUT_JSON.exists():
        try:
            prev = json.loads(OUT_JSON.read_text(encoding="utf-8"))
            if prev.get("commits") == commits and isinstance(prev.get("generated_at"), int):
                generated_ts = prev["generated_at"]
                print(f"No new commits detected ({len(commits)} commits unchanged).")
        except Exception:
            pass

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    data = {
        "generated_at": generated_ts,
        "branch": DEFAULT_BRANCH,
        "days": LOOKBACK_DAYS,
        "commits": commits,
    }
    OUT_JSON.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    OUT_MD.write_text(render_markdown(commits, generated_ts), encoding="utf-8")

    print(f"Wrote {len(commits)} commits to {OUT_JSON} and {OUT_MD}.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
