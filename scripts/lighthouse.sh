#!/usr/bin/env bash
# Bütün sayfaları mobil Lighthouse ile ölçer. Kullanım: LIGHTHOUSE=/yol/lighthouse scripts/lighthouse.sh [adres]
set -u
URL="${1:-http://localhost:4173/}"; LH="${LIGHTHOUSE:-npx lighthouse}"; OUT="$(mktemp -d)"
echo "| Sayfa | Performans | Erişilebilirlik | En iyi uygulamalar | SEO | LCP | CLS | TBT |"
echo "| --- | --- | --- | --- | --- | --- | --- | --- |"
for p in "" doktorlar.html randevu.html iletisim.html en/ en/doctors.html en/appointment.html en/contact.html; do
  $LH "${URL}${p}" --quiet --output=json --output-path="$OUT/r.json" --chrome-flags="--headless=new --no-sandbox" >/dev/null 2>&1
  node -e '
    const r=JSON.parse(require("fs").readFileSync(process.argv[1])),s=k=>Math.round(r.categories[k].score*100),a=k=>r.audits[k].displayValue;
    console.log(`| /${process.argv[2]} | ${s("performance")} | ${s("accessibility")} | ${s("best-practices")} | ${s("seo")} | ${a("largest-contentful-paint")} | ${a("cumulative-layout-shift")} | ${a("total-blocking-time")} |`);
    if(process.env.V)for(const c of ["accessibility","seo","best-practices","performance"])for(const x of r.categories[c].auditRefs){const q=r.audits[x.id];if(x.weight&&q.score!==null&&q.score<0.9)console.error(c,x.id,q.title)}' "$OUT/r.json" "$p"
done
