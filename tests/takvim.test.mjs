import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { doctors, files, text } from '../src/content.js';

const context = vm.createContext({ MediNova: {}, Date, Math });
vm.runInContext(readFileSync(new URL('../src/js/2-takvim.js', import.meta.url), 'utf8'), context);
const S = context.MediNova.schedule;
const doc = { id: 'ayse-demir', days: [1, 3, 5] };
const now = new Date(2026, 11, 29, 10, 15); // Salı

test('geçmiş günler, çalışılmayan günler ve 60 günden sonrası kapalıdır', () => {
  for (const d of ['2026-12-28', '2026-12-29', '2027-01-02', '2027-05-03']) assert.ok(S.SLOTS.every((s) => !S.isFree(doc, d, s, now)), d);
});
test('bugünün geçmiş saatleri kapalıdır', () => {
  const all = { id: 'mehmet-yilmaz', days: [1, 2, 3, 4, 5] };
  for (const s of ['09:00', '09:30', '10:00']) assert.equal(S.isFree(all, '2026-12-29', s, now), false);
});
test('her doktor için öneri gerçekten boş ve en yakın zamandır', () => {
  for (const d of doctors) {
    const x = { id: d.id, days: d.workdays };
    const r = S.suggest(x, now);
    assert.ok(S.isFree(x, r.date, r.slot, now), d.id);
    for (let day = S.iso(now); day < r.date; day = S.addDays(day, 1)) assert.ok(S.SLOTS.every((s) => !S.isFree(x, day, s, now)));
  }
});
test('ikinci öneri daha geç bir gündür; ayrılan saat yeniden önerilmez', () => {
  const a = S.suggest(doc, now);
  assert.ok(S.suggest(doc, now, [], a.date).date > a.date);
  const b = S.suggest(doc, now, [`${doc.id}|${a.date}|${a.slot}`]);
  assert.notEqual(`${a.date}${a.slot}`, `${b.date}${b.slot}`);
});
test('yıl geçişi ve artık yıl gün eklemede doğrudur', () => {
  assert.equal(S.addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(S.addDays('2028-02-28', 1), '2028-02-29');
});
test('TR ve EN metin anahtarları aynıdır', () => {
  const keys = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' && !Array.isArray(v) ? keys(v, `${p}${k}.`) : `${p}${k}`)).sort();
  assert.deepEqual(keys(text.tr), keys(text.en));
  assert.deepEqual(Object.keys(files.tr), Object.keys(files.en));
});
