// Sayfa iskeleti: head, SEO, Open Graph, schema.org.
import { files, text } from './content.js';
import { esc, header, footer, href } from './components.js';

const ogLocale = { tr: 'tr_TR', en: 'en_US' };
const clean = (f) => f.replace(/index\.html$/, '');

export function layout(ctx, body) {
  const t = text[ctx.lang];
  const [title, desc] = t.meta[ctx.page];
  const url = (lang) => ctx.site + clean(files[lang][ctx.page]);
  const is404 = ctx.page === 'notFound';
  const crumbs = ctx.page === 'home' || is404 ? [] : [{
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.nav.home, item: ctx.site + clean(files[ctx.lang].home) },
      { '@type': 'ListItem', position: 2, name: t.nav[ctx.page], item: url(ctx.lang) },
    ],
  }];
  // Klinik kurgusal olduğu için MedicalClinic / Physician türleri bilerek kullanılmadı.
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': ctx.site + '#website', url: ctx.site, name: 'MediNova', alternateName: 'MediNova – Akıllı Klinik', inLanguage: ['tr', 'en'], description: text[ctx.lang].disclaimer },
      { '@type': ctx.page === 'contact' ? 'ContactPage' : 'WebPage', '@id': url(ctx.lang) + '#webpage', url: url(ctx.lang), name: title, description: desc, inLanguage: ctx.lang, isPartOf: { '@id': ctx.site + '#website' }, about: { '@type': 'CreativeWork', name: 'MediNova', genre: 'Student project / Öğrenci projesi', learningResourceType: 'Web design final project' } },
      ...crumbs,
    ],
  };
  return `<!DOCTYPE html>
<html lang="${ctx.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${is404 ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url(ctx.lang)}">
<link rel="alternate" hreflang="tr" href="${url('tr')}">
<link rel="alternate" hreflang="en" href="${url('en')}">
<link rel="alternate" hreflang="x-default" href="${url('tr')}">`}
<meta name="theme-color" content="#167d8d">
<meta property="og:type" content="website">
<meta property="og:site_name" content="MediNova">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url(ctx.lang)}">
<meta property="og:locale" content="${ogLocale[ctx.lang]}">
<meta property="og:image" content="${ctx.site}images/og-medinova.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t.hero.title)} – MediNova">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${href(ctx, 'favicon.svg')}" type="image/svg+xml">
<link rel="stylesheet" href="${href(ctx, 'site.css')}">
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>
<script src="${href(ctx, 'site.js')}" defer></script>
</head>
<body data-page="${ctx.page}">
<a class="skip-link" href="#icerik">${t.skip}</a>
${header(ctx)}
<main id="icerik" tabindex="-1">
${body}
</main>
${footer(ctx)}
<script type="application/json" id="metin">${JSON.stringify(t.js).replace(/</g, '\\u003c')}</script>
</body>
</html>
`;
}
