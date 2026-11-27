/* Fidgetry — scroll + interaction enhancements for the home page. */
(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const palette = ['#c4f042', '#ff5c9d', '#5cc8ff', '#ffd447', '#b8a4ff', '#ff7a55'];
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
  }), { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });
  $$('[data-reveal]').forEach(el => revealer.observe(el));

  /* Big footer wordmark waves in when visible */
  const bigmark = $('.fx-bigmark');
  if (bigmark) {
    [...bigmark.children].forEach((s, i) => s.style.setProperty('--i', i));
    new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { bigmark.classList.add('wave'); o.disconnect(); } }), { threshold: 0.4 }).observe(bigmark);
  }

  /* Scroll-linked effects */
  const progress = $('.fx-progress');
  const tickers = $('.fx-tickers');
  const floats = $$('[data-parallax]');
  const collection = $('.fx-collection');
  const sticky = collection && $('.fx-collection-sticky', collection);
  const track = collection && $('.fx-track', collection);
  const hint = collection && $('.fx-scrollhint', collection);
  const wide = matchMedia('(min-width: 801px)');
  let lastY = scrollY, skew = 0, ticking = false;

  function sizeCollection() {
    if (!collection) return;
    if (!wide.matches || reduced) { collection.style.height = ''; track.style.transform = ''; return; }
    const distance = Math.max(0, track.scrollWidth - innerWidth);
    collection.style.height = `${distance + innerHeight}px`;
  }

  function frame() {
    ticking = false;
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);

    if (!reduced && !paused()) {
      const velocity = y - lastY;
      skew += (Math.max(-12, Math.min(12, velocity * 0.35)) - skew) * 0.25;
      if (tickers) tickers.style.setProperty('--skew', `${skew.toFixed(2)}deg`);
      floats.forEach(el => {
        const speed = parseFloat(el.dataset.parallax) || 0.2;
        el.style.transform = `translate3d(0, ${(-y * speed).toFixed(1)}px, 0) rotate(${(y * speed * 0.3).toFixed(1)}deg)`;
      });
    }
    lastY = y;

    if (collection && wide.matches && !reduced) {
      const rect = collection.getBoundingClientRect();
      const total = collection.offsetHeight - innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      const distance = Math.max(0, track.scrollWidth - innerWidth);
      track.style.transform = `translate3d(${(-p * distance).toFixed(1)}px, 0, 0)`;
      if (hint) hint.style.setProperty('--hp', p.toFixed(3));
    }
    if (Math.abs(skew) > 0.05) request();
  }
  function request() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', () => { sizeCollection(); request(); });
  addEventListener('load', () => { sizeCollection(); request(); });
  sizeCollection(); request();

  /* Magnetic buttons */
  if (fine && !reduced) $$('[data-magnetic]').forEach(btn => {
    btn.addEventListener('pointermove', e => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * 0.25;
      const dy = (e.clientY - r.top - r.height / 2) * 0.35;
      btn.style.transform = `translate(${dx}px, ${dy - 2}px)`;
    });
    btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
  });

  /* Tilt on hover */
  if (fine && !reduced) $$('[data-tilt]').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -8;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 10;
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px)`;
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
      if (now - last < 28 || trail.childElementCount > 40) return;
      last = now;
      const px = document.createElement('i');
      px.style.left = `${e.clientX}px`;
      px.style.top = `${e.clientY}px`;
      px.style.background = palette[n++ % palette.length];
      px.style.setProperty('--dx', `${(Math.random() - 0.5) * 30}px`);
      trail.append(px);
      setTimeout(() => px.remove(), 800);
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
