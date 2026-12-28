"""Tasarım ekranı ile çalışan siteyi aynı genişlikte yan yana koyar.
Kullanım: python3 scripts/compare.py [adres] [çıktı klasörü]   (Pillow, playwright gerekir)"""
import sys
from pathlib import Path
from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent.parent
url = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4173/").rstrip("/") + "/"
out = Path(sys.argv[2] if len(sys.argv) > 2 else root / "docs/karsilastirma")
out.mkdir(parents=True, exist_ok=True)
# ad, tasarım, sayfa, genişlik, yükseklik (0 = tam sayfa), eylem
shots = [
    ("ana-sayfa", "01-masaustu-ana-sayfa", "", 1348, 0, None),
    ("doktorlarimiz", "02-masaustu-doktorlarimiz", "doktorlar.html", 1348, 0, None),
    ("akilli-randevu", "03-masaustu-akilli-randevu", "randevu.html", 1348, 0, None),
    ("iletisim", "09-ek-iletisim", "iletisim.html", 1348, 0, None),
    ("404", "10-ek-404", "olmayan-sayfa", 1363, 872, None),
    ("mobil-ana-sayfa", "06-mobil-ana-sayfa", "", 375, 844, None),
    ("mobil-menu", "07-mobil-acik-menu", "", 390, 844, "menu"),
    ("mobil-randevu", "08-mobil-randevu", "randevu.html", 375, 844, None),
]
with sync_playwright() as p:
    b = p.chromium.launch()
    for name, ref, page_path, w, h, action in shots:
        c = b.new_context(viewport={"width": w, "height": h or 900}, reduced_motion="reduce", locale="en-US", timezone_id="Europe/Istanbul")
        page = c.new_page()
        page.goto(url + page_path, wait_until="networkidle")
        if action == "menu":
            page.click(".menu-toggle")
            page.evaluate("document.activeElement.blur()")
        if not h:
            page.evaluate("document.querySelectorAll('img').forEach(i => i.loading = 'eager')")
            page.wait_for_timeout(300)
        shot = out / f"{name}.png"
        page.screenshot(path=str(shot), full_page=not h)
        live = Image.open(shot).convert("RGB")
        design = Image.open(root / "design" / f"{ref}.webp").convert("RGB")
        W, H = min(live.width, design.width), min(live.height, design.height)
        diff = ImageChops.difference(live.crop((0, 0, W, H)), design.crop((0, 0, W, H))).convert("L")
        mean = sum(i * n for i, n in enumerate(diff.histogram())) / (W * H) / 255 * 100
        print(f"{name}: tasarım {design.size}, site {live.size}, ortalama piksel farkı %{mean:.2f}")
        side = Image.new("RGB", (design.width + live.width + 24, max(design.height, live.height)), "#52656c")
        side.paste(design, (0, 0)); side.paste(live, (design.width + 24, 0))
        side.save(out / f"{name}-yan-yana.webp", quality=88)
        diff.save(f"/tmp/diff-{name}.png")
        shot.unlink()
    b.close()
