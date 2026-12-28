// Ana sayfa asistanı, doktor filtresi ve profiller, iletişim formu.
(() => {
  if (typeof document === 'undefined') return;
  const { $ } = MediNova;

  $('#asistan')?.addEventListener('submit', (e) => { e.preventDefault(); location.href = $('#islem').value; });

  const filter = $('#uzmanlik');
  if (filter) {
    const cards = [...document.querySelectorAll('.doctor')];
    const count = $('#doktor-sayisi');
    const apply = (announce) => {
      cards.forEach((c) => { c.hidden = Boolean(filter.value) && c.dataset.specialty !== filter.value; });
      if (announce) count.textContent = count.dataset.text.replace('{n}', cards.filter((c) => !c.hidden).length);
    };
    filter.addEventListener('change', () => apply(true));
    apply(false);

    // Profiller adres çubuğundaki #doktor-adi ile doğrudan açılabilir.
    const open = (id) => { const d = document.getElementById(id); if (d?.matches('.profile') && !d.open) d.showModal(); };
    document.querySelectorAll('[data-profile]').forEach((b) => b.addEventListener('click', () => { open(b.dataset.profile); history.replaceState(null, '', `#${b.dataset.profile}`); }));
    document.querySelectorAll('.profile').forEach((d) => {
      d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('.profile-close')) d.close(); });
      d.addEventListener('close', () => history.replaceState(null, '', location.pathname + location.search));
    });
    const fromHash = () => location.hash && open(location.hash.slice(1));
    addEventListener('hashchange', fromHash);
    fromHash();
  }

  const contact = $('#iletisim');
  if (contact) {
    const done = $('#tamam');
    MediNova.watch(contact);
    contact.addEventListener('submit', (e) => {
      e.preventDefault();
      const wrong = MediNova.validate(contact);
      if (wrong.length) wrong[0].focus(); else MediNova.finish(contact, done);
    });
    $('[data-again]', done).addEventListener('click', () => MediNova.restart(contact, done));
  }
})();
