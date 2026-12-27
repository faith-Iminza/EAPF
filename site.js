const navItems = [
  ['About', '#about'], ['Members', '#members'], ['Calendar', '#calendar'],
  ['Rules', '#rules'], ['Rankings', '#rankings'], ['News', '#news'],
  ['Media', '#media'], ['Contact', '#contact'],
];

document.getElementById('site-header').innerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>
  <nav class="navbar navbar-expand-xl main-nav" aria-label="Main navigation">
    <div class="container">
      <a class="brand" href="#home" aria-label="East Africa Pool Federation home">
        <span class="logo-frame"><img src="assets/east-africa-pool-federation-logo.jpeg" alt="East Africa Pool Federation logo"></span>
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#primary-navigation" aria-controls="primary-navigation" aria-expanded="false" aria-label="Open navigation menu"><span class="navbar-toggler-icon"></span></button>
      <div class="collapse navbar-collapse" id="primary-navigation">
        <ul class="navbar-nav ms-auto align-items-xl-center">
          <li class="nav-item"><a class="nav-link" href="#home" aria-current="location">Home</a></li>
          ${navItems.map(([label, href]) => `<li class="nav-item"><a class="nav-link" href="${href}">${label}</a></li>`).join('')}
        </ul>
      </div>
    </div>
  </nav>`;

document.getElementById('site-footer').innerHTML = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-about"><a class="brand" href="#home" aria-label="East Africa Pool Federation home"><span class="logo-frame footer-logo-frame"><img src="assets/east-africa-pool-federation-logo.jpeg" alt="East Africa Pool Federation logo"></span></a><p>Replace with an approved short description of the federation.</p></div>
        <nav class="footer-nav" aria-label="Footer navigation">
          <div><strong>FEDERATION</strong><a href="#about">About</a><a href="#members">Members</a></div>
          <div><strong>COMPETITION</strong><a href="#calendar">Calendar</a><a href="#rankings">Rankings</a></div>
          <div><strong>INFORMATION</strong><a href="#rules">Rules &amp; resources</a><a href="#news">News</a></div>
          <div><strong>CONNECT</strong><a href="#media">Media</a><a href="#contact">Contact</a></div>
        </nav>
      </div>
      <div class="footer-bottom"><span>© <span data-current-year></span> East Africa Pool Federation · Add approved legal details</span><a href="#top">Back to top ↑</a></div>
    </div>
  </footer>`;

document.querySelectorAll('[data-current-year]').forEach((node) => {
  node.textContent = new Date().getFullYear();
});

const navLinks = [...document.querySelectorAll('.main-nav .nav-link')];
const sections = navLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
function setActiveSection(id) {
  const activeHref = id === 'featured' ? '#home' : `#${id}`;
  navLinks.forEach((link) => {
    if (link.getAttribute('href') === activeHref) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visible) setActiveSection(visible.target.id);
  }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, .15, .35, .6] });
  sections.forEach((section) => sectionObserver.observe(section));
}

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .12, rootMargin: '0px 0px -24px 0px' });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

document.querySelectorAll('#primary-navigation .nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    const menu = document.getElementById('primary-navigation');
    if (menu.classList.contains('show') && window.bootstrap) {
      window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

function filterRows(inputSelector, rowSelector, emptySelector) {
  const input = document.querySelector(inputSelector);
  if (!input) return;
  const rows = [...document.querySelectorAll(rowSelector)];
  const empty = document.querySelector(emptySelector);
  input.addEventListener('input', () => {
    const query = input.value.trim().toLocaleLowerCase();
    let shown = 0;
    rows.forEach((row) => {
      const match = row.textContent.toLocaleLowerCase().includes(query);
      row.hidden = !match;
      if (match) shown += 1;
    });
    if (empty) empty.hidden = shown > 0;
  });
}
filterRows('[data-event-search]', '[data-event-row]', '[data-empty-search]');
filterRows('[data-ranking-search]', '[data-ranking-row]', '[data-empty-ranking]');

const galleryFilters = document.querySelectorAll('[data-gallery-filter]');
const galleryCards = document.querySelectorAll('[data-gallery-card]');
galleryFilters.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.dataset.galleryFilter;
    galleryFilters.forEach((filter) => {
      const active = filter === button;
      filter.classList.toggle('is-active', active);
      filter.setAttribute('aria-pressed', String(active));
    });
    galleryCards.forEach((card) => {
      card.hidden = selected !== 'all' && card.dataset.galleryCard !== selected;
    });
  });
});
