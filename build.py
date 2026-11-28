"""Outil de build TalcoTime.

  python build.py          vérifie le projet, met à jour le cache du service worker, crée talcotime.zip
  python build.py --check  vérifie seulement (utilisé par GitHub Actions)
"""
import hashlib, json, pathlib, re, sys, zipfile

ROOT = pathlib.Path(__file__).parent
APP = ["index.html", "style.css", "app.js", "manifest.json", "favicon.svg", "favicon.ico",
       "icon-192.png", "icon-512.png", "maskable-512.png"]
EXTRA = ["sw.js", "README.md", "serve.py", "gen_icons.py", "build.py"]


def check():
    errors = [f"fichier manquant : {f}" for f in APP + ["sw.js"] if not (ROOT / f).exists()]
    try:
        manifest = json.loads((ROOT / "manifest.json").read_text(encoding="utf8"))
        for icon in manifest.get("icons", []):
            if not (ROOT / icon["src"]).exists():
                errors.append(f"icône du manifest introuvable : {icon['src']}")
    except Exception as e:  # noqa: BLE001
        errors.append(f"manifest.json invalide : {e}")
    html = (ROOT / "index.html").read_text(encoding="utf8")
    for ref in re.findall(r'(?:href|src)="([^"#?]+)"', html):
        if not ref.startswith(("http", "data:")) and not (ROOT / ref).exists():
            errors.append(f"index.html référence un fichier absent : {ref}")
    return errors


def bump():
    h = hashlib.sha1()
    for f in APP:
        h.update((ROOT / f).read_bytes())
    tag = h.hexdigest()[:8]
    sw = (ROOT / "sw.js").read_text(encoding="utf8")
    sw = re.sub(r"const C='talcotime-[^']*'", f"const C='talcotime-{tag}'", sw, count=1)
    (ROOT / "sw.js").write_text(sw, encoding="utf8")
    return tag


def pack(name="talcotime.zip"):
    out = ROOT.parent / name if ROOT.name == "talcotime" else ROOT / name
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        for f in APP + EXTRA:
            z.write(ROOT / f, f)
        for p in (ROOT / ".github").rglob("*"):
            if p.is_file():
                z.write(p, p.relative_to(ROOT).as_posix())
    return out


if __name__ == "__main__":
    errs = check()
    if errs:
        print("\n".join("✗ " + e for e in errs))
        sys.exit(1)
    print("✓ projet valide")
    if "--check" not in sys.argv:
        print("✓ cache du service worker :", bump())
        print("✓ archive créée :", pack())
