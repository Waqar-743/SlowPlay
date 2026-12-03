/* Fidgetry — scroll + interaction details for the home page. */
(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const palette = ['#c8f147', '#ff5c9d', '#5cc8ff', '#ffd447', '#b8a4ff', '#ff7a55'];
  const paused = () => document.body.classList.contains('motion-paused');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Stagger children of [data-stagger] */
  $$('[data-stagger]').forEach(group => [...group.children].forEach((child, i) => child.style.setProperty('--i', i)));

  /* Reveal on scroll */
  const revealer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-in');
    revealer.unobserve(entry.target);
  }), { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  $$('[data-reveal]').forEach(el => revealer.observe(el));

  /* Footer wordmark waves in when visible */
  const bigmark = $('.fx-bigmark');
  if (bigmark) {
    [...bigmark.children].forEach((s, i) => s.style.setProperty('--i', i));
    new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { bigmark.classList.add('wave'); o.disconnect(); } }), { threshold: 0.4 }).observe(bigmark);
  }

  /* Scroll progress + ticker skew */
  const progress = $('.fx-progress');
  const tickers = $('.fx-tickers');
  let lastY = scrollY, skew = 0, ticking = false;
  function frame() {
    ticking = false;
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
    if (!reduced && !paused() && tickers) {
      skew += (Math.max(-10, Math.min(10, (y - lastY) * 0.3)) - skew) * 0.25;
      tickers.style.setProperty('--skew', `${skew.toFixed(2)}deg`);
    }
    lastY = y;
    if (Math.abs(skew) > 0.05) request();
  }
  function request() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  request();

  /* Collection filter */
  const filters = $$('[data-collection-filter]');
  const cards = $$('.fx-card[data-kind]');
  filters.forEach(button => button.addEventListener('click', () => {
    const kind = button.dataset.collectionFilter;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    cards.forEach(card => card.classList.toggle('is-hidden', kind !== 'all' && card.dataset.kind !== kind));
  }));

  /* Dot: stat bars + say hi */
  $$('.dot-stats b').forEach(bar => [...bar.children].forEach((cell, i) => cell.style.setProperty('--n', i)));
  const wave = $('[data-dot-wave]');
  const bubble = $('[data-dot-bubble]');
  const habitat = wave && wave.closest('.gif-habitat');
  const lines = ['Hello, human.', 'Oh! A visitor.', 'Boop.', 'Wanna see a jump?', 'I am mostly corners.', 'Try the playground!', 'Hi again :)'];
  let line = 0;
  wave?.addEventListener('click', () => {
    line = (line + 1) % lines.length;
    bubble.textContent = lines[line];
    bubble.classList.remove('is-new');
    habitat.classList.remove('is-waving');
    void bubble.offsetWidth;
    bubble.classList.add('is-new');
    if (!reduced) habitat.classList.add('is-waving');
  });

  /* Magnetic buttons */
  if (fine && !reduced) $$('[data-magnetic]').forEach(btn => {
    btn.addEventListener('pointermove', e => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px, ${(e.clientY - r.top - r.height / 2) * 0.3 - 2}px)`;
    });
    btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
  });

  /* Tilt on hover */
  if (fine && !reduced) $$('[data-tilt]').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -6;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });

  /* Pixel cursor trail */
  const trail = $('.fx-trail');
  if (trail && fine && !reduced) {
    let last = 0, n = 0;
    addEventListener('pointermove', e => {
      if (paused() || e.pointerType !== 'mouse') return;
      const now = performance.now();
      if (now - last < 40 || trail.childElementCount > 24) return;
      last = now;
      const px = document.createElement('i');
      px.style.left = `${e.clientX}px`;
      px.style.top = `${e.clientY}px`;
      px.style.background = palette[n++ % palette.length];
      px.style.setProperty('--dx', `${(Math.random() - 0.5) * 26}px`);
      trail.append(px);
      setTimeout(() => px.remove(), 700);
    }, { passive: true });
  }

  /* Confetti from the CTA button */
  const cta = $('.pixel-home-cta');
  const ctaButton = cta && $('.pixel-button', cta);
  if (ctaButton && !reduced) {
    let cooldown = 0;
    ctaButton.addEventListener('pointerenter', () => {
      const now = performance.now();
      if (now - cooldown < 900) return;
      cooldown = now;
      const cr = cta.getBoundingClientRect(), br = ctaButton.getBoundingClientRect();
      for (let i = 0; i < 18; i++) {
        const c = document.createElement('i');
        c.className = 'fx-confetti';
        c.style.left = `${br.left - cr.left + br.width / 2}px`;
        c.style.top = `${br.top - cr.top + br.height / 2}px`;
        c.style.background = palette[i % palette.length];
        const a = (i / 18) * Math.PI * 2;
        c.style.setProperty('--tx', `${Math.cos(a) * (60 + Math.random() * 70)}px`);
        c.style.setProperty('--ty', `${Math.sin(a) * (50 + Math.random() * 50) - 30}px`);
        c.style.setProperty('--tr', `${(Math.random() - 0.5) * 540}deg`);
        cta.append(c);
        setTimeout(() => c.remove(), 1100);
      }
    });
  }
})();
