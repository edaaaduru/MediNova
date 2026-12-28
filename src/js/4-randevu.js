// Akıllı randevu: takvim, saatler, zaman önerisi, onay.
(() => {
  if (typeof document === 'undefined') return;
  const { $, t, schedule: S, setError } = MediNova;
  const form = $('#randevu');
  if (!form) return;

  const el = { doctor: $('#doktor'), days: $('#gunler'), month: $('#ay'), prev: $('#onceki'), next: $('#sonraki'), date: $('#tarih'), slots: $('#saatler'), note: $('#oneri'), done: $('#tamam') };
  const steps = [...document.querySelectorAll('.steps li')];
  const defaultNote = el.note.textContent;
  const now = () => new Date();
  const fmt = (date, opts) => new Intl.DateTimeFormat(t.locale, opts).format(S.parse(date));
  const long = (date) => fmt(date, { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' });
  const state = { date: '', slot: '', month: S.iso(now()).slice(0, 7), suggested: '' };

  // Yalnızca doktor|tarih|saat saklanır; ad ve telefon hiçbir zaman kaydedilmez.
  const KEY = 'medinova-demo-dolu';
  let memory = [];
  const booked = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : memory; } catch { return memory; } };
  const book = (key) => { memory = [...booked(), key]; try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch { /* depolama kapalı */ } };

  const doctor = () => {
    const o = el.doctor.selectedOptions[0];
    return el.doctor.value ? { id: o.value, days: [...o.dataset.days].map(Number), name: o.textContent } : null;
  };
  const dayOpen = (date) => S.inRange(date, now()) && S.worksOn(doctor(), date);
  const error = (id, message) => { $(`#${id}-hata`).textContent = message; };

  function drawSteps() {
    const n = !doctor() ? 0 : state.date && state.slot ? 2 : 1;
    steps.forEach((li, i) => { li.classList.toggle('past', i < n); if (i === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
  }

  function drawDays() {
    const first = `${state.month}-01`;
    const today = S.iso(now());
    const last = S.addDays(today, S.RANGE);
    el.month.textContent = fmt(first, { month: 'long', year: 'numeric' });
    el.prev.disabled = state.month <= today.slice(0, 7);
    el.next.disabled = state.month >= last.slice(0, 7);
    el.days.replaceChildren();
    let tabStop = null;
    for (let date = first; date.startsWith(state.month); date = S.addDays(date, 1)) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = Number(date.slice(8)); b.dataset.date = date; b.tabIndex = -1;
      b.setAttribute('aria-label', long(date) + (date === today ? `, ${t.today}` : ''));
      b.setAttribute('aria-pressed', String(date === state.date));
      b.disabled = !dayOpen(date);
      if (date === today) b.classList.add('today');
      if (date === first) b.style.gridColumnStart = ((S.parse(date).getDay() + 6) % 7) + 1;
      if (!b.disabled && (!tabStop || date === state.date)) tabStop = b;
      el.days.append(b);
    }
    if (tabStop) tabStop.tabIndex = 0;
  }

  function drawSlots() {
    const d = doctor();
    const known = d && state.date;
    el.slots.replaceChildren(...S.SLOTS.map((slot) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = slot; b.dataset.slot = slot;
      b.disabled = Boolean(known) && !S.isFree(d, state.date, slot, now(), booked());
      b.setAttribute('aria-pressed', String(slot === state.slot));
      if (b.disabled) b.setAttribute('aria-label', `${slot}, ${t.full}`);
      return b;
    }));
    error('saat', known && [...el.slots.children].every((b) => b.disabled) ? t.noTimes : '');
  }

  function draw() {
    const d = doctor();
    let lost = '';
    if (state.date && !dayOpen(state.date)) state.date = '';
    if (d && state.date && state.slot && !S.isFree(d, state.date, state.slot, now(), booked())) { lost = state.slot; state.slot = ''; }
    el.date.value = state.date;
    drawDays(); drawSlots(); drawSteps();
    if (lost && !$('#saat-hata').textContent) error('saat', t.slotTaken.replace('{time}', lost));
  }

  function pickDate(date) {
    state.date = date; state.month = date.slice(0, 7); error('tarih', ''); el.date.removeAttribute('aria-invalid'); draw();
  }

  el.doctor.addEventListener('change', () => { state.suggested = ''; el.note.textContent = defaultNote; el.note.classList.remove('on'); if (el.doctor.value) setError(el.doctor, ''); draw(); });
  const shift = (n) => { const d = S.parse(`${state.month}-01`); d.setMonth(d.getMonth() + n); state.month = S.iso(d).slice(0, 7); drawDays(); };
  el.prev.addEventListener('click', () => shift(-1));
  el.next.addEventListener('click', () => shift(1));
  el.days.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { pickDate(b.dataset.date); $(`[data-date="${b.dataset.date}"]`, el.days).focus(); } });
  // Ok tuşları uygun günler arasında gezer, gerekirse ay değiştirir.
  el.days.addEventListener('keydown', (e) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    const from = e.target.dataset?.date;
    if (!step || !from) return;
    e.preventDefault();
    let date = S.addDays(from, step);
    while (S.inRange(date, now()) && !dayOpen(date)) date = S.addDays(date, step);
    if (!S.inRange(date, now())) return;
    if (!date.startsWith(state.month)) { state.month = date.slice(0, 7); drawDays(); }
    el.days.querySelectorAll('button').forEach((b) => { b.tabIndex = b.dataset.date === date ? 0 : -1; });
    $(`[data-date="${date}"]`, el.days).focus();
  });
  el.date.min = S.iso(now());
  el.date.max = S.addDays(el.date.min, S.RANGE);
  el.date.addEventListener('change', () => {
    const v = el.date.value;
    if (!v) { state.date = ''; draw(); return; }
    if (dayOpen(v)) { pickDate(v); return; }
    state.date = ''; drawDays(); drawSlots(); drawSteps();
    error('tarih', t.dateClosed); el.date.setAttribute('aria-invalid', 'true');
  });
  el.slots.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    state.slot = b.dataset.slot; error('saat', ''); draw(); $(`[data-slot="${b.dataset.slot}"]`, el.slots).focus();
  });

  $('#oner').addEventListener('click', () => {
    const d = doctor();
    if (!d) { setError(el.doctor, t.doctor); el.doctor.focus(); return; }
    const found = S.suggest(d, now(), booked(), state.suggested) || S.suggest(d, now(), booked());
    el.note.classList.add('on');
    if (!found) { el.note.textContent = t.noSlot; return; }
    state.slot = found.slot; state.suggested = found.date;
    pickDate(found.date);
    el.note.textContent = t.suggested.replace('{date}', long(found.date)).replace('{time}', found.slot);
  });

  MediNova.watch(form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    draw();
    const d = doctor();
    const wrong = [];
    if (!setError(el.doctor, d ? '' : t.doctor)) wrong.push(el.doctor);
    if (!state.date) { error('tarih', t.date); wrong.push(el.date); }
    if (!state.slot) { if (!$('#saat-hata').textContent) error('saat', t.time); const s = $('button:not(:disabled)', el.slots); if (s) wrong.push(s); }
    wrong.push(...MediNova.validate(form));
    if (wrong.length) { wrong[0].focus(); return; }
    book(`${d.id}|${state.date}|${state.slot}`);
    const out = { doctor: d.name, when: `${long(state.date)}, ${state.slot}`, person: `${form.ad.value.trim()} ${form.soyad.value.trim()}`, code: `DEMO-${Math.random().toString(36).slice(2, 7).toUpperCase()}` };
    Object.entries(out).forEach(([k, v]) => { $(`[data-out="${k}"]`).textContent = v; });
    steps.forEach((li) => { li.classList.add('past'); li.removeAttribute('aria-current'); });
    MediNova.finish(form, el.done);
  });
  $('[data-again]', el.done).addEventListener('click', () => {
    MediNova.restart(form, el.done);
    Object.assign(state, { date: '', slot: '', suggested: '', month: S.iso(now()).slice(0, 7) });
    el.note.textContent = defaultNote; el.note.classList.remove('on'); draw();
  });

  // Doktor profilinden gelindiyse (#doktor-adi) seçimi hazırla.
  const wanted = location.hash.slice(1);
  if ([...el.doctor.options].some((o) => o.value === wanted && wanted)) el.doctor.value = wanted;
  draw();
})();
