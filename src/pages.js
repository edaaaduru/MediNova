import { doctors, files, text } from './content.js';
import { button, consent, esc, field, icon, pageBand, pageHref, picture } from './components.js';

const doctorName = (d, lang) => (lang === 'en' ? d.name.replace('Doç.', 'Assoc. Prof.').replace('Op. Dr.', 'Dr.').replace('Uzm. Dr.', 'Dr.') : d.name);

export function home(ctx) {
  const t = text[ctx.lang];
  return `<section class="hero"><div class="container grid hero-row">
  <div class="hero-text">
    <p class="eyebrow">${icon('heart', 'draw')}${t.brandSub}</p>
    <h1>${esc(t.hero.title)}</h1>
    <p class="lead">${esc(t.hero.body)}</p>
    ${button({ label: t.nav.appointment, to: pageHref(ctx, 'appointment'), before: 'calendar' })}
  </div>
  <div class="hero-visual">${picture(ctx, { name: 'hero-doktor', alt: t.hero.alt, width: 342, height: 530, eager: true })}</div>
</div></section>
<section class="section services" id="hizmetler" aria-labelledby="hizmetler-baslik"><div class="container">
  <h2 id="hizmetler-baslik">${esc(t.services.title)}</h2>
  <ul class="service-list">${t.services.items.map(([ic, name, body]) => `<li class="card service"><span class="badge">${icon(ic)}</span><h3>${esc(name)}</h3><p>${esc(body)}</p></li>`).join('')}</ul>
</div></section>
<section class="assistant" aria-labelledby="asistan-baslik"><div class="container grid">
  <div class="assistant-text"><span class="badge">${icon('heart')}</span><h2 id="asistan-baslik">${esc(t.assistant.title)}</h2><p>${esc(t.assistant.body)}</p><p class="note">${esc(t.assistant.note)}</p></div>
  <form class="assistant-form" id="asistan">
    <div class="field"><label for="islem">${esc(t.assistant.label)}</label>
    <select id="islem">${t.assistant.options.map(([p, label]) => `<option value="${pageHref(ctx, p)}">${esc(label)}</option>`).join('')}</select></div>
    ${button({ label: t.assistant.go, after: 'right', attrs: 'type="submit"' })}
  </form>
</div></section>`;
}

