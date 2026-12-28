# MediNova – Akıllı Klinik

Grafik Animasyon 1 dersi final projesi. Tasarım ekranlarından geliştirilen, Türkçe ve İngilizce, responsive bir klinik web sitesi.

> **Kurgusaldır.** Gerçek bir klinik değildir, gerçek randevu almaz, tıbbi tavsiye vermez. Formlara gerçek kişisel bilgi yazmayın.

**Canlı site:** _henüz yayınlanmadı – aşağıdaki “Yayınlama” adımlarından sonra bağlantıyı buraya ekleyin_

## Özellikler

- Ana sayfa, Doktorlarımız, Akıllı Randevu, İletişim ve özel 404 sayfası; her birinin TR ve EN sürümü
- Uzmanlığa göre doktor filtresi ve açılır doktor profilleri
- Doktorun günlerine ve dolu saatlere göre en yakın boş zamanı bulan öneri (kural tabanlıdır, yapay zekâ kullanmaz)
- Klavyeyle kullanılabilen takvim, form doğrulama, mobil hamburger menü
- Kişisel bilgi saklanmaz ve gönderilmez. Tarayıcıda yalnızca ayrılan demo saat tutulur (`doktor|tarih|saat`)

## Çalıştırma

Node.js 18 veya üstü yeterlidir; kurulacak paket yoktur.

```bash
npm start        # derler ve http://localhost:4173 adresinde açar
npm test         # takvim ve dil testleri
python3 tests/tarayici.py    # tarayıcı testleri (pip install playwright pillow, playwright install chromium)
```

## Yapı

| Yol | İçerik |
| --- | --- |
| `src/content.js` | Bütün TR/EN metinler ve kurgusal doktor verileri |
| `src/components.js` | Buton, alan, logo, başlık, alt bilgi, ikon gibi bileşenler |
| `src/pages.js`, `src/layout.js` | Sayfalar; head, SEO ve schema.org iskeleti |
| `src/css/1-tokens.css` | Renk, yazı, boşluk ve köşe değişkenleri |
| `src/js/` | Menü, form doğrulama, takvim, filtre |
| `scripts/build.mjs` | `dist/` klasörünü, sitemap.xml, robots.txt ve llms.txt dosyalarını üretir |
| `design/` | Tasarım referans ekranları ve ölçüler |
| `docs/karsilastirma/` | Tasarım (sol) ve site (sağ) ekran görüntüleri |

## Yayınlama (GitHub Pages, ücretsiz)

1. GitHub'da `medinova` adında boş ve **Public** bir depo açın (README eklemeyin).
2. Depoda **Settings → Pages → Source: GitHub Actions** seçin.
3. Bu klasörde çalıştırın:
   ```bash
   git remote add origin https://github.com/KULLANICI/medinova.git
   git push -u origin main
   ```
4. **Actions** sekmesindeki akış bitince site `https://KULLANICI.github.io/medinova/` adresinde açılır. Adresi bu dosyaya ekleyin.

`robots.txt` yalnızca alan adının kökünde geçerlidir; `github.io/medinova/` altında arama motorları dosyayı okumayabilir. Sitemap'i Google Search Console'a elle ekleyebilirsiniz.

## Test sonuçları

29 Aralık 2026'da yerel sunucuda ölçüldü; canlı sitede yeniden ölçülmelidir.

- Birim testleri: 6/6
- Tarayıcı testleri: 36/36 (320, 390, 768, 1024, 1440 px; axe-core ihlali yok)
- Lighthouse, mobil:

| Sayfa | Performans | Erişilebilirlik | En iyi uygulamalar | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| / | 100 | 100 | 100 | 100 | 0.9 s | 0 | 0 ms |
| /doktorlar.html | 100 | 100 | 100 | 100 | 1.3 s | 0 | 0 ms |
| /randevu.html | 100 | 100 | 100 | 100 | 0.9 s | 0 | 10 ms |
| /iletisim.html | 100 | 100 | 100 | 100 | 0.9 s | 0 | 0 ms |
| /en/ | 100 | 100 | 100 | 100 | 1.0 s | 0 | 0 ms |
| /en/doctors.html | 100 | 100 | 100 | 100 | 1.3 s | 0 | 0 ms |
| /en/appointment.html | 100 | 100 | 100 | 100 | 0.9 s | 0 | 10 ms |
| /en/contact.html | 100 | 100 | 100 | 100 | 0.9 s | 0 | 0 ms |

Tasarımla ortalama piksel farkı (`python3 scripts/compare.py`):

| Ekran | Fark |
| --- | --- |
| ana-sayfa | %1.09 |
| doktorlarimiz | %0.87 |
| akilli-randevu | %1.19 |
| iletisim | %0.93 |
| 404 | %0.98 |
| mobil-ana-sayfa | %1.99 |
| mobil-menu | %0.49 |
| mobil-randevu | %2.21 |

## Tasarımdan bilinen farklar

- Depoda PSD yoktur; ölçüler PDF ekranlarından alındı. Fotoğraflar da bu ekranlardan kırpıldığı için yüksek çözünürlüklü ekranlarda yumuşak görünür.
- Takvimde geçmiş aya dönüş düğmesi ve doktorun çalışmadığı günler pasif görünür.
- Logo alt yazısı okunabilirlik için 10,5 px yerine 11 px yapıldı.
- 768 px düzeni, doktor profili, başarı ekranları ve mobil sayfaların alt bölümleri tasarımda yoktu; aynı stil rehberiyle tamamlandı.

## Kullanılan araçlar

- [Impeccable](https://github.com/pbakaus/impeccable) 4.13 (Apache-2.0): denetim rehberi ve `detect` taraması. “Arial çok yaygın” ve “hero üst etiketi” uyarıları tasarıma sadık kalmak için uygulanmadı.
- Playwright, axe-core, Lighthouse: test ve ölçüm
- Kod, Claude (yapay zekâ) desteğiyle geliştirildi.
