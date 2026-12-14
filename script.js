(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById('themeButton');
  function setTheme(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.setAttribute('aria-label', dark ? '切换浅色模式' : '切换深色模式');
    document.querySelector('meta[name="theme-color"]').content = dark ? '#091c30' : '#fffaf3';
  }
  setTheme(root.dataset.theme === 'dark');
  themeButton.addEventListener('click', () => {
    setTheme(root.dataset.theme !== 'dark');
    try { localStorage.setItem('mylifelab-theme', root.dataset.theme); } catch {}
  });
  document.getElementById('year').textContent = new Date().getFullYear();

  const grid = document.getElementById('journalGrid');
  if (!grid) return;
  const filters = document.querySelectorAll('[data-filter]');
  const cards = grid.querySelectorAll('.journal-card');
  function filterJournal(button) {
    const category = button.dataset.filter;
    let visible = 0;
    for (const card of cards) {
      card.hidden = category !== 'all' && category !== card.dataset.category;
      if (!card.hidden) visible++;
    }
    for (const item of filters) {
      item.classList.toggle('active', item === button);
      item.setAttribute('aria-pressed', String(item === button));
    }
    grid.dataset.show = category;
    document.getElementById('emptyMessage').hidden = visible > 0;
    document.getElementById('journalStatus').textContent = button.textContent.trim() + ' · ' + visible + ' 篇';
  }
  filters.forEach(button => button.addEventListener('click', () => filterJournal(button)));
  filterJournal(document.querySelector('[data-filter="all"]'));
})();
