"""Uçtan uca tarayıcı testleri. Önce `npm start`; sonra: python3 tests/tarayici.py [adres]
Yalnızca uydurma test verisi kullanır. axe-core için AXE=/yol/axe.min.js verilebilir."""
import os, sys
from playwright.sync_api import sync_playwright, expect

URL = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4173/").rstrip("/") + "/"
PAGES = ["", "doktorlar.html", "randevu.html", "iletisim.html", "404.html", "en/", "en/doctors.html", "en/appointment.html", "en/contact.html", "en/404.html"]
results = []
def ok(name, cond, detail=""):
    results.append(bool(cond)); print(("GEÇTİ  " if cond else "KALDI  ") + name + (f" – {detail}" if detail and not cond else ""))

with sync_playwright() as p:
    b = p.chromium.launch()
    errors = []
    def ctx(w, h=900, **k):
        c = b.new_context(viewport={"width": w, "height": h}, timezone_id="Europe/Istanbul", locale="tr-TR", **k)
        c.on("weberror", lambda e: errors.append(str(e.error)))
        return c

    for w in (320, 390, 768, 1024, 1440):
        c = ctx(w); page = c.new_page(); bad = []
        for path in PAGES:
            page.goto(URL + path)
            o = page.evaluate("document.documentElement.scrollWidth - innerWidth")
            if o > 0: bad.append(f"{path or 'index'}:+{o}px")
        ok(f"{w} px: yatay taşma yok (10 sayfa)", not bad, ", ".join(bad)); c.close()

    c = ctx(1440); page = c.new_page(); broken = set(); seen = set()
    for path in PAGES:
        page.goto(URL + path)
        for link in page.eval_on_selector_all("a[href]", "a => a.map(x => x.href)"):
            seen.add(link.split("#")[0])
        ok_h1 = page.locator("h1").count() == 1 and page.locator("img:not([alt])").count() == 0
        if not ok_h1: broken.add("h1/alt " + path)
    for link in seen:
        if c.request.get(link).status != 200: broken.add(link)
    ok(f"{len(seen)} iç bağlantı açılıyor, her sayfada tek h1 ve alt metinler var", not broken, str(broken))
    r = page.goto(URL + "yok/boyle/sayfa"); ok("Bilinmeyen adres 404 durum kodu ve stilli sayfa verir", r.status == 404 and page.evaluate("getComputedStyle(document.querySelector('.not-found')).textAlign") == "center")
    page.goto(URL + "en/missing"); page.wait_for_url("**/en/404.html"); ok("/en/ altındaki 404 İngilizce açılır", "could not find" in page.inner_text("h1"))
    c.close()

    c = ctx(390, 844, has_touch=True); page = c.new_page(); page.goto(URL)
    page.click(".menu-toggle"); ok("Hamburger menü açılır", page.locator("#mobil-menu").is_visible() and page.get_attribute(".menu-toggle", "aria-expanded") == "true")
    for _ in range(12): page.keyboard.press("Tab")
    ok("Odak menünün dışındaki sayfa öğelerine kaçmaz", page.evaluate("document.activeElement === document.body || !!document.activeElement.closest('#mobil-menu')"))
    page.keyboard.press("Escape"); ok("Esc menüyü kapatır, odak düğmeye döner", not page.locator("#mobil-menu").is_visible() and page.evaluate("document.activeElement.className").find("menu-toggle") >= 0)
    page.click(".menu-toggle"); page.click("#mobil-menu >> text=Hizmetler"); ok("Menüden Hizmetler'e gidilir ve menü kapanır", page.url.endswith("#hizmetler") and not page.locator("#mobil-menu").is_visible())
    small = []
    for path in PAGES:
        page.goto(URL + path)
        small += page.evaluate("""[...document.querySelectorAll('a,button,select,input')].filter(e => { const r = e.getBoundingClientRect(); return r.width && !e.closest('.skip-link,.check,.logo') && !e.matches('.skip-link') && r.height < 43.5 }).map(e => location.pathname + ' ' + e.outerHTML.slice(0, 60))""")
    ok("Mobil dokunma alanları en az 44 px yüksek", not small, "; ".join(small[:3]))
    c.close()

    c = ctx(1440); page = c.new_page(); page.goto(URL)
    page.keyboard.press("Tab"); page.keyboard.press("Enter"); ok("İçeriğe geç bağlantısı klavyeyle çalışır", page.url.endswith("#icerik"))
    page.select_option("#islem", label="Doktorları incelemek istiyorum"); page.click("#asistan button"); page.wait_for_url("**/doktorlar.html"); ok("Asistan doğru sayfaya yönlendirir", True)
    page.select_option("#uzmanlik", "cardiology"); ok("Filtre yalnızca kardiyoloji doktorunu gösterir", page.locator(".doctor:visible").count() == 1 and "Ayşe Demir" in page.inner_text(".doctor:visible"))
    page.click(".doctor:visible button"); dlg = page.locator("#ayse-demir"); ok("Doktor profili açılır", dlg.is_visible())
    dlg.locator("[data-book]").click(); page.wait_for_url("**/randevu.html#ayse-demir"); ok("Profilden gelince doktor seçilidir", page.input_value("#doktor") == "ayse-demir")
    page.click("text=English") if page.locator("text=English").count() else page.click("header .square-btn[hreflang=en]"); ok("Dil düğmesi aynı sayfanın İngilizcesini açar", page.url.endswith("en/appointment.html") and page.get_attribute("html", "lang") == "en")
    c.close()

    c = ctx(1440); page = c.new_page(); page.goto(URL + "randevu.html")
    page.click("#oner"); ok("Doktor seçmeden öneri istenirse uyarır", page.inner_text("#doktor-hata") != "")
    page.click("[data-submit]"); n = page.locator("[aria-invalid=true]").count(); ok("Boş randevu formu gönderilmez, hatalar görünür", n >= 5 and page.locator("#tamam").is_hidden() and page.inner_text("#tarih-hata") != "" and page.inner_text("#saat-hata") != "", f"{n} hata")
    page.select_option("#doktor", "emre-kaya"); page.click("#oner")
    first = page.input_value("#tarih"); ok("Öneri tarih ve saati seçer", first and page.locator("#saatler [aria-pressed=true]").count() == 1 and "Önerimiz" in page.inner_text("#oneri"))
    page.click("#oner"); ok("İkinci tıklama daha geç bir gün önerir", page.input_value("#tarih") > first)
    page.locator("#gunler [aria-pressed=true]").focus(); before = page.evaluate("document.activeElement.dataset.date"); page.keyboard.press("ArrowRight"); after = page.evaluate("document.activeElement.dataset.date"); ok("Takvimde ok tuşu sonraki uygun güne gider", after > before, f"{before}->{after}")
    page.keyboard.press("Enter"); ok("Enter günü seçer", page.input_value("#tarih") == after)
    page.click("#oner"); chosen = page.input_value("#tarih"); slot = page.inner_text("#saatler [aria-pressed=true]")
    page.fill("#ad", "Deneme"); page.fill("#soyad", "Kullanıcı"); page.fill("#telefon", "123"); page.click("[data-submit]"); ok("Geçersiz telefon reddedilir", "0555" in page.inner_text("#telefon-hata"))
    page.fill("#telefon", "0555 000 00 00"); page.check("#onay"); reqs = []; page.on("request", lambda r: reqs.append(r.url)); page.click("[data-submit]")
    ok("Geçerli demo randevu onaylanır", page.locator("#tamam").is_visible() and "DEMO-" in page.inner_text("#tamam") and slot in page.inner_text("#tamam"))
    store = page.evaluate("JSON.stringify(localStorage)"); ok("Kişisel bilgi saklanmaz ve ağa gönderilmez", "Deneme" not in store and "0555" not in store and not reqs, store)
    page.click("[data-again]"); page.select_option("#doktor", "emre-kaya"); page.fill("#tarih", chosen); page.dispatch_event("#tarih", "change"); ok("Ayrılan saat artık dolu görünür", page.locator(f"#saatler button[data-slot='{slot}']").is_disabled())
    page.goto(URL + "iletisim.html"); page.click("[data-submit]"); ok("Boş iletişim formu 6 hata gösterir", page.locator("[aria-invalid=true]").count() == 6 and page.evaluate("document.activeElement.id") == "ad")
    for k, v in {"ad": "Deneme", "soyad": "Kullanıcı", "eposta": "yanlis@", "konu": "Test", "mesaj": "Bu bir deneme mesajıdır."}.items(): page.fill("#" + k, v)
    page.check("#onay"); page.click("[data-submit]"); ok("Geçersiz e-posta reddedilir", page.locator("#tamam").is_hidden() and page.locator("[aria-invalid=true]").count() == 1)
    page.fill("#eposta", "deneme@ornek.com"); page.click("[data-submit]"); ok("Geçerli iletişim formu demo sonucu gösterir", page.locator("#tamam").is_visible())
    c.close()

    c = ctx(1440, reduced_motion="reduce"); page = c.new_page(); page.goto(URL); ok("Azaltılmış hareket tercihinde animasyon çalışmaz", page.evaluate("document.getAnimations().length") == 0); c.close()

    axe = os.environ.get("AXE")
    if axe:
        for w in (390, 1440):
            c = ctx(w, reduced_motion="reduce"); page = c.new_page(); found = []
            for path in PAGES:
                page.goto(URL + path); page.add_script_tag(path=axe)
                r = page.evaluate("axe.run()"); found += [f"{path}:{v['id']}:{v['nodes'][0]['html'][:90]}" for v in r["violations"]]
            if w == 1440:
                page.goto(URL + "doktorlar.html#ayse-demir"); page.add_script_tag(path=axe); found += ["profil:" + v["id"] for v in page.evaluate("axe.run()")["violations"]]
            ok(f"axe-core {w} px: ihlal yok", not found, "\n        ".join(sorted(set(found)))); c.close()
    ok("Konsolda JavaScript hatası yok", not errors, str(errors[:3]))
    b.close()
print(f"\n{sum(results)}/{len(results)} test geçti"); sys.exit(0 if all(results) else 1)
