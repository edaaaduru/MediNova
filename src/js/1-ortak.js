// Ortak: metinler, mobil menü, form doğrulama.
const MediNova = (globalThis.MediNova = {});

(() => {
  if (typeof document === 'undefined') return;
  const t = (MediNova.t = JSON.parse(document.getElementById('metin').textContent));
  const $ = (MediNova.$ = (s, r = document) => r.querySelector(s));

  // <dialog> odağı içeride tutar ve Esc ile kapanır; tarayıcı odağı açan düğmeye geri verir.
  const drawer = $('#mobil-menu');
  const toggle = $('.menu-toggle');
  toggle.addEventListener('click', () => { drawer.showModal(); toggle.setAttribute('aria-expanded', 'true'); });
  drawer.addEventListener('close', () => toggle.setAttribute('aria-expanded', 'false'));
  drawer.addEventListener('click', (e) => { if (e.target === drawer || e.target.closest('.drawer-close, a')) drawer.close(); });
  matchMedia('(min-width: 64rem)').addEventListener('change', (e) => { if (e.matches && drawer.open) drawer.close(); });

  const letters = (v) => (v.match(/\p{L}/gu) || []).length;
  const rules = {
    required: (v) => (v.trim() ? '' : t.required),
    name: (v) => (!v.trim() ? t.required : letters(v) >= 2 && !/\d/.test(v) ? '' : t.name),
    // 05XX XXX XX XX, +90 5XX… veya başka bir uluslararası numara
    phone: (v) => {
      if (!v.trim()) return t.required;
      const d = v.replace(/[\s().-]/g, '');
      return /^(0[1-9]\d{9}|(\+|00)[1-9]\d{8,13})$/.test(d) ? '' : t.phone;
    },
    email: (v) => (!v.trim() ? t.required : /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(v.trim()) ? '' : t.email),
    message: (v) => (!v.trim() ? t.required : v.trim().length >= 10 ? '' : t.message),
    consent: (_, el) => (el.checked ? '' : t.consent),
  };

  MediNova.setError = (el, message) => {
    $(`#${el.id}-hata`).textContent = message;
    if (message) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    return !message;
  };
  const check = (el) => MediNova.setError(el, rules[el.dataset.rule](el.value, el));

  /** Alandan çıkınca doğrular; hatalı alan yazıldıkça yeniden kontrol edilir. */
  MediNova.watch = (form) => {
    form.querySelectorAll('[data-rule]').forEach((el) => {
      el.addEventListener('blur', () => { if (el.type !== 'checkbox' && el.value) check(el); });
      el.addEventListener('input', () => { if (el.hasAttribute('aria-invalid')) check(el); });
    });
  };
  MediNova.validate = (form) => [...form.querySelectorAll('[data-rule]')].filter((el) => !check(el));

  MediNova.finish = (form, done) => { form.hidden = true; done.hidden = false; done.focus(); done.scrollIntoView({ block: 'center' }); };
  MediNova.restart = (form, done) => { form.reset(); done.hidden = true; form.hidden = false; $('select, input', form).focus(); };
})();
