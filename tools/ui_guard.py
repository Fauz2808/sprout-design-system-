#!/usr/bin/env python3
"""Block stale Sprout UI from new videos, posts and prototypes.

Rule (Ahmad, 30 Nov 2026): app UI in anything new comes from the CURRENT design, exported fresh for that
piece. Current Daily Brief = the live Assist prototype (sprout-assist-tasks.vercel.app), Figma 15866:59799. Static app-screen exports sitting in the website asset folders are old UI (e.g. the
"Sprout AI / Your day, in order" Daily Brief with the Events / AI Assist / Chat / Clubs tab bar) and must
never be used again.

    python3 tools/ui_guard.py build              # (re)hash the deny list into tools/stale-ui.json
    python3 tools/ui_guard.py check <path> ...   # exit 1 if any stale UI is used under <path>
    python3 tools/ui_guard.py check-icons <path> ...   # just the Sprout feature icon rules

check flags three things:
  1. any image whose SHA-256 matches a denied export (catches renamed copies), and
  2. any text file (html/css/js/py/json/md) that references a denied filename, and
  3. coded UI (html/js/css) that still renders the old Daily Brief words ("Your day, in order", ...), and
  4. any text file that names an old Figma frame (13266:240565, 14282:23224) as a source, unless the
     same line calls it old.
Provenance docs (SOURCES.md, PROVENANCE.md) and this guard's own files are skipped for (2).
"""
import hashlib
from html import unescape
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DENY_JSON = os.path.join(ROOT, "tools", "stale-ui.json")
ASSETS = "01 - Website/sprout-reach-scene-iteration/assets"

# Every static app-screen export in the website asset folder. None of them is current UI.
DENIED = [
    "daily-brief-updated.png", "daily-brief-attention-card.png", "daily-brief-attention-card-v2.png",
    "sprout-deployed-daily-brief.png", "events-updated.png", "event-details.webp", "chat-updated.png",
    "class-chat.png", "class-calendar.png", "class-links.png", "class-updates.png", "clubs-updated.png",
    "member-directory.webp", "birthday-invitation-card.png", "push-clover.png",
    "sprout-assist-home.png", "sprout-assist-carpool.png", "sprout-assist-carpool-figma.png",
    "sprout-assist-club.png", "sprout-assist-club-figma.png", "sprout-assist-event.png",
    "sprout-assist-event-figma.png", "sprout-assist-reminder.png", "sprout-assist-reminder-figma.png",
    "hand-mom-iphone-17-pro-max.png", "hand-mom-tap.png",
    "c/brief-screen.webp", "c/chat.webp", "c/assist.webp",
]
# The old Daily Brief's own words. Coded mockups (html/js/css) that still render them are old UI.
OLD_UI_TEXT = re.compile(r"Your day, in order|Full, but manageable|Need your attention")
# Old Figma frames (CLAUDE.md, 30 Nov): the Dev Ready Daily Brief and its App Store crop. A brief or draft
# that names one as the source for new UI will export old UI. Lines that call it old are allowed.
OLD_UI_NODES = re.compile(r"(?<![\d:])(13266:240565|14282:23224)(?![\d:])")
OLD_UI_NODE_OK = re.compile(r"\b(old|stale|banned|superseded|never|not|instead of|denied|deny)\b", re.I)
CODE_EXT = {".html", ".js", ".mjs", ".jsx", ".ts", ".tsx", ".vue", ".css"}
IMAGE_EXT = {".png", ".webp", ".jpg", ".jpeg", ".gif", ".avif"}
TEXT_EXT = CODE_EXT | {".py", ".json", ".md", ".txt"}
SKIP_TEXT = {"SOURCES.md", "PROVENANCE.md", "stale-ui.json", "ui_guard.py"}
SKIP_DIRS = {"node_modules", ".git", ".codex-cache", "__pycache__"}

