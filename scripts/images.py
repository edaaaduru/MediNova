"""Tasarım ekranlarındaki fotoğrafları kırpıp WebP ve AVIF olarak kaydeder.

Kaynak düz PDF ekranı olduğu için çözünürlük ekrandaki boyutla sınırlıdır.
Özgün PSD / fotoğraflar geldiğinde bu dosyalar aynı adlarla değiştirilmelidir.
Çalıştırma: python3 scripts/images.py   (Pillow >= 11.3 gerekir)
"""
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parent.parent
out = root / "src/static/images"
out.mkdir(parents=True, exist_ok=True)

crops = {
    "hero-doktor": ("01-masaustu-ana-sayfa", (883, 91, 1225, 621)),
    "mehmet-yilmaz": ("02-masaustu-doktorlarimiz", (35, 425, 662, 715)),
    "ayse-demir": ("02-masaustu-doktorlarimiz", (687, 425, 1314, 715)),
    "emre-kaya": ("02-masaustu-doktorlarimiz", (35, 895, 662, 1185)),
    "selin-arslan": ("02-masaustu-doktorlarimiz", (687, 895, 1314, 1185)),
}
for name, (screen, box) in crops.items():
    im = Image.open(root / "design" / f"{screen}.webp").convert("RGB").crop(box)
    im.save(out / f"{name}.webp", quality=84, method=6)
    im.save(out / f"{name}.avif", quality=66, speed=4)
    print(name, im.size)
