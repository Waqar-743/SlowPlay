(function () {
  'use strict';

  const STORAGE_KEY = "runway-styling-bag-v3";
  const ALLOWED_HOST = "nike-makknzjs.myshopify.com";
  const INLINE_CATALOG = {"source":"https://nike-makknzjs.myshopify.com/pages/runway","looks":[{"name":"The City Edit","description":"A charcoal knit and easy denim.","image":"https://reel-ref-try-the-look.vercel.app/assets/model-1-640.webp","products":["tatum-5-orbit-copy","tshirt","sweatshirt"]},{"name":"Gallery Opening","description":"A clean white tee and relaxed denim.","image":"https://reel-ref-try-the-look.vercel.app/assets/model-5-640.webp","products":["tatum-5-orbit","hoodie-black","tshirt"]},{"name":"Gallery Opening","description":"Olive knitwear. A grounded palette.","image":"https://reel-ref-try-the-look.vercel.app/assets/model-4-640.webp","products":["sweatshirt-plus","tatum-5-orbit","tshirt"]},{"name":"Studio Day","description":"Black, white and laid-back denim.","image":"https://reel-ref-try-the-look.vercel.app/assets/model-6-640.webp","products":["hoodie-black","tatum-5-orbit-copy","tshirt"]},{"name":"Studio Day","description":"Burgundy layers. A tailored perspective.","image":"https://reel-ref-try-the-look.vercel.app/assets/model-3-640.webp","products":["sweatshirt","tatum-5-orbit","tshirt"]},{"name":"Studio Day","description":"A grey crew and your favourite denim.","image":"https://reel-ref-try-the-look.vercel.app/assets/model-2-640.webp","products":["hoodie","air-jordan-12-retro-copy","tshirt"]}],"items":[{"id":"tatum-5-orbit-copy","name":"Air Jordan 12 Retro","type":"From the original lookbook","price":149,"image":"https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit-copy.webp","sizes":["40","41","42","43","44","45","46"],"variants":[{"id":57015167025457,"a":true,"o":["40"]},{"id":57015167058225,"a":true,"o":["41"]},{"id":57015167090993,"a":true,"o":["42"]},{"id":57015167123761,"a":true,"o":["43"]},{"id":57015167156529,"a":true,"o":["44"]},{"id":57015167189297,"a":true,"o":["45"]},{"id":57015167222065,"a":true,"o":["46"]}],"url":"https://nike-makknzjs.myshopify.com/products/tatum-5-orbit-copy"},{"id":"tshirt","name":"Tshirt","type":"From the original lookbook","price":199,"image":"https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp","sizes":["S","L","M","XL"],"variants":[{"id":56835911582001,"a":true,"o":["S"]},{"id":56835911614769,"a":true,"o":["L"]},{"id":56835911647537,"a":true,"o":["M"]},{"id":56835911680305,"a":true,"o":["XL"]}],"url":"https://nike-makknzjs.myshopify.com/products/tshirt"},{"id":"sweatshirt","name":"Sweatshirt","type":"From the original lookbook","price":199,"image":"https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt.webp","sizes":["S","L","M","XL"],"variants":[{"id":56835806396721,"a":true,"o":["S"]},{"id":56835806429489,"a":true,"o":["L"]},{"id":56835806462257,"a":true,"o":["M"]},{"id":56835806495025,"a":true,"o":["XL"]}],"url":"https://nike-makknzjs.myshopify.com/products/sweatshirt"},{"id":"tatum-5-orbit","name":"Tatum 5 Orbit","type":"From the original lookbook","price":149,"image":"https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit.webp","sizes":["40","41","42","43","44","45","46"],"variants":[{"id":57015166730545,"a":true,"o":["40"]},{"id":57015166763313,"a":true,"o":["41"]},{"id":57015166796081,"a":true,"o":["42"]},{"id":57015166828849,"a":true,"o":["43"]},{"id":57015166861617,"a":true,"o":["44"]},{"id":57015166894385,"a":true,"o":["45"]},{"id":57015166927153,"a":true,"o":["46"]}],"url":"https://nike-makknzjs.myshopify.com/products/tatum-5-orbit"},{"id":"hoodie-black","name":"Hoodie Black","type":"From the original lookbook","price":199,"image":"https://reel-ref-try-the-look.vercel.app/assets/source-hoodie-black.webp","sizes":["S","L","M","XL"],"variants":[{"id":56836251681073,"a":true,"o":["S"]},{"id":56836251713841,"a":true,"o":["L"]},{"id":56836251746609,"a":true,"o":["M"]},{"id":56836251779377,"a":true,"o":["XL"]}],"url":"https://nike-makknzjs.myshopify.com/products/hoodie-black"},{"id":"sweatshirt-plus","name":"Sweatshirt Plus","type":"From the original lookbook","price":199,"image":"https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt-plus.webp","sizes":["S","L","M","XL"],"variants":[{"id":56836143743281,"a":true,"o":["S"]},{"id":56836143776049,"a":true,"o":["L"]},{"id":56836143808817,"a":true,"o":["M"]},{"id":56836143841585,"a":true,"o":["XL"]}],"url":"https://nike-makknzjs.myshopify.com/products/sweatshirt-plus"},{"id":"hoodie","name":"Hoodie","type":"From the original lookbook","price":199,"image":"https://reel-ref-try-the-look.vercel.app/assets/source-hoodie.webp","sizes":["S","L","M","XL"],"variants":[{"id":56836002185521,"a":true,"o":["S"]},{"id":56836002218289,"a":true,"o":["L"]},{"id":56836002251057,"a":true,"o":["M"]},{"id":56836002283825,"a":true,"o":["XL"]}],"url":"https://nike-makknzjs.myshopify.com/products/hoodie"},{"id":"air-jordan-12-retro-copy","name":"Luka 5","type":"From the original lookbook","price":149,"image":"https://reel-ref-try-the-look.vercel.app/assets/source-air-jordan-12-retro-copy.webp","sizes":["40","41","42","43","44","45","46"],"variants":[{"id":57015176364337,"a":true,"o":["40"]},{"id":57015176397105,"a":true,"o":["41"]},{"id":57015176429873,"a":true,"o":["42"]},{"id":57015176462641,"a":true,"o":["43"]},{"id":57015176495409,"a":true,"o":["44"]},{"id":57015176528177,"a":true,"o":["45"]},{"id":57015176560945,"a":true,"o":["46"]}],"url":"https://nike-makknzjs.myshopify.com/products/air-jordan-12-retro-copy"}]};

  const moneyFmt = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  });

  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  function mod(n, m) {
    return ((n % m) + m) % m;
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function decodeModelImg(img) {
    if (!img) return;
    const mark = () => img.classList.add('is-decoded');
    if (typeof img.decode === 'function') {
      img.decode().then(mark).catch(() => {
        if (img.naturalWidth) mark();
        else img.addEventListener('load', mark, { once: true });
      });
    } else if (img.complete && img.naturalWidth) {
      mark();
    } else {
      img.addEventListener('load', mark, { once: true });
    }
  }

  /* ======================== STYLING BAG ======================== */
  function createStylingBag() {
    let catalog = null;
    let variantIndex = new Map();
    let entries = [];
    let toastTimer = null;

    const dialog = document.getElementById('bag-dialog');
    const itemsEl = document.getElementById('bag-items');
    const totalEl = document.getElementById('bag-total');
    const exportBtn = document.getElementById('export-bag');
    const openBtn = document.getElementById('open-bag');
    const closeBtn = document.getElementById('close-bag');
    const statusEl = document.getElementById('bag-status');

    function validateCatalog(raw) {
      if (!raw || typeof raw !== 'object' || !Array.isArray(raw.items) || raw.items.length === 0) {
        throw new Error('The product list is unavailable.');
      }
      const map = new Map();
      for (const item of raw.items) {
        if (
          !item ||
          typeof item !== 'object' ||
          typeof item.id !== 'string' ||
          typeof item.name !== 'string' ||
          typeof item.price !== 'number' ||
          !Number.isFinite(item.price) ||
          item.price < 0 ||
          !Array.isArray(item.variants)
        ) {
          throw new Error('The product list is unavailable.');
        }
        for (const v of item.variants) {
          if (
            !v ||
            typeof v !== 'object' ||
            typeof v.id !== 'number' ||
            !Number.isSafeInteger(v.id) ||
            typeof v.a !== 'boolean' ||
            !Array.isArray(v.o) ||
            !v.o.every((x) => typeof x === 'string')
          ) {
            throw new Error('The product list is unavailable.');
          }
          map.set(v.id, { item, variant: v });
        }
      }
      return { raw, map };
    }

    function ensureCatalog() {
      if (catalog) return catalog;
      if (!INLINE_CATALOG) {
        throw new Error('The product list could not load.');
      }
      const validated = validateCatalog(INLINE_CATALOG);
      catalog = validated.raw;
      variantIndex = validated.map;
      return catalog;
    }

    function loadStorage() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        const clean = [];
        for (const e of parsed) {
          if (
            e &&
            typeof e === 'object' &&
            typeof e.id === 'number' &&
            Number.isSafeInteger(e.id) &&
            typeof e.quantity === 'number' &&
            Number.isSafeInteger(e.quantity) &&
            e.quantity >= 1 &&
            e.quantity <= 20
          ) {
            clean.push({ id: e.id, quantity: e.quantity });
            if (clean.length >= 50) break;
          }
        }
        return clean;
      } catch {
        return [];
      }
    }

    function saveStorage() {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
      } catch {
        // Ignore storage quota or private mode failures
      }
    }

    function updateCounters() {
      const count = entries.reduce((sum, e) => sum + e.quantity, 0);
      document.querySelectorAll('[data-cart-count]').forEach((el) => {
        el.textContent = String(count);
      });
    }

    function showToast(msg) {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.classList.add('is-on');
      if (toastTimer) window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        statusEl.classList.remove('is-on');
        toastTimer = null;
      }, 2500);
    }

    function renderDialog() {
      if (!itemsEl || !totalEl || !exportBtn) return;
      ensureCatalog();
      itemsEl.textContent = '';

      const validRows = [];
      for (let i = 0; i < entries.length; i++) {
        const entry = entries[i];
        const found = variantIndex.get(entry.id);
        if (!found) continue;
        const parsedUrl = new URL(found.item.url);
        if (parsedUrl.hostname !== ALLOWED_HOST) {
          throw new Error('Invalid product URL.');
        }
        validRows.push({ entry, item: found.item, variant: found.variant });
      }

      if (validRows.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'bag-note';
        empty.textContent =
          'Your styling bag is empty. Choose a size beside a piece to save it.';
        itemsEl.appendChild(empty);
        totalEl.textContent = '';
        exportBtn.disabled = true;
        return;
      }

      let subtotal = 0;
      for (const rowData of validRows) {
        const { entry, item, variant } = rowData;
        subtotal += item.price * entry.quantity;

        const row = document.createElement('div');
        row.className = 'bag-row';

        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.name;
        img.width = 60;
        img.height = 80;
        img.decoding = 'async';

        const details = document.createElement('div');
        const h3 = document.createElement('h3');
        h3.textContent = item.name;

        const meta = document.createElement('p');
        const sizeLabel = variant.o.join(' / ');
        meta.textContent =
          'Size ' +
          sizeLabel +
          ' · Quantity ' +
          entry.quantity +
          ' · ' +
          moneyFmt.format(item.price);

        const link = document.createElement('a');
        link.href = item.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'View original piece ↗';

        details.appendChild(h3);
        details.appendChild(meta);
        details.appendChild(link);

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'bag-remove';
        removeBtn.setAttribute('aria-label', 'Remove ' + item.name);
        removeBtn.textContent = '×';
        removeBtn.addEventListener('click', () => {
          entries = entries.filter((e) => e.id !== entry.id);
          saveStorage();
          updateCounters();
          renderDialog();
        });

        row.appendChild(img);
        row.appendChild(details);
        row.appendChild(removeBtn);
        itemsEl.appendChild(row);
      }

      totalEl.textContent = 'Reference subtotal ' + moneyFmt.format(subtotal);
      exportBtn.disabled = false;
    }

    function exportShortlist() {
      ensureCatalog();
      if (entries.length === 0) return;
      const parts = [
        'RUNWAY — STYLING SHORTLIST',
        'Reference prices; no order or payment has been placed.',
        '',
      ];
      for (const entry of entries) {
        const found = variantIndex.get(entry.id);
        if (!found) continue;
        const sizeLabel = found.variant.o.join(' / ');
        parts.push(
          found.item.name +
            ' · Size ' +
            sizeLabel +
            ' · Quantity ' +
            entry.quantity +
            '\n' +
            found.item.url
        );
      }
      const text = parts.join('\n\n');
      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'runway-outfit-shortlist.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    async function add(items) {
      ensureCatalog();
      if (!Array.isArray(items) || items.length === 0) {
        throw new Error('Please choose an available size.');
      }
      for (const req of items) {
        const found = variantIndex.get(Number(req.id));
        if (!found || !found.variant.a) {
          throw new Error('Please choose an available size.');
        }
      }
      for (const req of items) {
        const id = Number(req.id);
        const qty = Math.max(1, Math.min(20, Number(req.quantity) || 1));
        const existing = entries.find((e) => e.id === id);
        if (existing) {
          existing.quantity = Math.min(20, existing.quantity + qty);
        } else if (entries.length < 50) {
          entries.push({ id, quantity: qty });
        }
      }
      saveStorage();
      updateCounters();
      if (dialog && dialog.open) {
        renderDialog();
      }
      showToast(
        items.length === 1
          ? 'Piece saved to your styling bag'
          : 'Look saved to your styling bag'
      );
      return true;
    }

    entries = loadStorage();
    try {
      ensureCatalog();
    } catch {
      // Handled lazily on user action
    }
    updateCounters();

    if (openBtn && dialog) {
      openBtn.addEventListener('click', () => {
        try {
          renderDialog();
          if (!dialog.open) dialog.showModal();
        } catch (err) {
          showToast(err && err.message ? err.message : 'Unable to open bag.');
        }
      });
    }

    if (closeBtn && dialog) {
      closeBtn.addEventListener('click', () => dialog.close());
    }

    if (dialog) {
      dialog.addEventListener('click', (e) => {
        if (e.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom;
        if (!inside) dialog.close();
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener('click', exportShortlist);
    }

    return { add, renderDialog, updateCounters };
  }

  const stylingBag = createStylingBag();

  /* ======================== RUNWAY CUSTOM ELEMENT ======================== */
  const SHEET_COPY_VARS = [
    '--rw-panel',
    '--rw-text',
    '--rw-muted',
    '--rw-line',
    '--rw-accent',
    '--rw-on-accent',
    '--rw-btn-bg',
    '--rw-btn-fg',
    '--rw-btn-radius',
    '--rw-pill-radius',
    '--rw-bar-r',
    '--rw-thumb-radius',
    '--rw-pt-size',
    '--rw-price',
    '--rw-opt',
    '--rw-ease',
    '--rw-ease-sheet',
    '--rw-ease-spring',
  ];

  class RunwaySection extends HTMLElement {
    connectedCallback() {
      if (this._init) return;
      this._init = true;

      this.stage = this.querySelector('[data-rw-stage]');
      this.actorsEl = this.querySelector('[data-rw-actors]');
      this.heroesEl = this.querySelector('[data-rw-heroes]');
      this.liveEl = this.querySelector('[data-rw-live]');
      this.piecesEl = this.querySelector('[data-rw-pieces]');
      this.cursorEl = this.querySelector('[data-rw-cursor]');
      this.lbEl = this.querySelector('[data-rw-lb]');
      this.lbStageEl = this.querySelector('[data-rw-lb-stage]');
      this.lbKickerEl = this.querySelector('[data-rw-lb-kicker]');
      this.lbNameEl = this.querySelector('[data-rw-lb-name]');
      this.panelEl = this.querySelector('.rw__panel');
      this.autoBtn = this.querySelector('[data-rw-auto]');
      this.ticks = Array.from(this.querySelectorAll('[data-rw-tick]'));
      this.heroes = Array.from(this.querySelectorAll('[data-rw-hero]'));
      this.panels = Array.from(this.querySelectorAll('[data-rw-panel]'));

      this.n = this.heroes.length; // 6
      this.N = this.n * Math.ceil(8 / this.n); // 12

      // Feel parameters: balanced
      const feel = this.dataset.feel || 'balanced';
      if (feel === 'snappy') {
        this.K = 140;
        this.lag = 0.025;
      } else if (feel === 'fluid') {
        this.K = 65;
        this.lag = 0.06;
      } else {
        this.K = 95;
        this.lag = 0.04;
      }
      this.C = 2 * Math.sqrt(this.K);

      this.depthBlur = this.dataset.blur !== 'false';
      this.desktopStyle = this.dataset.style || 'ring';
      this.mobileStyle = this.dataset.mstyle || 'classic';
      this.fit = this.dataset.fit === 'true';
      this.mheightMode = this.dataset.mheightMode || 'custom';
      this.mheightVh = Number(this.dataset.mheightVh || 109);
      this.autoplayWanted = this.dataset.autoplay === 'true';
      this.speed = Math.max(1000, Number(this.dataset.speed || 5000));
      this.msgChoose = this.dataset.msgChoose || 'Pick a size for: [items]';
      this.msgError = this.dataset.msgError || 'Couldn’t add to bag. Please try again.';
      this.msgSoldout = this.dataset.msgSoldout || 'Sold out';

      this.rmq = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.reduced = this.rmq.matches;

      this.index = 0;
      this.target = 0;
      this.startOffset = this.reduced ? 0 : 1.15;
      this.cur = -this.startOffset;
      this.vel = 0;
      this.still = false;
      this.visible = true;
      this.dragging = false;
      this.playing = false;
      this.panelHover = false;
      this.zoomed = false;
      this.engaged = false;
      this.mobile = window.innerWidth <= 749;
      this.mode = this.mobile ? this.mobileStyle : this.desktopStyle;
      this.W = 0;
      this.H = 0;
      this.fs = 1.08;
      this.unit = 300;
      this.latchedVh = window.innerHeight;
      this.lastWindowW = window.innerWidth;
      this.suppressClickUntil = 0;
      this.wheelAcc = 0;
      this.wheelLockUntil = 0;

      this._rafId = 0;
      this._lastTs = 0;
      this._autoTimer = 0;
      this._resizeTimer = 0;
      this._lbCloseTimer = 0;
      this._cursorRaf = 0;
      this._sheetHost = null;
      this._openSheetCard = null;
      this._openSheetPicker = null;
      this._lbModelEl = null;

      // Clone queue bodies 0..5 -> 6..11
      const originals = Array.from(this.actorsEl.querySelectorAll('[data-rw-model]'));
      for (let i = 0; i < originals.length; i++) {
        const clone = originals[i].cloneNode(true);
        clone.setAttribute('data-rw-clone', '');
        const cImg = clone.querySelector('img');
        if (cImg) cImg.loading = 'lazy';
        this.actorsEl.appendChild(clone);
      }

      const allModels = Array.from(this.actorsEl.querySelectorAll('[data-rw-model]'));
      this.bodies = allModels.map((el, a) => {
        const goal = mod(a - this.target, this.N);
        const startPos = goal + this.startOffset;
        return {
          el,
          a,
          lookIndex: a % this.n,
          hit: el.querySelector('[data-rw-go]'),
          w: 300,
          x: startPos,
          g: startPos,
          vel: 0,
          goal,
          from: startPos,
          trip: false,
          lastBlur: -1,
        };
      });

      // Decode all model images
      this.querySelectorAll('[data-model-image]').forEach(decodeModelImg);

      // Initialize pickers & variant state
      this._initPickers();

      // Feet detection via 48px offscreen canvas
      this._detectFeet();

      // Custom cursor (desktop fine pointer only)
      this._initCursor();

      // Intro reveal
      this.classList.add('rw--js');
      if (this.reduced) {
        this.classList.add('is-revealed');
      } else {
        this._revealIO = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              this._revealIO.disconnect();
              window.requestAnimationFrame(() => {
                window.requestAnimationFrame(() => {
                  this.classList.add('is-revealed');
                  this.kick();
                });
              });
            }
          },
          { threshold: 0, rootMargin: '0px 0px -22% 0px' }
        );
        this._revealIO.observe(this);
      }

      // Visibility observer for rAF loop
      this._visIO = new IntersectionObserver(
        (entries) => {
          this.visible = entries.some((e) => e.isIntersecting);
          if (this.visible) this.kick();
        },
        { threshold: 0 }
      );
      this._visIO.observe(this);

      // Bind listeners
      this._bindEvents();

      // First measure & silent index 0 setup
      this.measure();
      this.setIndex(0, true);
      this.kick();

      // Start autoplay if configured
      const isShopifyEditor = Boolean(window.Shopify && window.Shopify.designMode);
      if (isShopifyEditor) {
        this.classList.add('rw--design');
      }
      if (this.autoplayWanted && !this.reduced && !isShopifyEditor) {
        this.play(true);
      }
    }

    disconnectedCallback() {
      if (this._rafId) window.cancelAnimationFrame(this._rafId);
      if (this._cursorRaf) window.cancelAnimationFrame(this._cursorRaf);
      if (this._autoTimer) window.clearTimeout(this._autoTimer);
      if (this._resizeTimer) window.clearTimeout(this._resizeTimer);
      if (this._lbCloseTimer) window.clearTimeout(this._lbCloseTimer);
      if (this._revealIO) this._revealIO.disconnect();
      if (this._visIO) this._visIO.disconnect();
      if (this._ro) this._ro.disconnect();
      if (this._onResize) window.removeEventListener('resize', this._onResize);
      if (this._onVisChange) document.removeEventListener('visibilitychange', this._onVisChange);
      if (this._onRmqChange && this.rmq) {
        if (this.rmq.removeEventListener) this.rmq.removeEventListener('change', this._onRmqChange);
      }
      this._dockAllSheets();
      if (this._sheetHost && this._sheetHost.parentNode) {
        this._sheetHost.parentNode.removeChild(this._sheetHost);
      }
    }

    /* ---------------- Feet detection ---------------- */
    _detectFeet() {
      this.heroes.forEach((hero, lookIdx) => {
        const probe = hero.getAttribute('data-probe');
        if (!probe) return;
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          try {
            if (!img.naturalWidth || !img.naturalHeight) return;
            const cw = 48;
            const ch = Math.max(1, Math.round((cw * img.naturalHeight) / img.naturalWidth));
            const canvas = document.createElement('canvas');
            canvas.width = cw;
            canvas.height = ch;
            const ctx = canvas.getContext('2d', { willReadFrequently: true });
            if (!ctx) return;
            ctx.drawImage(img, 0, 0, cw, ch);
            const data = ctx.getImageData(0, 0, cw, ch).data;
            let lastRow = ch - 1;
            let found = false;
            for (let y = ch - 1; y >= 0; y--) {
              for (let x = 0; x < cw; x++) {
                if (data[(y * cw + x) * 4 + 3] > 40) {
                  lastRow = y;
                  found = true;
                  break;
                }
              }
              if (found) break;
            }
            const foot = found ? clamp((ch - 1 - lastRow) / ch, 0, 0.4) : 0;
            const val = foot.toFixed(4);
            hero.style.setProperty('--rw-foot', val);
            for (const body of this.bodies) {
              if (body.lookIndex === lookIdx) {
                body.el.style.setProperty('--rw-foot', val);
              }
            }
          } catch {
            // Silently keep --rw-foot = 0 if canvas is tainted
          }
        };
        img.src = probe;
      });
    }

    /* ---------------- Measure & layout ---------------- */
    measure() {
      const winW = window.innerWidth;
      const winH = window.innerHeight;
      if (winW !== this.lastWindowW || Math.abs(winH - this.latchedVh) >= 160) {
        this.latchedVh = winH;
        this.lastWindowW = winW;
      }

      const wasMobile = this.mobile;
      this.mobile = winW <= 749;
      const nextMode = this.mobile ? this.mobileStyle : this.desktopStyle;

      if (wasMobile && !this.mobile) {
        this._dockAllSheets();
      }

      if (nextMode !== this.mode) {
        this.mode = nextMode;
        if (this.mode === 'classic') {
          for (const s of this.bodies) {
            const g = mod(s.a - this.target, this.N);
            s.x = g;
            s.g = g;
            s.goal = g;
            s.vel = 0;
            s.trip = false;
          }
        }
      }

      // Compute frame height
      let frameH = winH;
      if (!this.mobile && this.fit) {
        let headerH = 0;
        const headerEls = document.querySelectorAll(
          '.shopify-section-group-header-group, #shopify-section-header, #shopify-section-announcement-bar'
        );
        headerEls.forEach((el) => {
          if (el.contains(this)) return;
          const style = window.getComputedStyle(el);
          if (style.display === 'none' || style.visibility === 'hidden') return;
          headerH += el.getBoundingClientRect().height;
        });
        frameH = Math.max(380, Math.round(winH - headerH));
      } else if (this.mobile && this.mheightMode === 'custom') {
        frameH = Math.round((this.latchedVh * clamp(this.mheightVh, 50, 120)) / 100);
      }
      this.style.setProperty('--rw-frame-h', frameH + 'px');

      const rect = this.stage.getBoundingClientRect();
      this.W = rect.width || winW;
      this.H = rect.height || Math.max(320, frameH - 180);

      this.fs = this.mode === 'ring' ? 1.08 : 1;
      this.stage.style.setProperty('--rw-fs', String(this.fs));

      let modelH;
      if (this.mode === 'ring') {
        modelH = Math.max(200, Math.round((this.H - 34 - 18) / 1.08));
      } else {
        modelH = Math.max(200, Math.round(this.H - (this.mobile ? 24 : 36) - 18));
      }
      this.stage.style.setProperty('--rw-model-h', modelH + 'px');

      let hx;
      let hy;
      if (this.mode === 'ring') {
        hx = 0.5 * this.W;
        hy = 34;
        this.unit = Math.max(this.mobile ? 90 : 120, 0.3 * this.W);
      } else {
        hx = (this.mobile ? 0.3 : 0.4) * this.W;
        hy = this.mobile ? 22 : 36;
        this.unit = Math.max(90, this.W * (this.mobile ? 0.32 : 0.125) * 1.6);
      }
      this.stage.style.setProperty('--rw-hx', hx.toFixed(2) + 'px');
      this.stage.style.setProperty('--rw-hy', hy + 'px');
      this.style.setProperty('--rw-ax', ((hx / Math.max(1, this.W)) * 100).toFixed(2) + '%');

      for (const s of this.bodies) {
        s.w = s.el.offsetWidth || modelH * 0.5625;
      }

      if (this.zoomed && this._lbModelEl) {
        this._sizePopupModel();
      }

      this.renderAll();
      this.kick();
    }

    /* ---------------- Render loop ---------------- */
    setStill(val) {
      if (this.still === val) return;
      this.still = val;
      this.classList.toggle('rw--still', val);
      if (val) {
        this.renderAll();
      }
    }

    put(s, x, bottom, scale, opacity, blur, z) {
      const halfW = (s.w * scale) / 2;
      let op = opacity;
      if (x + halfW < -4 || x - halfW > this.W + 4) {
        op = 0;
      }
      const hidden = op < 0.01;
      if (hidden) {
        if (!s.isHidden) {
          s.isHidden = true;
          s.el.style.opacity = '0';
          s.el.style.visibility = 'hidden';
          s.el.style.pointerEvents = 'none';
          if (s.lastBlur !== 0) {
            s.lastBlur = 0;
            s.el.style.filter = '';
          }
        }
        return;
      }
      s.isHidden = false;
      s.el.style.transform =
        'translate3d(' +
        x.toFixed(2) +
        'px,' +
        (-bottom).toFixed(2) +
        'px,0) translateX(-50%) scale(' +
        scale.toFixed(4) +
        ')';
      s.el.style.opacity = op.toFixed(3);
      s.el.style.zIndex = String(z);
      s.el.style.visibility = 'visible';
      s.el.style.pointerEvents = op < 0.5 ? 'none' : '';
      const b = blur <= 0.05 ? 0 : Math.round(blur * 10) / 10;
      if (b !== s.lastBlur) {
        s.lastBlur = b;
        s.el.style.filter = b > 0 ? 'blur(' + b + 'px)' : '';
      }
    }

    renderAll() {
      if (!this.W || !this.H) return;
      if (this.mode === 'ring') {
        const cx = 0.5 * this.W;
        const R = (this.mobile ? 0.72 : 0.62) * this.W;
        const P = (this.mobile ? 1.9 : 1.65) * this.W;
        const floor = this.H - 34;
        const horizon = 0.36 * this.H;
        const step = (Math.PI * 2) / this.N;

        for (const s of this.bodies) {
          let phi = mod((s.a - this.cur) * step, Math.PI * 2);
          if (phi > Math.PI) phi -= Math.PI * 2;
          const zDepth = R * (1 - Math.cos(phi));
          const persp = P / (P + zDepth);
          const sl = Math.abs(phi) / step;
          const scale = persp * (1 + (this.fs - 1) * clamp(1 - sl, 0, 1));
          const x = cx + R * Math.sin(phi) * persp;
          const feet = horizon + (floor - horizon) * persp;
          const bottom = this.H - feet;
          const blur = this.depthBlur
            ? sl <= 1
              ? 1.8 * sl
              : Math.min(1.8 + (sl - 1) * 2, 6.5)
            : 0;
          let op = clamp((Math.cos(phi) + 0.55) / 0.3, 0, 1);
          if (this.still && sl < 0.02) op = 0;
          const z = Math.round(scale * 1000);
          this.put(s, x, bottom, scale, op, blur, z);
        }
      } else {
        const ax = this.mobile ? 0.3 : 0.4;
        const ay = this.mobile ? 22 : 36;
        const sx = this.mobile ? 0.32 : 0.125;
        const sy = this.mobile ? 22 : 58;
        const sr = 0.76;
        const ex = this.mobile ? 0.55 : 0.38;
        const d = this.mobile ? 4 : 5;

        for (const s of this.bodies) {
          let k = s.x;
          let e = -1;
          if (s.trip) {
            const denom = Math.abs(s.goal - s.from);
            const u = denom > 0.0001 ? clamp(Math.abs(s.x - s.from) / denom, 0, 1) : 1;
            if (s.goal > s.from) {
              if (u < 0.5) {
                e = 2 * u * 1.4;
              } else {
                k = s.goal + 2 * (1 - u);
              }
            } else {
              if (u < 0.5) {
                k = s.from + 2 * u;
              } else {
                e = 2 * (1 - u) * 1.4;
              }
            }
          } else if (k < 0) {
            e = Math.min(-k, 1.4);
          }

          if (e >= 0) {
            const px = this.W * (ax - ex * e);
            const pb = ay - 22 * e;
            const ps = 1 + 0.14 * e;
            const po = Math.max(0, 1 - 1.05 * e);
            const pblur = this.depthBlur ? 4 * Math.min(e, 1) : 0;
            this.put(s, px, pb, ps, po, pblur, 1100);
          } else {
            const px = this.W * (ax + sx * k);
            const pb = ay + sy * k;
            const ps = Math.pow(sr, k);
            let po =
              k <= d - 1
                ? 1 - 0.13 * k
                : Math.max(0, (1 - 0.13 * (d - 1)) * (d - k));
            if (this.still && Math.abs(k) < 0.02) po = 0;
            const pblur = this.depthBlur ? Math.min(0.9 * k, 3.2) : 0;
            const pz = 1000 - Math.round(10 * k);
            this.put(s, px, pb, ps, po, pblur, pz);
          }
        }
      }
    }

    kick() {
      if (this._rafId || !this.visible || document.hidden) return;
      this._lastTs = 0;
      this._rafId = window.requestAnimationFrame((ts) => this._tick(ts));
    }

    _tick(ts) {
      this._rafId = 0;
      if (!this.visible || document.hidden) return;
      const dt = this._lastTs ? Math.min(0.034, (ts - this._lastTs) / 1000) : 1 / 60;
      this._lastTs = ts;

      let settled = true;
      if (this.mode === 'ring') {
        if (this.reduced) {
          this.cur = this.target;
          this.vel = 0;
        } else {
          const h = dt / 3;
          for (let i = 0; i < 3; i++) {
            const acc = -this.K * (this.cur - this.target) - this.C * this.vel;
            this.vel += acc * h;
            this.cur += this.vel * h;
          }
          if (
            !this.dragging &&
            Math.abs(this.cur - this.target) <= 0.0005 &&
            Math.abs(this.vel) <= 0.0005
          ) {
            this.cur = this.target;
            this.vel = 0;
          } else {
            settled = false;
          }
        }
      } else {
        for (const s of this.bodies) {
          const goal = mod(s.a - this.target, this.N);
          if (Math.abs(goal - s.goal) > this.N / 2) {
            s.trip = true;
            s.from = s.x;
          }
          s.goal = goal;

          if (this.reduced) {
            s.x = goal;
            s.g = goal;
            s.vel = 0;
            s.trip = false;
            continue;
          }

          const tau = this.dragging
            ? 0.016
            : s.trip
              ? 0.1
              : 0.03 + this.lag * Math.min(goal, 4);
          s.g += (goal - s.g) * (1 - Math.exp(-dt / tau));

          const h = dt / 3;
          for (let i = 0; i < 3; i++) {
            const acc = -this.K * (s.x - s.g) - this.C * s.vel;
            s.vel += acc * h;
            s.x += s.vel * h;
          }

          if (s.trip && Math.abs(s.x - goal) < 0.02) {
            s.trip = false;
          }

          if (
            !this.dragging &&
            Math.abs(s.x - goal) <= 0.0006 &&
            Math.abs(s.g - goal) <= 0.0006 &&
            Math.abs(s.vel) <= 0.0006
          ) {
            s.x = goal;
            s.g = goal;
            s.vel = 0;
            s.trip = false;
          } else {
            settled = false;
          }
        }
      }

      if (settled && !this.dragging) {
        this.setStill(true);
        this.renderAll();
      } else {
        this.setStill(false);
        this.renderAll();
        this._rafId = window.requestAnimationFrame((nextTs) => this._tick(nextTs));
      }
    }

    /* ---------------- Navigation & state ---------------- */
    _rankForBody(body) {
      if (this.mode === 'ring') {
        let r = mod(body.a - Math.round(this.target), this.N);
        if (r > this.N / 2) r -= this.N;
        return r;
      }
      return mod(body.a - Math.round(this.target), this.N);
    }

    _updateBodyA11y() {
      const maxK = this.mode === 'ring' ? 2 : 3;
      for (const s of this.bodies) {
        const k = this._rankForBody(s);
        const activeClickable = k !== 0 && Math.abs(k) <= maxK;
        if (activeClickable) {
          s.el.removeAttribute('aria-hidden');
          if (s.hit) {
            s.hit.tabIndex = 0;
            s.hit.setAttribute('aria-hidden', 'false');
          }
        } else {
          s.el.setAttribute('aria-hidden', 'true');
          if (s.hit) {
            s.hit.tabIndex = -1;
            s.hit.setAttribute('aria-hidden', 'true');
          }
        }
      }
    }

    setIndex(rawI, silent) {
      const nextI = mod(rawI, this.n);
      const prevI = this.index;
      this.index = nextI;
      this.kick();
      this._updateBodyA11y();

      const progress = ((nextI + 1) / this.n).toFixed(3);
      this.style.setProperty('--rw-progress', progress);

      if (!silent) {
        if (this.zoomed) this.closePopup();
        if (this.mobile) this._dockAllSheets();

        this.heroes.forEach((h, idx) => {
          const isNew = idx === nextI;
          const isPrev = idx === prevI && prevI !== nextI;
          h.classList.toggle('is-on', isNew);
          h.classList.toggle('was', isPrev);
          h.setAttribute('aria-hidden', isNew ? 'false' : 'true');
          const zoomBtn = h.querySelector('[data-rw-zoom]');
          if (zoomBtn) zoomBtn.tabIndex = isNew ? 0 : -1;
        });

        // Sweep light
        if (!this.reduced && this.stage) {
          this.stage.classList.remove('is-sweep');
          void this.stage.offsetWidth;
          this.stage.classList.add('is-sweep');
        }

        // Live region
        const activeHero = this.heroes[nextI];
        if (this.liveEl && activeHero) {
          this.liveEl.textContent = activeHero.getAttribute('data-label') || '';
        }

        // Ticks
        this.ticks.forEach((t, idx) => {
          t.setAttribute('aria-current', idx === nextI ? 'true' : 'false');
          t.classList.toggle('is-past', idx < nextI);
        });

        // Panels
        this.panels.forEach((p, idx) => {
          const show = idx === nextI;
          p.hidden = !show;
          p.classList.remove('is-in');
        });
        const activePanel = this.panels[nextI];
        if (activePanel) {
          void activePanel.offsetWidth;
          activePanel.classList.add('is-in');
          const tpl = activePanel.querySelector('template[data-rw-pieces-text]');
          if (this.piecesEl && tpl) {
            this.piecesEl.textContent = tpl.content.textContent || '';
            this.piecesEl.classList.remove('is-swap');
            void this.piecesEl.offsetWidth;
            this.piecesEl.classList.add('is-swap');
          }
        }

        this.hot(null);
        if (this.playing) this._restartAutoBar();
      } else {
        // Silent initial sync
        this.ticks.forEach((t, idx) => {
          t.setAttribute('aria-current', idx === nextI ? 'true' : 'false');
          t.classList.toggle('is-past', idx < nextI);
        });
        const activePanel = this.panels[nextI];
        if (activePanel && this.piecesEl) {
          const tpl = activePanel.querySelector('template[data-rw-pieces-text]');
          if (tpl) this.piecesEl.textContent = tpl.content.textContent || '';
        }
      }
    }

    moveTo(T) {
      this.target = T;
      this.setStill(false);
      this.setIndex(mod(Math.round(T), this.n), false);
    }

    next() {
      this.moveTo(Math.round(this.target) + 1);
    }

    prev() {
      this.moveTo(Math.round(this.target) - 1);
    }

    go(i) {
      let d = mod(i - this.index, this.n);
      if (d > this.n / 2) d -= this.n;
      this.moveTo(Math.round(this.target) + d);
    }

    /* ---------------- Autoplay ---------------- */
    play(on) {
      this.playing = Boolean(on);
      this.classList.toggle('is-playing', this.playing);
      if (this.autoBtn) {
        this.autoBtn.setAttribute('aria-pressed', this.playing ? 'true' : 'false');
      }
      if (this._autoTimer) {
        window.clearTimeout(this._autoTimer);
        this._autoTimer = 0;
      }
      this.ticks.forEach((t) => t.classList.remove('is-run'));
      if (this.playing) {
        this._restartAutoBar();
      }
    }

    _restartAutoBar() {
      if (this._autoTimer) {
        window.clearTimeout(this._autoTimer);
        this._autoTimer = 0;
      }
      this.ticks.forEach((t) => t.classList.remove('is-run'));
      const curTick = this.ticks[this.index];
      if (curTick) {
        void curTick.offsetWidth;
        curTick.classList.add('is-run');
      }
      this._autoTimer = window.setTimeout(() => {
        if (!this.playing) return;
        if (
          this.visible &&
          !this.dragging &&
          !document.hidden &&
          !this.panelHover &&
          !this.zoomed &&
          !this.engaged
        ) {
          this.next();
        } else {
          this._restartAutoBar();
        }
      }, this.speed);
    }

    engage() {
      this.engaged = true;
      if (this.playing) this.play(false);
    }

    /* ---------------- Hot linking ---------------- */
    hot(n, scroll) {
      this.querySelectorAll('.is-hot').forEach((el) => el.classList.remove('is-hot'));
      if (n == null) return;
      const pinRoot = this.zoomed ? this.lbEl : this.heroes[this.index];
      if (pinRoot) {
        const pin = pinRoot.querySelector('[data-rw-pin="' + n + '"]');
        if (pin) pin.classList.add('is-hot');
      }
      const panel = this.panels[this.index];
      if (!panel) return;
      const card = panel.querySelector('[data-rw-card="' + n + '"]');
      if (!card) return;
      card.classList.add('is-hot');
      if (scroll) {
        this._revealCard(card, panel);
      }
    }

    _revealCard(card, panel) {
      const behavior = this.reduced ? 'auto' : 'smooth';
      const list = panel.querySelector('.rw__items');
      if (list && list.scrollWidth > list.clientWidth + 2) {
        const cardRect = card.getBoundingClientRect();
        const listRect = list.getBoundingClientRect();
        list.scrollTo({
          left: list.scrollLeft + (cardRect.left - listRect.left) - 20,
          behavior,
        });
      } else if (list && list.scrollHeight > list.clientHeight + 2) {
        list.scrollTo({
          top: card.offsetTop - list.offsetTop - 12,
          behavior,
        });
      } else {
        const r = card.getBoundingClientRect();
        if (r.top < 0 || r.bottom > window.innerHeight - 140) {
          window.scrollBy({
            top: r.top - 0.3 * window.innerHeight,
            behavior,
          });
        }
      }
    }

    /* ---------------- Custom cursor ---------------- */
    _initCursor() {
      if (!this.cursorEl || !this.stage) return;
      const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (!fineHover) {
        this.cursorEl.remove();
        this.cursorEl = null;
        return;
      }

      this.classList.add('rw--cursor');
      let cx = 0;
      let cy = 0;
      let tx = 0;
      let ty = 0;
      let entered = false;

      const step = () => {
        this._cursorRaf = 0;
        const factor = this.reduced ? 1 : 0.18;
        cx += (tx - cx) * factor;
        cy += (ty - cy) * factor;
        this.cursorEl.style.transform =
          'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
        if (Math.hypot(tx - cx, ty - cy) >= 0.2) {
          this._cursorRaf = window.requestAnimationFrame(step);
        }
      };

      this.stage.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = this.stage.getBoundingClientRect();
        tx = e.clientX - rect.left;
        ty = e.clientY - rect.top;
        if (!entered) {
          entered = true;
          cx = tx;
          cy = ty;
          this.cursorEl.style.transform =
            'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
          this.cursorEl.classList.add('is-on');
        }
        const overZoom = !this.dragging && Boolean(e.target.closest('[data-rw-zoom]'));
        const overLink =
          !this.dragging &&
          !overZoom &&
          Boolean(e.target.closest('[data-rw-pin], [data-rw-go]'));
        this.cursorEl.classList.toggle('is-view', overZoom);
        this.cursorEl.classList.toggle('is-link', overLink);
        if (!this._cursorRaf) {
          this._cursorRaf = window.requestAnimationFrame(step);
        }
      });

      this.stage.addEventListener('pointerleave', () => {
        entered = false;
        this.cursorEl.classList.remove('is-on', 'is-link', 'is-view');
      });
    }

    /* ---------------- View look popup (FLIP) ---------------- */
    _sizePopupModel() {
      if (!this.lbStageEl || !this._lbModelEl) return;
      const r = this.lbStageEl.getBoundingClientRect();
      const h = Math.max(160, Math.min(r.height, r.width / 0.5625));
      this._lbModelEl.style.setProperty('--rw-model-h', Math.round(h) + 'px');
      const img = this._lbModelEl.querySelector('img');
      if (img) {
        img.sizes = Math.round(h * 0.5625) + 'px';
      }
    }

    openPopup() {
      if (this.zoomed || !this.lbEl || !this.lbStageEl) return;
      const hero = this.heroes[this.index];
      if (!hero) return;

      this.engage();
      this.hot(null);
      if (this._lbCloseTimer) {
        window.clearTimeout(this._lbCloseTimer);
        this._lbCloseTimer = 0;
      }

      const heroFigure = hero.querySelector('.rw__figure');
      const heroShadow = hero.querySelector('.rw__shadow');
      if (!heroFigure) return;
      const fromRect = heroFigure.getBoundingClientRect();

      this.lbStageEl.textContent = '';
      const wrap = document.createElement('div');
      wrap.className = 'rw__lb-model';
      const footVal = hero.style.getPropertyValue('--rw-foot');
      if (footVal) wrap.style.setProperty('--rw-foot', footVal);

      if (heroShadow) wrap.appendChild(heroShadow.cloneNode(true));
      const figClone = heroFigure.cloneNode(true);
      const zoomBtn = figClone.querySelector('[data-rw-zoom]');
      if (zoomBtn) zoomBtn.remove();
      figClone.querySelectorAll('[data-rw-pin]').forEach((pin) => {
        pin.tabIndex = 0;
      });
      figClone.querySelectorAll('img').forEach((img) => {
        img.loading = 'eager';
        img.classList.add('is-decoded');
      });
      wrap.appendChild(figClone);
      this.lbStageEl.appendChild(wrap);
      this._lbModelEl = wrap;

      this._sizePopupModel();

      const word = this.lbEl.getAttribute('data-word') || 'Look';
      if (this.lbKickerEl) {
        this.lbKickerEl.textContent = word + ' ' + pad2(this.index + 1);
      }
      if (this.lbNameEl) {
        this.lbNameEl.textContent = hero.getAttribute('data-name') || '';
      }

      const toRect = figClone.getBoundingClientRect();
      this.zoomed = true;
      this.lbEl.setAttribute('aria-hidden', 'false');

      if (!this.reduced && fromRect.height > 0 && toRect.height > 0) {
        const dx = fromRect.left - toRect.left;
        const dy = fromRect.bottom - toRect.bottom;
        const sc = fromRect.height / toRect.height;
        wrap.style.transformOrigin = '0 100%';
        wrap.style.transition = 'none';
        wrap.style.transform =
          'translate3d(' +
          dx.toFixed(2) +
          'px,' +
          dy.toFixed(2) +
          'px,0) scale(' +
          sc.toFixed(4) +
          ')';
        void wrap.offsetWidth;
        wrap.style.transition = '';
        this.classList.add('rw--zoom');
        wrap.style.transform = '';
      } else {
        this.classList.add('rw--zoom');
      }

      const closeBtn = this.lbEl.querySelector('[data-rw-zoom-close]');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }

    closePopup() {
      if (!this.zoomed || !this.lbEl) return;
      const hadFocus = this.lbEl.contains(document.activeElement);
      const hero = this.heroes[this.index];
      const heroFigure = hero ? hero.querySelector('.rw__figure') : null;
      const wrap = this._lbModelEl;
      const figClone = wrap ? wrap.querySelector('.rw__figure') : null;

      this.zoomed = false;
      this.hot(null);

      if (!this.reduced && heroFigure && wrap && figClone) {
        const a = heroFigure.getBoundingClientRect();
        const b = figClone.getBoundingClientRect();
        if (a.height > 0 && b.height > 0) {
          const dx = a.left - b.left;
          const dy = a.bottom - b.bottom;
          const sc = a.height / b.height;
          wrap.style.transformOrigin = '0 100%';
          wrap.style.transform =
            'translate3d(' +
            dx.toFixed(2) +
            'px,' +
            dy.toFixed(2) +
            'px,0) scale(' +
            sc.toFixed(4) +
            ')';
        }
      }

      this.classList.remove('rw--zoom');
      this.lbEl.setAttribute('aria-hidden', 'true');

      if (hadFocus && this.stage) {
        this.stage.focus({ preventScroll: true });
      }

      const clearDelay = this.reduced ? 0 : 950;
      this._lbCloseTimer = window.setTimeout(() => {
        if (!this.zoomed && this.lbStageEl) {
          this.lbStageEl.textContent = '';
          this._lbModelEl = null;
        }
        this._lbCloseTimer = 0;
      }, clearDelay);
    }

    /* ---------------- Pickers & mobile sheet ---------------- */
    _getPicker(card) {
      if (card._pickerEl) return card._pickerEl;
      const p = card.querySelector('[data-rw-picker]');
      if (p) {
        card._pickerEl = p;
        p._ownerCard = card;
      }
      return p;
    }

    _getVariants(card) {
      if (card._variants) return card._variants;
      const picker = this._getPicker(card);
      const script = picker ? picker.querySelector('script[data-rw-variants]') : null;
      let parsed = [];
      if (script) {
        try {
          parsed = JSON.parse(script.textContent || '[]');
        } catch {
          parsed = [];
        }
      }
      card._variants = parsed;
      return parsed;
    }

    _initPickers() {
      this.querySelectorAll('[data-rw-card]').forEach((card) => {
        this._getPicker(card);
        this._syncPicker(card, false);
      });
    }

    _syncPicker(card, markTouched) {
      const picker = this._getPicker(card);
      if (!picker) return;
      const variants = this._getVariants(card);
      const inputs = Array.from(picker.querySelectorAll('input[data-rw-option]'));
      const groups = new Map();
      for (const inp of inputs) {
        const idx = Number(inp.getAttribute('data-rw-option') || 0);
        if (!groups.has(idx)) groups.set(idx, []);
        groups.get(idx).push(inp);
      }

      const selected = [];
      for (const [idx, list] of groups.entries()) {
        const checked = list.find((i) => i.checked) || list[0];
        selected[idx] = checked ? checked.value : '';
      }

      // Toggle unavailable class per pill
      for (const [idx, list] of groups.entries()) {
        for (const inp of list) {
          const ok = variants.some((v) => {
            if (!v.a) return false;
            for (let g = 0; g < selected.length; g++) {
              const targetVal = g === idx ? inp.value : selected[g];
              if (v.o[g] !== targetVal) return false;
            }
            return true;
          });
          const label = inp.closest('.rw__pill');
          if (label) label.classList.toggle('is-unavailable', !ok);
        }
      }

      const match = variants.find(
        (v) => v.a && selected.every((val, idx) => v.o[idx] === val)
      );

      const confirmBtn = picker.querySelector('[data-rw-confirm]');
      const confirmLabel = picker.querySelector('[data-rw-confirm-label]');
      if (match) {
        card.dataset.selected = String(match.id);
        if (confirmBtn) confirmBtn.disabled = false;
        if (confirmLabel) {
          confirmLabel.textContent = confirmLabel.getAttribute('data-add') || 'Add to bag';
        }
      } else {
        delete card.dataset.selected;
        if (confirmBtn) confirmBtn.disabled = true;
        if (confirmLabel) {
          confirmLabel.textContent = this.msgSoldout;
        }
      }

      if (markTouched) {
        card.dataset.touched = '1';
      }
    }

    _ensureSheetHost() {
      if (this._sheetHost) return this._sheetHost;
      const host = document.createElement('div');
      host.className = 'rw-sheet-host';
      const scrim = document.createElement('button');
      scrim.type = 'button';
      scrim.className = 'rw__pick-scrim';
      scrim.setAttribute('data-rw-pick-close', '');
      scrim.tabIndex = -1;
      scrim.setAttribute('aria-hidden', 'true');
      host.appendChild(scrim);

      host.addEventListener('click', (e) => this._handleClick(e));
      host.addEventListener('change', (e) => this._handleChange(e));
      host.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          this._closeSheet(true);
        }
      });

      document.body.appendChild(host);
      this._sheetHost = host;
      return host;
    }

    _copySheetTokens(host) {
      const cs = window.getComputedStyle(this);
      for (const v of SHEET_COPY_VARS) {
        host.style.setProperty(v, cs.getPropertyValue(v));
      }
      host.style.fontFamily = cs.fontFamily;
      host.style.color = cs.color;
    }

    _openPicker(card) {
      if (card.classList.contains('is-added')) return;
      const picker = this._getPicker(card);
      const addBtn = card.querySelector('[data-rw-add]');
      if (!picker) return;

      if (this.mobile) {
        if (this._openSheetCard && this._openSheetCard !== card) {
          this._closeSheet(false);
        }
        const host = this._ensureSheetHost();
        this._copySheetTokens(host);
        picker.hidden = false;
        host.appendChild(picker);
        void host.offsetWidth;
        host.classList.add('is-open');
        this.classList.add('rw--picking');
        card.classList.add('is-picking');
        if (addBtn) addBtn.setAttribute('aria-expanded', 'true');
        this._openSheetCard = card;
        this._openSheetPicker = picker;
      } else {
        picker.hidden = false;
        card.classList.add('is-picking');
        if (addBtn) addBtn.setAttribute('aria-expanded', 'true');
        const panel = card.closest('[data-rw-panel]');
        if (panel) this._revealCard(card, panel);
      }

      const checked = picker.querySelector('input[type="radio"]:checked');
      if (checked) checked.focus({ preventScroll: true });
    }

    _closePicker(card, returnFocus) {
      const picker = this._getPicker(card);
      const addBtn = card.querySelector('[data-rw-add]');
      if (!picker) return;

      if (this._openSheetCard === card) {
        this._closeSheet(returnFocus);
        return;
      }

      picker.hidden = true;
      card.classList.remove('is-picking');
      if (addBtn && !card.classList.contains('is-added')) {
        addBtn.setAttribute('aria-expanded', 'false');
      }
      if (returnFocus && addBtn) {
        addBtn.focus({ preventScroll: true });
      }
    }

    _closeSheet(returnFocus) {
      const card = this._openSheetCard;
      const picker = this._openSheetPicker;
      if (this._sheetHost) {
        this._sheetHost.classList.remove('is-open');
      }
      this.classList.remove('rw--picking');
      if (card && picker) {
        picker.hidden = true;
        card.appendChild(picker);
        card.classList.remove('is-picking');
        const addBtn = card.querySelector('[data-rw-add]');
        if (addBtn && !card.classList.contains('is-added')) {
          addBtn.setAttribute('aria-expanded', 'false');
        }
        if (returnFocus && addBtn) {
          addBtn.focus({ preventScroll: true });
        }
      }
      this._openSheetCard = null;
      this._openSheetPicker = null;
    }

    _dockAllSheets() {
      if (this._openSheetCard) {
        this._closeSheet(false);
      }
    }

    _markAdded(card) {
      card.classList.remove('is-loading');
      card.classList.add('is-added');
      this._closePicker(card, false);
      const addBtn = card.querySelector('[data-rw-add]');
      if (addBtn) {
        const addedLabel = addBtn.getAttribute('data-added-label');
        if (addedLabel) addBtn.setAttribute('aria-label', addedLabel);
        addBtn.removeAttribute('aria-expanded');
      }
      if (this.mobile && !this.reduced && typeof navigator.vibrate === 'function') {
        try {
          navigator.vibrate(12);
        } catch {
          // ignore
        }
      }
    }

    _checkPanelComplete(panel) {
      if (!panel) return;
      const cards = Array.from(panel.querySelectorAll('[data-rw-card]'));
      if (cards.length < 2) return;
      const allAdded = cards.every((c) => c.classList.contains('is-added'));
      if (allAdded) {
        panel.classList.add('is-complete');
        const msgEl = panel.querySelector('[data-rw-msg]');
        if (msgEl) msgEl.textContent = '';
      }
    }

    async _addSingleCard(card) {
      if (card.classList.contains('is-added') || card.classList.contains('is-loading')) return;
      const panel = card.closest('[data-rw-panel]');
      const msgEl = panel ? panel.querySelector('[data-rw-msg]') : null;
      if (msgEl) msgEl.textContent = '';

      card.dataset.touched = '1';
      const variantId = Number(card.dataset.selected);
      if (!variantId) {
        if (msgEl) msgEl.textContent = this.msgError;
        return;
      }

      card.classList.add('is-loading');
      try {
        await stylingBag.add([{ id: variantId, quantity: 1 }]);
        this._markAdded(card);
        this._checkPanelComplete(panel);
      } catch (err) {
        card.classList.remove('is-loading');
        if (msgEl) {
          msgEl.textContent = err && err.message ? err.message : this.msgError;
        }
      }
    }

    async _addFullLook(panel) {
      if (!panel || panel.classList.contains('is-complete')) return;
      const cta = panel.querySelector('[data-rw-all]');
      if (!cta || cta.classList.contains('is-loading')) return;

      const msgEl = panel.querySelector('[data-rw-msg]');
      if (msgEl) msgEl.textContent = '';

      const cards = Array.from(panel.querySelectorAll('[data-rw-card]')).filter(
        (c) => !c.classList.contains('is-added')
      );

      const ready = [];
      const pending = [];
      for (const card of cards) {
        const directId = Number(card.dataset.variantId || 0);
        const selectedId = Number(card.dataset.selected || 0);
        if (directId) {
          ready.push({ card, id: directId });
        } else if (card.dataset.touched === '1' && selectedId) {
          ready.push({ card, id: selectedId });
        } else {
          pending.push(card);
        }
      }

      if (ready.length > 0) {
        cta.classList.add('is-loading');
        ready.forEach((r) => r.card.classList.add('is-loading'));
        try {
          await stylingBag.add(ready.map((r) => ({ id: r.id, quantity: 1 })));
          ready.forEach((r) => this._markAdded(r.card));
          this._checkPanelComplete(panel);
        } catch (err) {
          ready.forEach((r) => r.card.classList.remove('is-loading'));
          if (msgEl) {
            msgEl.textContent = err && err.message ? err.message : this.msgError;
          }
          cta.classList.remove('is-loading');
          return;
        }
        cta.classList.remove('is-loading');
      }

      if (pending.length > 0) {
        if (this.mobile) {
          this._openPicker(pending[0]);
        } else {
          pending.forEach((c) => this._openPicker(c));
        }
        this._revealCard(pending[0], panel);
        const names = pending.map((c) => c.getAttribute('data-title') || '').filter(Boolean);
        if (msgEl) {
          msgEl.textContent = this.msgChoose.replace('[items]', names.join(', '));
        }
      }
    }

    /* ---------------- Event routing ---------------- */
    _handleChange(e) {
      const inp = e.target.closest('input[data-rw-option]');
      if (!inp) return;
      this.engage();
      const picker = inp.closest('[data-rw-picker]');
      const card = picker ? picker._ownerCard || picker.closest('[data-rw-card]') : null;
      if (card) {
        this._syncPicker(card, true);
      }
    }

    _handleClick(e) {
      const target = e.target;

      // Panel engagement check
      if (
        this.panelEl &&
        this.panelEl.contains(target) &&
        target.closest('button, a, input, select, label')
      ) {
        this.engage();
      }

      // 1. pick-close
      const pickClose = target.closest('[data-rw-pick-close]');
      if (pickClose) {
        const picker = pickClose.closest('[data-rw-picker]');
        if (picker && picker._ownerCard) {
          this._closePicker(picker._ownerCard, true);
        } else {
          this._closeSheet(true);
        }
        return;
      }

      // 2. popup close button
      if (target.closest('[data-rw-zoom-close]')) {
        this.closePopup();
        return;
      }

      // 3. click on popup backdrop or popup stage beside model
      if (this.zoomed && this.lbEl && this.lbEl.contains(target)) {
        if (!target.closest('.rw__lb-model') && !target.closest('.rw__lb-top')) {
          this.closePopup();
          return;
        }
      }

      // 4. [data-rw-zoom] opens popup
      if (target.closest('[data-rw-zoom]')) {
        this.openPopup();
        return;
      }

      // 5. next
      if (target.closest('[data-rw-next]')) {
        this.next();
        return;
      }

      // 6. prev
      if (target.closest('[data-rw-prev]')) {
        this.prev();
        return;
      }

      // 7. tick
      const tickBtn = target.closest('[data-rw-tick]');
      if (tickBtn) {
        const i = Number(tickBtn.getAttribute('data-rw-tick'));
        if (Number.isInteger(i)) this.go(i);
        return;
      }

      // 8. autoplay toggle
      if (target.closest('[data-rw-auto]')) {
        if (!this.playing) this.engaged = false;
        this.play(!this.playing);
        return;
      }

      // 9. pin
      const pinBtn = target.closest('[data-rw-pin]');
      if (pinBtn) {
        this.engage();
        const pinNum = pinBtn.getAttribute('data-rw-pin');
        this.hot(pinNum, true);
        return;
      }

      // 10. queue body [data-rw-go]
      const goBtn = target.closest('[data-rw-go]');
      if (goBtn) {
        const modelEl = goBtn.closest('[data-rw-model]');
        const body = this.bodies.find((b) => b.el === modelEl);
        if (body) {
          const k = this._rankForBody(body);
          if (k === 0) {
            this.openPopup();
          } else if (Math.abs(k) < this.n) {
            this.moveTo(Math.round(this.target) + k);
          }
        }
        return;
      }

      // 11. size confirm
      const confirmBtn = target.closest('[data-rw-confirm]');
      if (confirmBtn) {
        const picker = confirmBtn.closest('[data-rw-picker]');
        const card = picker ? picker._ownerCard || picker.closest('[data-rw-card]') : null;
        if (card) this._addSingleCard(card);
        return;
      }

      // 12. plus button
      const addBtn = target.closest('[data-rw-add]');
      if (addBtn) {
        const card = addBtn.closest('[data-rw-card]');
        if (!card || card.classList.contains('is-added')) return;
        if (card.classList.contains('is-picking')) {
          this._closePicker(card, false);
        } else {
          this._openPicker(card);
        }
        return;
      }

      // 13. add full look
      const allBtn = target.closest('[data-rw-all]');
      if (allBtn) {
        const panel = allBtn.closest('[data-rw-panel]');
        this._addFullLook(panel);
      }
    }

    _bindEvents() {
      // Capture-phase click suppression after drag
      this.addEventListener(
        'click',
        (e) => {
          if (performance.now() < this.suppressClickUntil) {
            e.preventDefault();
            e.stopPropagation();
          }
        },
        true
      );

      this.addEventListener('click', (e) => this._handleClick(e));
      this.addEventListener('change', (e) => this._handleChange(e));

      // Escape anywhere in section
      this.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (this._openSheetCard) {
            e.preventDefault();
            this._closeSheet(true);
          } else if (this.zoomed) {
            e.preventDefault();
            this.closePopup();
          }
        }
      });

      // Stage keyboard navigation
      this.stage.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          this.next();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          this.prev();
        }
      });

      // Panel hover pause & card hot linking
      if (this.panelEl) {
        this.panelEl.addEventListener('pointerenter', (e) => {
          if (e.pointerType !== 'mouse') return;
          this.panelHover = true;
        });
        this.panelEl.addEventListener('pointerleave', (e) => {
          if (e.pointerType !== 'mouse') return;
          this.panelHover = false;
          if (this.playing) this._restartAutoBar();
        });
        this.panelEl.addEventListener('pointerover', (e) => {
          if (e.pointerType !== 'mouse') return;
          const card = e.target.closest('[data-rw-card]');
          if (card) {
            this.hot(card.getAttribute('data-rw-card'), false);
          }
        });
        this.panelEl.addEventListener('pointerout', (e) => {
          if (e.pointerType !== 'mouse') return;
          const card = e.target.closest('[data-rw-card]');
          if (card && (!e.relatedTarget || !card.contains(e.relatedTarget))) {
            this.hot(null);
          }
        });
      }

      // Pointer drag / swipe on stage
      let ptr = null;
      const endDrag = (cancel) => {
        if (!ptr) return;
        const p = ptr;
        ptr = null;
        if (!p.active) return;

        this.dragging = false;
        this.classList.remove('is-dragging');
        this.suppressClickUntil = performance.now() + 60;

        if (cancel) {
          this.moveTo(Math.round(p.startTarget));
          return;
        }

        const samples = p.samples;
        let vx = 0;
        if (samples.length >= 2) {
          const first = samples[0];
          const last = samples[samples.length - 1];
          const dtMs = last.time - first.time;
          if (dtMs > 0) vx = (last.x - first.x) / dtMs;
        }
        const dx = p.lastX - p.startX;
        const sign = -1;
        const from = Math.round(p.startTarget);

        if (this.mobile) {
          if (Math.abs(dx) > 30 || Math.abs(vx) > 0.3) {
            this.moveTo(from + sign * (dx > 0 ? 1 : -1));
          } else {
            this.moveTo(from);
          }
        } else {
          let i = Math.round(this.target + (sign * vx * 160) / Math.max(1, this.unit));
          if (i === from && Math.abs(vx) > 0.3) {
            i = from + sign * (vx > 0 ? 1 : -1);
          }
          i = clamp(i, from - 2, from + 2);
          this.moveTo(i);
        }
      };

      this.stage.addEventListener('pointerdown', (e) => {
        if (this.zoomed) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        ptr = {
          id: e.pointerId,
          type: e.pointerType,
          startX: e.clientX,
          startY: e.clientY,
          lastX: e.clientX,
          startTarget: this.target,
          active: false,
          samples: [{ x: e.clientX, time: performance.now() }],
        };
      });

      this.stage.addEventListener('pointermove', (e) => {
        if (!ptr || e.pointerId !== ptr.id) return;
        if (ptr.type === 'mouse' && (e.buttons & 1) === 0) {
          endDrag(false);
          return;
        }
        const dx = e.clientX - ptr.startX;
        const dy = e.clientY - ptr.startY;
        ptr.lastX = e.clientX;

        if (!ptr.active) {
          if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) {
            ptr = null;
            return;
          }
          if (Math.abs(dx) > 8 && Math.abs(dx) > 1.2 * Math.abs(dy)) {
            ptr.active = true;
            this.dragging = true;
            this.classList.add('is-dragging');
            this.setStill(false);
            try {
              this.stage.setPointerCapture(ptr.id);
            } catch {
              // ignore
            }
          } else {
            return;
          }
        }

        ptr.samples.push({ x: e.clientX, time: performance.now() });
        if (ptr.samples.length > 6) ptr.samples.shift();

        this.target = ptr.startTarget - dx / Math.max(1, this.unit);
        this.kick();
      });

      this.stage.addEventListener('pointerup', (e) => {
        if (!ptr || e.pointerId !== ptr.id) return;
        endDrag(false);
      });

      this.stage.addEventListener('pointercancel', (e) => {
        if (!ptr || e.pointerId !== ptr.id) return;
        endDrag(true);
      });

      // Trackpad horizontal wheel
      this.stage.addEventListener(
        'wheel',
        (e) => {
          if (this.zoomed) return;
          if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
          e.preventDefault();
          const now = performance.now();
          if (now < this.wheelLockUntil) return;
          this.wheelAcc += e.deltaX;
          if (Math.abs(this.wheelAcc) > 45) {
            if (this.wheelAcc > 0) this.next();
            else this.prev();
            this.wheelAcc = 0;
            this.wheelLockUntil = now + 520;
          }
        },
        { passive: false }
      );

      // Resize & ResizeObserver
      this._onResize = () => {
        if (this._resizeTimer) window.clearTimeout(this._resizeTimer);
        this._resizeTimer = window.setTimeout(() => {
          this._resizeTimer = 0;
          this.measure();
        }, 120);
      };
      window.addEventListener('resize', this._onResize);

      if (typeof ResizeObserver === 'function') {
        this._ro = new ResizeObserver(() => {
          this.measure();
        });
        this._ro.observe(this.stage);
      }

      // Visibility & reduced motion changes
      this._onVisChange = () => {
        if (!document.hidden) {
          this.kick();
          if (this.playing) this._restartAutoBar();
        }
      };
      document.addEventListener('visibilitychange', this._onVisChange);

      this._onRmqChange = (e) => {
        this.reduced = e.matches;
        if (this.reduced && this.playing) this.play(false);
      };
      if (this.rmq.addEventListener) {
        this.rmq.addEventListener('change', this._onRmqChange);
      }
    }
  }

  if (!customElements.get('runway-section')) {
    customElements.define('runway-section', RunwaySection);
  }
})();
