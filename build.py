"""Bundle the game into one offline HTML file using Python 3."""
from pathlib import Path
from re import sub

root = Path(__file__).resolve().parent
page = (root / "index.html").read_text(encoding="utf-8")
license_text = (root / "THREE-LICENSE.txt").read_text(encoding="utf-8")

def inline(match):
    name = match.group(1)
    code = (root / name).read_text(encoding="utf-8")
    if name == "three.min.js":
        code = "/*\n" + license_text + "*/\n" + code
    if "</script" in code.lower():
        raise ValueError("Closing tag found in " + name)
    return "<script>\n" + code + "\n</script>"

html = sub(r'<script src="([\w.]+)"></script>', inline, page)
(root / "STILL-AWAKE.html").write_text(html, encoding="utf-8")
