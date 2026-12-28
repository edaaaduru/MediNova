// Demo randevu takvimi: saf fonksiyonlar, tarayıcıdan bağımsız test edilir.
(() => {
  const SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '13:00', '13:30', '14:00', '15:00'];
  const RANGE = 60;
  const pad = (n) => String(n).padStart(2, '0');
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };

  // Aynı doktor, gün ve saat her zaman aynı sonucu verir; saatlerin yaklaşık üçte biri dolu görünür.
  const busy = (key) => {
    let h = 2166136261;
    for (const c of key) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13;
    return (h >>> 0) % 3 === 0;
  };

  const inRange = (date, now) => date >= iso(now) && date <= addDays(iso(now), RANGE);
  /** doctor: { id, days: [1..7] } – days boşsa yalnızca hafta içi */
  const worksOn = (doctor, date) => (doctor?.days || [1, 2, 3, 4, 5]).includes(parse(date).getDay());
  const isFree = (doctor, date, slot, now, booked = []) => {
    if (!inRange(date, now) || !worksOn(doctor, date)) return false;
    if (date === iso(now) && slot <= `${pad(now.getHours())}:${pad(now.getMinutes())}`) return false;
    const key = `${doctor.id}|${date}|${slot}`;
    return !busy(key) && !booked.includes(key);
  };
  /** after verilirse o günden sonraki ilk boş zamanı bulur. */
  const suggest = (doctor, now, booked = [], after = '') => {
    for (let i = 0; i <= RANGE; i += 1) {
      const date = addDays(iso(now), i);
      if (after && date <= after) continue;
      const slot = SLOTS.find((s) => isFree(doctor, date, s, now, booked));
      if (slot) return { date, slot };
    }
    return null;
  };
  MediNova.schedule = { SLOTS, RANGE, iso, parse, addDays, inRange, worksOn, isFree, suggest };
})();
