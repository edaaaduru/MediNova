// Bağımlılıksız derleyici: src/ → dist/
// SITE_URL: canlı adres. Netlify'da kendiliğinden URL değişkeninden alınır. Canonical, sitemap ve OG için gerekir.
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { files, text } from '../src/content.js';
import { layout } from '../src/layout.js';
import { pages } from '../src/pages.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const site = (process.env.SITE_URL || (process.env.NETLIFY && process.env.URL) || 'http://localhost:4173/').replace(/\/*$/, '/');
const write = async (name, data) => { const p = join(dist, name); await mkdir(dirname(p), { recursive: true }); await writeFile(p, data); };
const concat = async (dir) => (await Promise.all((await readdir(join(root, dir))).sort().map((f) => readFile(join(root, dir, f), 'utf8')))).join('\n');

await rm(dist, { recursive: true, force: true });
await cp(join(root, 'src/static'), dist, { recursive: true });
await write('site.css', (await concat('src/css')).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '\n').trim());
await write('site.js', await concat('src/js'));

for (const lang of ['tr', 'en']) {
  for (const page of Object.keys(pages)) {
    // 404 herhangi bir derinlikte açılabildiği için mutlak yol kullanır.
    const base = page === 'notFound' ? new URL(site).pathname : lang === 'en' ? '../' : '';
    const ctx = { lang, page, site, base };
    await write(files[lang][page], layout(ctx, pages[page](ctx)));
  }
}

const clean = (f) => f.replace(/index\.html$/, '');
const indexed = ['home', 'doctors', 'appointment', 'contact'];
const today = new Date().toISOString().slice(0, 10);
await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['tr', 'en'].flatMap((lang) => indexed.map((p) => `  <url><loc>${site}${clean(files[lang][p])}</loc><lastmod>${today}</lastmod>${['tr', 'en'].map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${site}${clean(files[l][p])}"/>`).join('')}</url>`)).join('\n')}
</urlset>
`);
await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}sitemap.xml\n`);
await write('llms.txt', `# MediNova – Akıllı Klinik

> MediNova, Grafik Animasyon 1 dersi için hazırlanmış kurgusal bir klinik web sitesidir. Gerçek sağlık hizmeti sunmaz, gerçek randevu almaz ve tıbbi tavsiye vermez. (Fictional clinic, student project; no real healthcare, appointments or medical advice.)

- Diller / Languages: Türkçe, English
- Doktor profilleri kurgusaldır. / Doctor profiles are fictional.
- Formlar yalnızca tarayıcıda çalışır; kişisel bilgi gönderilmez veya kaydedilmez. / Forms run in the browser only.

${['tr', 'en'].map((lang) => `## ${lang === 'tr' ? 'Türkçe sayfalar' : 'English pages'}\n\n${indexed.map((p) => `- [${text[lang].nav[p]}](${site}${clean(files[lang][p])}): ${text[lang].meta[p][1]}`).join('\n')}`).join('\n\n')}
`);
await write('.nojekyll', '');
console.log(`dist/ hazır – ${site}`);
