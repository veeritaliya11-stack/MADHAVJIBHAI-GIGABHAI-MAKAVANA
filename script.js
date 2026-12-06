(function () {
  'use strict';

  const nav = document.getElementById('mainNav');
  const toTop = document.getElementById('toTop');
  const sections = document.querySelectorAll('header[id], section[id]');
  const navLinks = document.querySelectorAll('#navMenu .nav-link');

  // Scroll effects: sticky nav style, back-to-top, active link
  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 60);
    toTop.classList.toggle('show', y > 600);

    let current = 'home';
    sections.forEach(s => { if (y >= s.offsetTop - 120) current = s.id; });
    navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Close mobile menu after clicking a link
  const menu = document.getElementById('navMenu');
  document.querySelectorAll('#navMenu a').forEach(a => a.addEventListener('click', () => {
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }));

  // Reveal on scroll
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i % 3) * 0.1 + 's';
    io.observe(el);
  });

  // Animated counters
  const counters = document.querySelectorAll('.counter');
  const cio = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, target = +el.dataset.target, dur = 1600, start = performance.now();
      (function tick(now) {
        const p = Math.min((now - start) / dur, 1);
        el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      })(start);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => cio.observe(c));

  // Portfolio filter
  const buttons = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.project');
  buttons.forEach(btn => btn.addEventListener('click', () => {
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    items.forEach(it => it.classList.toggle('hide', f !== 'all' && it.dataset.category !== f));
  }));

  // Image lightbox modal
  const modalEl = document.getElementById('imgModal');
  modalEl.addEventListener('show.bs.modal', ev => {
    const t = ev.relatedTarget;
    document.getElementById('modalImg').src = t.dataset.img;
    document.getElementById('modalImg').alt = t.dataset.title;
    document.getElementById('modalTitle').textContent = t.dataset.title;
  });
  document.querySelectorAll('.project-card').forEach(c => c.addEventListener('click', e => e.preventDefault()));

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();
})();
