(() => {
  'use strict';

  const states = new Map();
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const mobileViewport = { width: 390, height: 844 };
  let active = null;
  let selected = null;
  let sequence = 0;
  let scheduled = false;
  let autoplay = true;

  const icons = {
    desktop: '<rect x="3" y="4" width="18" height="13" rx="1.5"/><path d="M8 21h8M12 17v4"/>',
    mobile: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    play: '<path d="m9 5 11 7-11 7Z"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="1"/>',
    restart: '<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/>',
    enlarge: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
    reduce: '<path d="M3 8h5V3m13 5h-5V3M8 21v-5H3m13 5v-5h5"/>',
    external: '<path d="M14 3h7v7m0-7L10 14M10 3H3v18h18v-7"/>',
  };

  function icon(name) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${icons[name]}</svg>`;
  }

  function makeButton(className, label, glyph, text) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.setAttribute('aria-label', label);
    button.innerHTML = `${icon(glyph)}<span>${text}</span>`;
    return button;
  }

  function setStatus(state, status, message) {
    state.status = status;
    state.root.dataset.previewState = status;
    state.statusText.textContent = message;
    state.play.setAttribute('aria-label', `${state === active ? 'Stop' : 'Play'} ${state.title} live preview`);
    state.play.setAttribute('aria-pressed', String(state === active));
    state.play.innerHTML = `${icon(state === active ? 'stop' : 'play')}<span>${state === active ? 'Stop' : 'Play'}</span>`;
    state.retry.hidden = status !== 'error';
    state.posterButton.hidden = state === active || status === 'error';
    state.posterMessage.hidden = status !== 'loading' && status !== 'error';
    state.posterMessage.textContent = status === 'loading' ? 'Loading live preview…' : status === 'error' ? 'This preview couldn’t load. Please try again.' : '';
    state.stage.setAttribute('aria-busy', String(status === 'loading'));
  }

  function sizePreview(state) {
    const viewport = state.mode === 'mobile' ? mobileViewport : state.desktop;
    const availableWidth = state.stage.getBoundingClientRect().width;
    state.stage.style.aspectRatio = `${viewport.width} / ${viewport.height}`;
    if (state.iframe && availableWidth > 0) {
      state.iframe.style.width = `${viewport.width}px`;
      state.iframe.style.height = `${viewport.height}px`;
      state.iframe.style.transform = `scale(${availableWidth / viewport.width})`;
    }
  }

  function stop(state, message) {
    state.generation += 1;
    state.abort?.abort();
    state.abort = null;
    clearTimeout(state.timeout);
    state.detachFrameEvents?.();
    state.detachFrameEvents = null;
    if (state.iframe) {
      state.iframe.remove();
      state.iframe = null;
    }
    if (active === state) active = null;
    setStatus(state, 'stopped', message || (state.manuallyStopped ? 'Preview stopped' : 'Live preview ready'));
  }

  function fail(state, generation) {
    if (state.generation !== generation || active !== state) return;
    stop(state);
    state.failed = true;
    if (selected === state) selected = null;
    setStatus(state, 'error', 'Preview unavailable');
    schedule();
  }

  function attachFrameKeys(state, iframe) {
    state.detachFrameEvents?.();
    const childDocument = iframe.contentDocument;
    const keydown = event => {
      if (event.key !== 'Escape' || !state.root.classList.contains('is-expanded')) return;
      // The first Escape belongs to a project's own modal, scenery, or fullscreen mode.
      const projectIsExpanded = [...childDocument.querySelectorAll('dialog[open], [aria-modal="true"], .is-immersive')].some(element => element.getClientRects().length > 0);
      if (event.defaultPrevented || childDocument.fullscreenElement || projectIsExpanded) return;
      setTimeout(() => {
        if (event.defaultPrevented || active !== state || state.iframe !== iframe) return;
        state.setExpanded(false);
        state.enlarge.focus({ preventScroll: true });
      }, 0);
    };
    childDocument.addEventListener('keydown', keydown);
    state.detachFrameEvents = () => childDocument.removeEventListener('keydown', keydown);
  }

  async function start(state, explicit = false) {
    if (explicit) {
      selected = state;
      state.manuallyStopped = false;
      state.failed = false;
    }
    if (active === state || !state.url || document.hidden) return;
    if (active) stop(active);
    active = state;
    const generation = ++state.generation;
    state.abort = new AbortController();
    setStatus(state, 'loading', 'Starting preview…');
    state.timeout = setTimeout(() => fail(state, generation), 25000);

    try {
      let response = await fetch(state.url, { method: 'HEAD', credentials: 'same-origin', cache: 'no-store', signal: state.abort.signal });
      if (response.status === 405 || response.status === 501) {
        response = await fetch(state.url, { credentials: 'same-origin', cache: 'no-store', signal: state.abort.signal });
      }
      if (!response.ok || new URL(response.url).origin !== location.origin || !response.headers.get('content-type')?.includes('text/html')) {
        throw new Error('The preview document is unavailable.');
      }
      if (active !== state || generation !== state.generation) return;
      const iframe = document.createElement('iframe');
      iframe.className = 'lp-frame';
      iframe.title = `${state.title} — interactive ${state.mode} preview`;
      iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox');
      iframe.setAttribute('allow', 'fullscreen');
      iframe.setAttribute('aria-hidden', 'true');
      iframe.tabIndex = -1;
      iframe.referrerPolicy = 'same-origin';
      iframe.addEventListener('load', () => {
        if (active !== state || generation !== state.generation) return;
        try {
          if (!iframe.contentDocument?.body || iframe.contentWindow.location.href === 'about:blank') return;
          attachFrameKeys(state, iframe);
        } catch {
          fail(state, generation);
          return;
        }
        clearTimeout(state.timeout);
        iframe.removeAttribute('aria-hidden');
        iframe.removeAttribute('tabindex');
        setStatus(state, 'playing', 'Live · Scroll and interact');
      });
      iframe.addEventListener('error', () => fail(state, generation));
      state.iframe = iframe;
      sizePreview(state);
      iframe.src = state.url;
      state.stage.append(iframe);
    } catch (error) {
      if (error.name !== 'AbortError') fail(state, generation);
    }
  }

  function chooseActive() {
    scheduled = false;
    if (document.hidden) {
      if (active) stop(active, 'Preview resumes when you return');
      return;
    }
    if (selected && (!selected.root.isConnected || selected.ratio <= 0)) selected = null;
    if (active && (!active.root.isConnected || active.ratio <= 0)) stop(active);
    if (selected && !selected.manuallyStopped && !selected.failed) {
      start(selected);
      return;
    }
    if (motionPreference.matches || !autoplay) return;
    const candidates = [...states.values()].filter(state => state.root.isConnected && state.ratio > 0 && !state.manuallyStopped && !state.failed && state.url);
    candidates.sort((a, b) => b.ratio - a.ratio);
    const candidate = candidates[0];
    // A little hysteresis prevents a boundary between two cards from flickering.
    if (candidate && (!active || candidate === active || candidate.ratio > active.ratio + 0.12)) start(candidate);
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(chooseActive);
  }

  const visibilityObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const state = states.get(entry.target);
      if (state) state.ratio = entry.isIntersecting ? entry.intersectionRatio : 0;
    });
    schedule();
  }, { threshold: [0, 0.01, 0.05, 0.15, 0.25, 0.4, 0.6, 0.8, 1] });

  const resizeObserver = new ResizeObserver(entries => {
    entries.forEach(entry => {
      const state = states.get(entry.target.closest('.live-preview'));
      if (state) sizePreview(state);
    });
  });

  function initialize(root) {
    const title = root.dataset.previewTitle || 'Project';
    const stageId = `live-preview-stage-${++sequence}`;
    const toolbar = document.createElement('div');
    toolbar.className = 'lp-toolbar';
    const viewportControls = document.createElement('div');
    viewportControls.className = 'lp-viewports';
    viewportControls.setAttribute('role', 'group');
    viewportControls.setAttribute('aria-label', `${title} preview viewport`);
    const desktop = makeButton('lp-button lp-viewport', `Show ${title} desktop preview`, 'desktop', 'Desktop');
    const mobile = makeButton('lp-button lp-viewport', `Show ${title} mobile preview`, 'mobile', 'Mobile');
    desktop.setAttribute('aria-pressed', 'true');
    mobile.setAttribute('aria-pressed', 'false');
    viewportControls.append(desktop, mobile);

    const actions = document.createElement('div');
    actions.className = 'lp-actions';
    const restart = makeButton('lp-button lp-icon-button lp-restart', `Restart ${title} live preview`, 'restart', 'Restart');
    const play = makeButton('lp-button lp-play', `Play ${title} live preview`, 'play', 'Play');
    const enlarge = makeButton('lp-button lp-icon-button', `Enlarge ${title} preview`, 'enlarge', 'Enlarge');
    enlarge.setAttribute('aria-pressed', 'false');
    [desktop, mobile, restart, play, enlarge].forEach(button => button.setAttribute('aria-controls', stageId));
    actions.append(restart, play, enlarge);
    toolbar.append(viewportControls, actions);

    const stage = document.createElement('div');
    stage.className = 'lp-stage';
    stage.id = stageId;
    const poster = document.createElement('div');
    poster.className = 'lp-poster';
    if (root.dataset.previewImage) {
      const image = document.createElement('img');
      image.className = 'lp-poster-image';
      image.src = root.dataset.previewImage;
      image.alt = `${title} design preview`;
      image.loading = 'lazy';
      image.decoding = 'async';
      image.addEventListener('error', () => image.remove());
      poster.append(image);
    }
    const posterControls = document.createElement('div');
    posterControls.className = 'lp-poster-controls';
    const posterButton = makeButton('lp-start', `Play ${title} live preview`, 'play', 'Play live preview');
    const posterMessage = document.createElement('span');
    posterMessage.className = 'lp-poster-message';
    const retry = makeButton('lp-start lp-retry', `Retry ${title} live preview`, 'restart', 'Try again');
    posterControls.append(posterMessage, posterButton, retry);
    poster.append(posterControls);
    stage.append(poster);

    const foot = document.createElement('div');
    foot.className = 'lp-foot';
    const status = document.createElement('span');
    status.className = 'lp-status';
    status.setAttribute('role', 'status');
    const statusDot = document.createElement('i');
    statusDot.setAttribute('aria-hidden', 'true');
    const statusText = document.createElement('span');
    status.append(statusDot, statusText);
    foot.append(status);
    let url = null;
    try {
      const destination = new URL(root.dataset.livePreview, document.baseURI);
      if (destination.origin === location.origin && ['http:', 'https:'].includes(destination.protocol)) url = destination.href;
    } catch { /* Invalid destinations retain a clear, retryable poster state. */ }
    if (url && root.dataset.previewOpen !== 'false') {
      const link = document.createElement('a');
      link.className = 'lp-open';
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', `Open ${title} separately in a new tab`);
      link.innerHTML = `Open separately ${icon('external')}`;
      foot.append(link);
    }
    root.replaceChildren(toolbar, stage, foot);
    const width = Number(root.dataset.previewWidth);
    const height = Number(root.dataset.previewHeight);
    const state = { root, title, url, desktop: { width: Number.isFinite(width) && width > 0 ? width : 1440, height: Number.isFinite(height) && height > 0 ? height : 900 }, mode: 'desktop', ratio: 0, generation: 0, iframe: null, abort: null, timeout: null, detachFrameEvents: null, manuallyStopped: false, failed: !url, stage, statusText, play, posterButton, posterMessage, retry, enlarge };
    states.set(root, state);
    const playExplicitly = () => {
      if (!state.url) { setStatus(state, 'error', 'Preview unavailable'); return; }
      start(state, true);
    };
    play.addEventListener('click', () => {
      if (active === state) {
        state.manuallyStopped = true;
        if (selected === state) selected = null;
        stop(state, 'Preview stopped');
      } else playExplicitly();
    });
    posterButton.addEventListener('click', playExplicitly);
    retry.addEventListener('click', playExplicitly);
    restart.addEventListener('click', () => { if (active === state) stop(state); playExplicitly(); });
    const switchViewport = mode => {
      state.mode = mode;
      root.dataset.previewViewport = mode;
      desktop.setAttribute('aria-pressed', String(mode === 'desktop'));
      mobile.setAttribute('aria-pressed', String(mode === 'mobile'));
      if (state.iframe) state.iframe.title = `${title} — interactive ${mode} preview`;
      sizePreview(state);
      if (!state.manuallyStopped) playExplicitly();
    };
    desktop.addEventListener('click', () => switchViewport('desktop'));
    mobile.addEventListener('click', () => switchViewport('mobile'));
    const setExpanded = expanded => {
      root.classList.toggle('is-expanded', expanded);
      enlarge.setAttribute('aria-pressed', String(expanded));
      enlarge.setAttribute('aria-label', `${expanded ? 'Reduce' : 'Enlarge'} ${title} preview`);
      enlarge.innerHTML = `${icon(expanded ? 'reduce' : 'enlarge')}<span>${expanded ? 'Reduce' : 'Enlarge'}</span>`;
      sizePreview(state);
    };
    state.setExpanded = setExpanded;
    enlarge.addEventListener('click', () => setExpanded(!root.classList.contains('is-expanded')));
    root.addEventListener('keydown', event => {
      if (event.key === 'Escape' && root.classList.contains('is-expanded')) {
        setExpanded(false);
        enlarge.focus({ preventScroll: true });
      }
    });
    setStatus(state, url ? 'stopped' : 'error', !url ? 'Preview unavailable' : motionPreference.matches ? 'Motion is off · Play to explore' : 'Live preview ready');
    sizePreview(state);
    root.dataset.previewViewport = 'desktop';
    visibilityObserver.observe(root);
    resizeObserver.observe(stage);
  }

  function refresh() {
    states.forEach((state, root) => {
      if (root.isConnected) return;
      if (active === state) stop(state);
      if (selected === state) selected = null;
      visibilityObserver.unobserve(root);
      resizeObserver.unobserve(state.stage);
      states.delete(root);
    });
    document.querySelectorAll('.live-preview[data-live-preview]').forEach(root => { if (!states.has(root)) initialize(root); });
    schedule();
  }

  document.addEventListener('visibilitychange', () => {
    // A hidden page may suspend animation frames, so unloading cannot wait for one.
    if (document.hidden) {
      if (active) stop(active, 'Preview resumes when you return');
    } else schedule();
  });
  window.addEventListener('pagehide', () => { if (active) stop(active); });
  window.addEventListener('pageshow', schedule);
  motionPreference.addEventListener('change', () => {
    if (motionPreference.matches && active) {
      selected = null;
      stop(active, 'Motion is off · Play to explore');
    }
    schedule();
  });
  function setAutoplay(enabled) {
    autoplay = Boolean(enabled);
    if (!autoplay) {
      selected = null;
      if (active) stop(active, 'Still preview · Play to interact');
    } else schedule();
  }
  window.FramefolioPreviews = { refresh, setAutoplay };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', refresh, { once: true });
  else refresh();
})();