# Fingerprints of the retired artwork, including copies that have been renamed.
RETIRED_ICONS = {
    "aa1efde0cd7cb3f6ef9bf216df5d127d87a8b37c4764044e8b4c6e4fbbe95d30": "pink-ring calendar",
    "87bc7877c62e9d4db2753214516c7707a41d1917659a0b21fb45a597e2adaefc": "calendar and checkmark",
    "50ad1282297605f9ec0badbf774cd18e4f58dac2bded738ecb125c8d0116f34d": "calendar and checkmark (website export)",
    "afe8491bf0c1d770ec5bc534765b6aef3181bf40d1662a9889afda868f5d628b": "old weekly planner",
    "17f0a7e9bc67c4b76c1cddcf4de4f7f960641d2649fc27f3be28dc3d9bef7ddb": "old birthday cake",
}
# Match icons beside these product labels. Date-picker controls and emoji in a
# parent's event title or chat message are independent of the heading artwork.
BRIEF_LABEL = r"(?:Happening today|Upcoming events|Today['’]s lunch|Birthdays|New messages|Your invitations)\b"
OLD_MARK = (
    r"(?:[\U0001f300-\U0001faff\u2600-\u27bf]\ufe0f?"
    r"|<(?:i|span)\b[^<>]*?\bph[-\s][^<>]*>"
    r"|<(?:Calendar\w*|Cake|Chat\w*|Envelope\w*|ForkKnife|Utensils)\b[^<>]*/>)"
)
INLINE_TAGS = r"(?:\s|</?(?:i|span|b|small|text)\b[^<>]*>)*"
OLD_BRIEF_ICON = re.compile(
    OLD_MARK + INLINE_TAGS + BRIEF_LABEL + "|" + BRIEF_LABEL + INLINE_TAGS + OLD_MARK, re.I
)


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def build():
    entries = []
    for rel in DENIED:
        p = os.path.join(ROOT, ASSETS, rel)
        if not os.path.exists(p):
            print(f"missing (kept by name only): {rel}")
            entries.append({"file": rel, "sha256": None})
            continue
        entries.append({"file": rel, "sha256": sha256(p)})
    data = {"rule": "Stale app UI. Export the current Figma frame for each new piece instead.",
            "source_folder": ASSETS, "denied": entries}
    with open(DENY_JSON, "w") as f:
        json.dump(data, f, indent=2)
    print(f"wrote {DENY_JSON}: {len(entries)} entries")


def scan_files(paths):
    for path in paths:
        if os.path.isfile(path):
            yield path
        else:
            for directory, folders, files in os.walk(path):
                folders[:] = [d for d in folders if d not in SKIP_DIRS]
                for name in files:
                    yield os.path.join(directory, name)


def check(paths, icons_only=False):
    with open(DENY_JSON) as f:
        data = json.load(f)
    hashes = {e["sha256"]: e["file"] for e in data["denied"] if e["sha256"]}
    names = sorted({os.path.basename(e["file"]) for e in data["denied"]}, key=len, reverse=True)
    name_re = re.compile(r"(?<![\w-])(" + "|".join(re.escape(n) for n in names) + r")")
    deny_dir = os.path.realpath(os.path.join(ROOT, ASSETS))
    hits = [(p, "path does not exist") for p in paths if not os.path.exists(p)]
    for p in scan_files(paths):
        ext = os.path.splitext(p)[1].lower()
        if ext in IMAGE_EXT:
            h = sha256(p)
            if h in RETIRED_ICONS:
                hits.append((p, f"retired Sprout illustration: {RETIRED_ICONS[h]}"))
            if not icons_only and h in hashes and os.path.commonpath([os.path.realpath(p), deny_dir]) != deny_dir:
                hits.append((p, f"copy of stale {hashes[h]}"))
            continue
        if ext not in TEXT_EXT or os.path.basename(p) in SKIP_TEXT or (icons_only and ext not in CODE_EXT):
            continue
        with open(p, encoding="utf-8", errors="ignore") as f:
            source = f.read()
        if ext in CODE_EXT:
            markup = unescape(source)
            for match in OLD_BRIEF_ICON.finditer(markup):
                line = 1 + markup.count("\n", 0, match.start())
                hits.append((f"{p}:{line}", "use the Sprout Assist 3D illustration for this Daily Brief heading"))
        if icons_only:
            continue
        for i, line in enumerate(source.splitlines(), 1):
            m = name_re.search(line)
            if m:
                hits.append((f"{p}:{i}", f"references stale {m.group(1)}"))
            elif ext in CODE_EXT and OLD_UI_TEXT.search(line):
                hits.append((f"{p}:{i}", "renders the old Daily Brief header or attention card"))
            else:
                n = OLD_UI_NODES.search(line)
                if n and not OLD_UI_NODE_OK.search(line):
                    hits.append((f"{p}:{i}", f"names old Figma frame {n.group(1)} as a source; current Daily Brief is 15866:59799"))
    for where, why in hits:
        print(f"STALE UI  {where}  ({why})")
    if hits:
        print(f"{len(hits)} finding(s)")
    else:
        print("clean: no retired Sprout feature icons" if icons_only else "clean: no stale UI")
    return 1 if hits else 0


if __name__ == "__main__":
    if len(sys.argv) >= 2 and sys.argv[1] == "build":
        build()
    elif len(sys.argv) >= 3 and sys.argv[1] in ("check", "check-icons"):
        sys.exit(check(sys.argv[2:], icons_only=sys.argv[1] == "check-icons"))
    else:
        print(__doc__)
        sys.exit(2)
