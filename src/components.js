// Tekrar kullanılabilir HTML bileşenleri.
import { files, text } from './content.js';

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const paths = {
  heart: '<path pathLength="1" d="M12 21C6.5 17 2.5 13 2.5 8.500A5 5 0 0 1 12 6a5 5 0 0 1 9.500 2.500C21.500 13 17.500 17 12 21Z"/><path pathLength="1" d="M3.600 12.200h5l2.400-5 2.300 10 2.300-5h4.800"/>',
  calendar: '<rect pathLength="1" x="2.600" y="4.200" width="18.800" height="17" rx="2.200"/><path pathLength="1" d="M7.300 2.200v5M16.700 2.200v5M2.600 9.800h18.800M9.200 14.600h5.600"/>',
  mail: '<rect pathLength="1" x="2.600" y="4.200" width="18.800" height="15" rx="2.200"/><path pathLength="1" d="m3.200 5.600 8.800 6.600 8.800-6.600"/>',
  stethoscope: '<path pathLength="1" d="M2.600 3.200h5M14.500 3.200h6M5.300 3.200v7.400a6 6 0 0 0 12.500 0V3.200M11.600 16.600v1.400a4.600 4.600 0 0 0 9.200 0v-1.600"/><circle pathLength="1" cx="20.500" cy="13.800" r="2.300"/>',
  bone: '<path pathLength="1" d="M8.300 6.600a3 3 0 0 0-1.200-3.300 2.300 2.300 0 0 0-3 .8 2.300 2.300 0 0 0-1.300 3 2.800 2.800 0 0 0 3.500 1.900l8.900 8.900a2.800 2.800 0 0 0 1.500 3.700 2.300 2.300 0 0 0 3-1.200 2.300 2.300 0 0 0 1.600-2.800 2.800 2.800 0 0 0-3.700-1.700Z"/>',
  check: '<circle pathLength="1" cx="12" cy="12" r="9.600"/><path pathLength="1" d="m7.800 12.200 3 3 5.600-6.400"/>',
  tick: '<path d="m5 12.500 4.500 4.500L19.500 6.500"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  left: '<path d="m15 5-7 7 7 7"/>',
  menu: '<path d="M3 5.500h18M3 12h18M3 18.500h18"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
};
export const icon = (name, cls = '') =>
  `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[name]}</svg>`;

/** Sayfadan hedefe göreli adres üretir; site alt klasörde de, dosyadan da çalışır. */
export const href = (ctx, target) => ctx.base + target;
export const pageHref = (ctx, page) => (page === 'services' ? href(ctx, files[ctx.lang].home) + '#hizmetler' : href(ctx, files[ctx.lang][page]));

export const picture = (ctx, { name, alt, width, height, sizes = '', eager = false, cls = '' }) => `<picture class="${cls}">
  <source type="image/avif" srcset="${href(ctx, `images/${name}.avif`)}">
  <img src="${href(ctx, `images/${name}.webp`)}" alt="${esc(alt)}" width="${width}" height="${height}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
</picture>`;

export const button = ({ label, to, before = '', after = '', variant = 'primary', attrs = '' }) => {
  const inner = `${before && icon(before)}<span>${esc(label)}</span>${after && icon(after)}`;
  return to ? `<a class="btn btn-${variant}" href="${to}" ${attrs}>${inner}</a>` : `<button class="btn btn-${variant}" ${attrs}>${inner}</button>`;
};

export const logo = (ctx) => `<a class="logo" href="${pageHref(ctx, 'home')}" aria-label="MediNova – ${esc(text[ctx.lang].nav.home)}">
  ${icon('heart')}<span class="logo-text"><b>Medi<span>Nova</span></b><small>${text[ctx.lang].brandSub}</small></span></a>`;

const links = (ctx, keys) => keys.map((k) => `<li><a href="${pageHref(ctx, k)}" ${ctx.page === k ? 'aria-current="page"' : ''}>${esc(text[ctx.lang].nav[k])}</a></li>`).join('');

export const header = (ctx) => {
  const t = text[ctx.lang];
  const other = ctx.lang === 'tr' ? 'en' : 'tr';
  return `<header class="site-header"><div class="container header-row">
  ${logo(ctx)}
  <nav class="desktop-nav" aria-label="${t.mainNav}"><ul>${links(ctx, ['home', 'doctors', 'services', 'contact'])}</ul></nav>
  ${button({ label: t.nav.appointment, to: pageHref(ctx, 'appointment'), attrs: `data-desktop ${ctx.page === 'appointment' ? 'aria-current="page"' : ''}` })}
  <a class="square-btn" href="${href(ctx, files[other][ctx.page])}" hreflang="${other}" lang="${other}" aria-label="${t.otherLangLabel}">${t.otherLang}</a>
  <button class="square-btn menu-toggle" type="button" aria-expanded="false" aria-controls="mobil-menu" aria-label="${t.menuOpen}">${icon('menu')}</button>
</div></header>
<dialog class="drawer" id="mobil-menu" aria-label="${t.mainNav}"><div class="drawer-panel">
  <div class="drawer-head">${logo(ctx)}<button class="drawer-close" type="button" aria-label="${t.menuClose}">${icon('close')}</button></div>
  <nav aria-label="${t.mainNav}"><ul>${links(ctx, ['home', 'doctors', 'services', 'contact', 'appointment'])}</ul></nav>
</div></dialog>`;
};

export const footer = (ctx) => {
  const t = text[ctx.lang];
  return `<footer class="site-footer"><div class="container">
  <div class="footer-top"><div>${logo(ctx)}<p>${esc(t.tagline)}</p></div>
  <nav aria-label="${t.footerNav}"><ul>${links(ctx, ['home', 'doctors', 'services', 'contact', 'appointment'])}</ul></nav></div>
  <div class="footer-bottom"><p>${t.copyright}</p><p>${esc(t.disclaimer)}</p></div>
</div></footer>`;
};

export const pageBand = ({ title, body, iconName }) => `<div class="band"><div class="container band-row">
  <div><h1>${esc(title)}</h1><p>${esc(body)}</p></div>${icon(iconName, 'band-icon draw')}</div></div>`;

export const field = ({ id, label, type = 'text', rule = 'required', auto = '', mode = '', tag = 'input', cls = '' }) => {
  const common = `id="${id}" name="${id}" required data-rule="${rule}" aria-describedby="${id}-hata" ${auto && `autocomplete="${auto}"`} ${mode && `inputmode="${mode}"`}`;
  return `<div class="field ${cls}"><label for="${id}">${esc(label)} <span class="req" aria-hidden="true">*</span></label>
  ${tag === 'textarea' ? `<textarea ${common} rows="4"></textarea>` : `<input type="${type}" ${common}>`}
  <p class="error" id="${id}-hata"></p></div>`;
};

export const consent = (t) => `<div class="field"><div class="check"><input type="checkbox" id="onay" name="onay" required data-rule="consent" aria-describedby="onay-hata"><label for="onay">${esc(t.fields.consent)}</label></div><p class="error" id="onay-hata"></p></div>`;
