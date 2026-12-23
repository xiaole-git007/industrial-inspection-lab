"""Build the offline page from trusted repository sources."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def source(name):
    return (ROOT / "src" / name).read_text(encoding="utf-8-sig").strip()


def build():
    docs = json.loads(source("content.json"))
    assert len(docs) == 12 and all(d["items"] and d["title"] for d in docs)
    payload = json.dumps(docs, ensure_ascii=False).replace("<", "\\u003c")
    script = "\n".join([f"const docs = {payload};", source("rules.js"),
                        source("pump.js"), source("app.js")])
    template = source("template.html")
    assert template.count("/* STYLE */") == template.count("/* SCRIPT */") == 1
    return template.replace("/* STYLE */", source("styles.css")).replace("/* SCRIPT */", script) + "\n"


if __name__ == "__main__":
    page = ROOT / "index.html"
    html = build()
    if "--check" in sys.argv:
        if page.read_text(encoding="utf8") != html:
            sys.exit("Run python scripts/build.py to refresh index.html")
    else:
        page.write_bytes(html.encode("utf8"))
