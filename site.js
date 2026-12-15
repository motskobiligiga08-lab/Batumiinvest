(() => {
  const cards = [...document.querySelectorAll('.property-card')];
  const count = document.getElementById('results-count');
  const empty = document.getElementById('empty-state');
  const grid = document.getElementById('property-grid');
  const filters = { deal: 'all', district: 'all', type: 'all', beds: 'all', tag: null };

  function matchesBeds(card) {
    const rooms = card.dataset.rooms.toLowerCase();
    if (filters.beds === 'all') return true;
    if (filters.beds === 'studio') return rooms.includes('სტუდიო');
    if (filters.beds === '1') return rooms.includes('1 საძინებელი');
    if (filters.beds === '2') return rooms.includes('2 საძინებელი');
    return rooms.includes('3 საძინებელი') || rooms.includes('4 საძინებელი');
  }

  function applyFilters() {
    let visible = 0;
    cards.forEach(card => {
      // deal filter currently maps to duration (all / long / short) — all listings are long-term for now
      const okDeal = filters.deal === 'all' || 
        (filters.deal === 'long' && (card.dataset.duration || '').includes('გრძელ')) ||
        (filters.deal === 'short' && (card.dataset.duration || '').includes('მოკლე'));
      const okDistrict = filters.district === 'all' || card.dataset.district === filters.district;
      const okType = filters.type === 'all' || card.dataset.type === filters.type;
      const okTag = !filters.tag || (card.dataset.tags || '').split(',').includes(filters.tag);
      const show = okDeal && okDistrict && okType && okTag && matchesBeds(card);
      card.hidden = !show;
      if (show) visible += 1;
    });
    count.textContent = visible;
    empty.hidden = visible !== 0;
    grid.hidden = visible === 0;
    const clearBtn = document.querySelector('.clear-filters');
    if (clearBtn) {
      clearBtn.classList.toggle('visible', 
        filters.tag !== null || filters.district !== 'all' || 
        filters.type !== 'all' || filters.beds !== 'all' || filters.deal !== 'all');
    }
  }

  function clearFilters() {
    Object.assign(filters, { deal: 'all', district: 'all', type: 'all', beds: 'all', tag: null });
    const district = document.querySelector('#district');
    const type = document.querySelector('#property-type');
    const beds = document.querySelector('#beds');
    if (district) district.value = 'all';
    if (type) type.value = 'all';
    if (beds) beds.value = 'all';
    document.querySelectorAll('.deal-tab').forEach((tab, i) => {
      tab.classList.toggle('active', i === 0);
      tab.setAttribute('aria-selected', String(i === 0));
    });
    document.querySelectorAll('[data-tag]').forEach(button => button.classList.remove('selected'));
    applyFilters();
  }

  document.querySelectorAll('.deal-tab').forEach(tab => tab.addEventListener('click', () => {
    filters.deal = tab.dataset.deal;
    document.querySelectorAll('.deal-tab').forEach(item => {
      const active = item === tab;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
    });
    applyFilters();
  }));

  const districtSelect = document.querySelector('#district');
  const typeSelect = document.querySelector('#property-type');
  const bedsSelect = document.querySelector('#beds');
  const sortSelect = document.querySelector('#sort');

  if (districtSelect) districtSelect.addEventListener('change', e => { filters.district = e.target.value; applyFilters(); });
  if (typeSelect) typeSelect.addEventListener('change', e => { filters.type = e.target.value; applyFilters(); });
  if (bedsSelect) bedsSelect.addEventListener('change', e => { filters.beds = e.target.value; applyFilters(); });

  document.querySelectorAll('[data-tag]').forEach(button => button.addEventListener('click', () => {
    const tag = button.dataset.tag;
    const already = filters.tag === tag;
    filters.tag = already ? null : tag;
    document.querySelectorAll('[data-tag]').forEach(b => b.classList.toggle('selected', b.dataset.tag === filters.tag));
    applyFilters();
  }));

  const clearFiltersBtn = document.querySelector('#clear-filters');
  if (clearFiltersBtn) clearFiltersBtn.addEventListener('click', clearFilters);
  const emptyClear = document.querySelector('#empty-clear');
  if (emptyClear) emptyClear.addEventListener('click', clearFilters);

  const searchBtn = document.querySelector('#search-button');
  if (searchBtn) searchBtn.addEventListener('click', applyFilters);

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      const value = sortSelect.value;
      const sorted = [...cards].sort((a, b) => {
        const pa = Number(a.dataset.price) || 0;
        const pb = Number(b.dataset.price) || 0;
        if (value === 'low') return pa - pb;
        if (value === 'high') return pb - pa;
        return Number(a.dataset.id) - Number(b.dataset.id); // new = by id
      });
      sorted.forEach(card => grid.appendChild(card));
      applyFilters();
    });
  }

  document.querySelectorAll('.favorite-btn').forEach(button => button.addEventListener('click', () => {
    const pressed = button.getAttribute('aria-pressed') === 'true';
    button.setAttribute('aria-pressed', String(!pressed));
    button.setAttribute('aria-label', pressed ? 'რჩეულებში დამატება' : 'რჩეულებიდან წაშლა');
  }));

  const themeButton = document.querySelector('.theme-toggle');
  if (themeButton) {
    if (localStorage.getItem('georgia-rents-theme') === 'dark') document.body.classList.add('dark');
    themeButton.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const dark = document.body.classList.contains('dark');
      localStorage.setItem('georgia-rents-theme', dark ? 'dark' : 'light');
      themeButton.setAttribute('aria-label', dark ? 'ღია რეჟიმის ჩართვა' : 'მუქი რეჟიმის ჩართვა');
    });
  }

  const menuButton = document.querySelector('.menu-toggle');
  if (menuButton) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open));
      document.querySelector('.mobile-nav').classList.toggle('open', open);
    });
    document.querySelectorAll('.mobile-nav a').forEach(link => link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      document.querySelector('.mobile-nav').classList.remove('open');
    }));
  }

  // Budget calculator
  const rentInput = document.querySelector('#rent-range');
  const monthsInput = document.querySelector('#months-range');
  const money = value => '$' + Number(value).toLocaleString('en-US');

  function updateBudget() {
    if (!rentInput || !monthsInput) return;
    const monthly = Number(rentInput.value);
    const months = Number(monthsInput.value);
    const total = monthly * months;
    const annual = monthly * 12;

    document.querySelector('#rent-value').textContent = money(monthly);
    document.querySelector('#months-value').textContent = months;
    document.querySelector('#monthly-result').textContent = money(monthly);
    document.querySelector('#total-result').textContent = money(total);
    document.querySelector('#annual-result').textContent = money(annual);

    [rentInput, monthsInput].forEach(input => {
      const percent = (Number(input.value) - Number(input.min)) / (Number(input.max) - Number(input.min)) * 100;
      input.style.background = `linear-gradient(to right,var(--green) 0%,var(--green) ${percent}%,#e5ebe7 ${percent}%,#e5ebe7 100%)`;
    });
  }

  if (rentInput) rentInput.addEventListener('input', updateBudget);
  if (monthsInput) monthsInput.addEventListener('input', updateBudget);
  updateBudget();

  applyFilters();
})();