export function doctorsPage(ctx) {
  const t = text[ctx.lang]; const d = t.doctors;
  const portrait = (doc) => picture(ctx, { name: doc.id, alt: d.portrait.replace('{name}', doctorName(doc, ctx.lang)).replace('{branch}', doc[ctx.lang].branch), width: 627, height: 290 });
  return `${pageBand({ title: d.title, body: d.body, iconName: 'heart' })}
<section class="section" aria-label="${esc(d.title)}"><div class="container">
  <div class="filter"><label class="label" for="uzmanlik">${esc(d.filter)}</label>
    <select id="uzmanlik"><option value="">${esc(d.all)}</option>${Object.entries(t.specialties).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join('')}</select>
    <p class="sr-only" role="status" id="doktor-sayisi" data-text="${esc(d.count)}"></p></div>
  <ul class="grid doctor-list">${doctors.map((doc) => `<li class="card doctor" data-specialty="${doc.specialty}">
    ${portrait(doc)}<div class="doctor-body"><h2>${esc(doctorName(doc, ctx.lang))}</h2><p>${esc(doc[ctx.lang].branch)}</p>
    ${button({ label: d.view, attrs: `type="button" data-profile="${doc.id}" aria-haspopup="dialog" aria-label="${esc(d.view)}: ${esc(doctorName(doc, ctx.lang))}"` })}</div></li>`).join('')}</ul>
</div></section>
${doctors.map((doc) => `<dialog class="profile" id="${doc.id}" aria-labelledby="${doc.id}-ad">
  <button class="square-btn profile-close" type="button" aria-label="${d.close}">${icon('close')}</button>
  ${portrait(doc)}
  <div class="profile-body"><h2 id="${doc.id}-ad">${esc(doctorName(doc, ctx.lang))}</h2><p class="muted">${esc(doc[ctx.lang].branch)}</p>
  <p>${esc(doc[ctx.lang].bio)}</p>
  <h3>${esc(d.focus)}</h3><ul class="tags">${doc[ctx.lang].focus.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
  <h3>${esc(d.days)}</h3><p>${esc(doc[ctx.lang].days)}</p>
  <p class="note muted">${esc(d.fictional)}</p>
  ${button({ label: d.book, to: `${pageHref(ctx, 'appointment')}#${doc.id}`, before: 'calendar', attrs: 'data-book' })}</div>
</dialog>`).join('\n')}`;
}

export function appointment(ctx) {
  const t = text[ctx.lang]; const a = t.appointment;
  return `${pageBand({ title: a.title, body: a.body, iconName: 'calendar' })}
<section class="section" aria-label="${esc(a.title)}"><div class="container">
  <ol class="steps" aria-label="${esc(a.stepsLabel)}">${a.steps.map((s, i) => `<li ${i === 0 ? 'aria-current="step"' : ''}><b>${i + 1}</b><span>${esc(s)}</span></li>`).join('')}</ol>
  <noscript><p class="noscript">${esc(t.noscript)}</p></noscript>
  <div class="card booking">
  <form id="randevu" novalidate>
    <div class="field"><label for="doktor">${esc(a.doctor)} <span class="req" aria-hidden="true">*</span></label>
      <select id="doktor" name="doktor" required aria-describedby="doktor-hata"><option value="">${esc(a.choose)}</option>${doctors.map((doc) => `<option value="${doc.id}" data-days="${doc.workdays.join('')}">${esc(doctorName(doc, ctx.lang))} – ${esc(doc[ctx.lang].branch)}</option>`).join('')}</select>
      <p class="error" id="doktor-hata"></p></div>
    <div class="suggest"><div><h2>${esc(a.smart)}</h2><p id="oneri" role="status">${esc(a.smartBody)}</p></div>
      ${button({ label: a.suggest, before: 'calendar', variant: 'outline', attrs: 'type="button" id="oner"' })}</div>
    <div class="when">
      <div role="group" aria-labelledby="tarih-baslik"><h2 id="tarih-baslik">${esc(a.date)}</h2>
        <div class="calendar">
          <div class="cal-head"><button type="button" id="onceki" aria-label="${esc(a.prev)}">${icon('left')}</button><p id="ay" aria-live="polite">&nbsp;</p><button type="button" id="sonraki" aria-label="${esc(a.next)}">${icon('right')}</button></div>
          <div class="cal-week" aria-hidden="true">${t.js.weekdays.map((w) => `<span>${w}</span>`).join('')}</div>
          <div class="cal-days" id="gunler"></div>
          <label class="sr-only" for="tarih">${esc(a.dateInput)}</label><input type="date" id="tarih" aria-describedby="tarih-hata">
        </div><p class="error" id="tarih-hata"></p></div>
      <div role="group" aria-labelledby="saat-baslik" aria-describedby="saat-hata"><h2 id="saat-baslik">${esc(a.times)}</h2><div class="slots" id="saatler"></div><p class="error" id="saat-hata" role="status"></p></div>
    </div>
    <fieldset class="personal"><legend>${esc(a.personal)}</legend>
      ${field({ id: 'ad', label: t.fields.first, rule: 'name', auto: 'given-name' })}
      ${field({ id: 'soyad', label: t.fields.last, rule: 'name', auto: 'family-name' })}
      ${field({ id: 'telefon', label: t.fields.phone, type: 'tel', rule: 'phone', auto: 'tel', mode: 'tel', cls: 'wide' })}
    </fieldset>
    ${consent(t)}
    ${button({ label: a.submit, after: 'tick', attrs: 'type="submit" data-submit' })}
  </form>
  <div class="done" id="tamam" tabindex="-1" hidden>${icon('check', 'draw')}<h2>${esc(a.doneTitle)}</h2>
    <dl><dt>${esc(a.doctorShort)}</dt><dd data-out="doctor"></dd><dt>${esc(a.time)}</dt><dd data-out="when"></dd><dt>${esc(a.person)}</dt><dd data-out="person"></dd><dt>${esc(a.code)}</dt><dd data-out="code"></dd></dl>
    <p>${esc(a.doneBody)}</p>${button({ label: a.again, variant: 'outline', attrs: 'type="button" data-again' })}</div>
  </div>
</div></section>`;
}

export function contact(ctx) {
  const t = text[ctx.lang]; const c = t.contact;
  return `${pageBand({ title: c.title, body: c.body, iconName: 'mail' })}
<section class="section" aria-label="${esc(c.title)}"><div class="container contact-row">
  <div class="contact-panel"><span class="badge">${icon('mail')}</span><h2>${esc(c.panel)}</h2><p>${esc(c.panelBody)}</p><h3>${esc(c.hours)}</h3><p>${esc(c.hoursBody)}</p><h3>${esc(c.details)}</h3><dl>${c.detailList.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
  <div class="card contact-card">
  <form id="iletisim" novalidate>
    ${field({ id: 'ad', label: t.fields.first, rule: 'name', auto: 'given-name' })}
    ${field({ id: 'soyad', label: t.fields.last, rule: 'name', auto: 'family-name' })}
    ${field({ id: 'eposta', label: t.fields.email, type: 'email', rule: 'email', auto: 'email', mode: 'email', cls: 'wide' })}
    ${field({ id: 'konu', label: t.fields.subject, cls: 'wide' })}
    ${field({ id: 'mesaj', label: t.fields.message, rule: 'message', tag: 'textarea', cls: 'wide' })}
    <div class="wide">${consent(t)}</div>
    ${button({ label: c.submit, attrs: 'type="submit" data-submit' })}
  </form>
  <div class="done" id="tamam" tabindex="-1" hidden>${icon('check', 'draw')}<h2>${esc(c.doneTitle)}</h2><p>${esc(c.doneBody)}</p>${button({ label: c.again, variant: 'outline', attrs: 'type="button" data-again' })}</div>
  </div>
</div></section>`;
}

export function notFound(ctx) {
  const n = text[ctx.lang].notFound;
  return `<section class="not-found"><div class="container"><p class="code" aria-hidden="true">404</p><h1><span class="sr-only">404 – </span>${esc(n.title)}</h1><p>${esc(n.body)}</p>${button({ label: n.home, to: pageHref(ctx, 'home') })}</div></section>
${ctx.lang === 'tr' ? `<script>if(location.pathname.startsWith(${JSON.stringify(ctx.base + 'en/')}))location.replace(${JSON.stringify(ctx.base + files.en.notFound)})</script>` : ''}`;
}

export const pages = { home, doctors: doctorsPage, appointment, contact, notFound };
