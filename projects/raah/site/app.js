(() => {
  'use strict';
  const { items, categories, garmentSVG, icon } = window.RAAH;
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const mod = (value, total) => ((value % total) + total) % total;
  const money = value => 'PKR ' + value.toLocaleString('en-PK');
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const labels = { Traditional: 'The Eastern Edit', Western: 'The Everyday Edit', Bottoms: 'The Perfect Pair', Footwear: 'Grounded in Style', Accessories: 'The Finishing Touch' };
  const modelDescriptions = ['ivory shalwar kameez', 'olive kurta and white pajama', 'charcoal ceremony sherwani', 'sand linen shirt and dark trousers', 'black tee and stone chinos', 'grey hoodie and dark jeans'];
  let category = 'Traditional';
  let list = items.filter(item => item.category === category);
  let current = list[0], size = 'M', color = 0;
  let cards = [], pos = 0, target = 0, intro = 0;
  let motion = !motionPreference.matches;
  let dragging = false, startX = 0, startPos = 0, lastX = 0, lastTime = 0, velocity = 0, moved = 0, suppressClickUntil = 0;
  let sx = 0, sy = 0, tx = 0, ty = 0;
  let scanAnimations = [], scanTimer = 0, scanSequence = 0, currentModel = -1;
  let popoverKind = '', popoverTrigger = null;
  $$('[data-icon]').forEach(element => { element.innerHTML = icon(element.dataset.icon); });

  function moveIndicator() {
    const active = $$('#tabs button').find(button => button.textContent === category);
    if (!active) return;
    const indicator = $('.tab-indicator');
    indicator.style.width = active.offsetWidth + 'px';
    indicator.style.transform = `translateX(${active.offsetLeft - parseFloat(getComputedStyle($('#tabs')).paddingLeft)}px)`;
  }
  function setCategory(next) {
    category = next;
    list = items.filter(item => item.category === category);
    dragging = false;
    pos = target = 0;
    $$('#tabs button').forEach(button => button.setAttribute('aria-pressed', button.textContent === category));
    buildCards();
    updateItem(list[0], true);
    moveIndicator();
    if (popoverKind === 'sizes') showPopover('sizes', popoverTrigger, true);
  }
  categories.forEach(name => {
    const button = document.createElement('button');
    button.textContent = name;
    button.setAttribute('aria-pressed', name === category);
    button.onclick = () => setCategory(name);
    $('#tabs').append(button);
  });
  function buildCards() {
    $('#arc').replaceChildren();
    cards = [];
    const count = list.length * 2;
    for (let i = 0; i < count; i++) {
      const item = list[i % list.length];
      const button = document.createElement('button');
      button.className = 'garment-card glass';
      button.setAttribute('aria-label', `Preview ${item.name}, ${money(item.price)}`);
      button.innerHTML = `<div class="garment-art">${garmentSVG(item)}</div><div class="card-info"><small>${item.category === 'Traditional' ? 'EASTERN ESSENTIAL' : item.category}</small><strong>${item.name}</strong><p>${money(item.price)}</p></div>`;
      button.onclick = event => {
        if (event.detail && performance.now() < suppressClickUntil) return;
        target = Math.round(pos + mod(i - pos + count / 2, count) - count / 2);
      };
      $('#arc').append(button);
      cards.push(button);
    }
    $('#categoryLabel').textContent = labels[category];
  }
  function updateItem(item, force = false) {
    const changed = item.id !== current.id;
    current = item;
    color = 0;
    size = item.sizes.includes('M') ? 'M' : item.sizes.includes('42') ? '42' : item.sizes.includes('32') ? '32' : item.sizes[0];
    $('#itemTag').textContent = labels[item.category].toUpperCase();
    $('#itemName').textContent = item.name;
    $('#itemPrice').innerHTML = `${money(item.price)} <span>· concept price</span>`;
    $('#collectionCount').innerHTML = `${String(list.indexOf(item) + 1).padStart(2, '0')} <i>/ ${String(list.length).padStart(2, '0')}</i>`;
    renderOptions();
    $('#selectionStatus').textContent = item.name + ', ' + money(item.price);
    if (changed && motion) $('#itemName').animate([{ transform: 'translateY(8px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' });
    if (changed || force) scanModel(item.model);
    if (popoverKind === 'sizes') showPopover('sizes', popoverTrigger, true);
  }
  function renderOptions() {
    $('#garmentThumb').innerHTML = garmentSVG(current, current.colors[color].hex);
    $('#sizes').replaceChildren();
    current.sizes.forEach(option => {
      const button = document.createElement('button');
      button.textContent = option;
      button.setAttribute('aria-label', 'Size ' + option);
      button.setAttribute('aria-pressed', option === size);
      if (option.length > 3) button.classList.add('wide-size');
      button.onclick = () => {
        size = option;
        $$('#sizes button').forEach(choice => choice.setAttribute('aria-pressed', choice.textContent === size));
        $('#selectionStatus').textContent = 'Size ' + size + ' selected';
      };
      $('#sizes').append(button);
    });
    $('#colorLabel').textContent = 'Colour · ' + current.colors[color].name;
    $('#colors').replaceChildren();
    current.colors.forEach((option, index) => {
      const button = document.createElement('button');
      button.style.setProperty('--dot', option.hex);
      button.setAttribute('aria-label', option.name);
      button.setAttribute('aria-pressed', index === color);
      button.title = option.name;
      button.onclick = () => {
        color = index;
        $('#garmentThumb').innerHTML = garmentSVG(current, option.hex);
        $('#colorLabel').textContent = 'Colour · ' + option.name;
        $$('#colors button').forEach((choice, n) => choice.setAttribute('aria-pressed', n === index));
        $('#selectionStatus').textContent = option.name + ' selected. Garment illustration updated; model shows a related fixed-colour look.';
      };
      $('#colors').append(button);
    });
  }
  function cancelScan() {
    clearTimeout(scanTimer);
    scanAnimations.forEach(animation => animation.cancel());
    scanAnimations = [];
    $('#modelNext').onload = null;
  }
  function scanModel(index) {
    cancelScan();
    const sequence = ++scanSequence;
    const next = $('#modelNext'), visible = $('#modelCurrent');
    const source = `assets/model-${index}.webp`;
    const commit = () => {
      if (sequence !== scanSequence) return;
      visible.src = source;
      visible.alt = `Pakistani model wearing ${modelDescriptions[index]}, related styled look`;
      currentModel = index;
      cancelScan();
      $('#lookStatus').textContent = 'RELATED STYLED LOOK';
    };
    const begin = () => {
      if (sequence !== scanSequence) return;
      if (!motion) { commit(); return; }
      $('#lookStatus').textContent = 'STYLING YOUR LOOK';
      const height = $('.model-stage').clientHeight;
      scanAnimations.push(next.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 950, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }));
      scanAnimations.push($('.scan').animate([{ transform: 'translateY(0) scaleX(.2)', opacity: 0 }, { transform: `translateY(${height * .06}px) scaleX(1)`, opacity: 1, offset: .08 }, { transform: `translateY(${height * .94}px) scaleX(1)`, opacity: 1, offset: .92 }, { transform: `translateY(${height}px) scaleX(.2)`, opacity: 0 }], { duration: 950, easing: 'cubic-bezier(.65,0,.35,1)' }));
      scanAnimations.push($('.scan-grid').animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)', offset: .5 }, { clipPath: 'inset(100% 0 0 0)' }], { duration: 1092 }));
      scanTimer = setTimeout(commit, 960);
    };
    next.src = source;
    if (next.complete && next.naturalWidth) begin();
    else next.onload = begin;
    next.onerror = () => { if (sequence === scanSequence) $('#lookStatus').textContent = 'PREVIEW UNAVAILABLE'; };
  }
  for (let i = 0; i < 6; i++) { const image = new Image(); image.src = `assets/model-${i}.webp`; }
  $('#modelCurrent').onerror = () => { $('#lookStatus').textContent = 'PREVIEW UNAVAILABLE'; };
  const step = direction => { target = Math.round(target) + direction; };
  $('#prev').onclick = () => step(-1);
  $('#next').onclick = $('#nextLook').onclick = $('#exploreLooks').onclick = () => step(1);
  $('#shuffleLook').onclick = () => step(1 + Math.floor(Math.random() * (list.length - 1)));
  $('.wordmark').onclick = event => { event.preventDefault(); setCategory('Traditional'); closePopover(); };

  const stage = $('#stage');
  stage.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    closePopover();
    dragging = true;
    startX = lastX = event.clientX;
    startPos = pos;
    lastTime = performance.now();
    moved = velocity = 0;
  });
  window.addEventListener('pointermove', event => {
    tx = event.clientX / innerWidth - .5;
    ty = event.clientY / innerHeight - .5;
    if (!dragging) return;
    const now = performance.now(), delta = event.clientX - startX;
    velocity = (event.clientX - lastX) / Math.max(1, now - lastTime);
    lastTime = now;
    lastX = event.clientX;
    moved = Math.max(moved, Math.abs(delta));
    if (moved > 6) { pos = startPos - delta / (innerWidth * (innerWidth < 600 ? .35 : .205)); target = Math.round(pos); }
  });
  window.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    if (moved > 6) { target = Math.round(pos - Math.max(-2, Math.min(2, velocity)) * 1.3); suppressClickUntil = performance.now() + 100; }
  });
  window.addEventListener('pointercancel', () => { dragging = false; target = Math.round(pos); });
  let wheel = 0, lastWheel = 0;
  stage.addEventListener('wheel', event => {
    event.preventDefault();
    wheel += Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    const now = performance.now();
    if (Math.abs(wheel) > 55 && now - lastWheel > 260) { step(Math.sign(wheel)); wheel = 0; lastWheel = now; }
  }, { passive: false });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closePopover(true);
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); step(event.key === 'ArrowRight' ? 1 : -1); }
  });
  function setMotion(enabled) {
    motion = enabled;
    $('#railMotion').setAttribute('aria-pressed', !motion);
    $('#railMotion').setAttribute('aria-label', motion ? 'Pause ambient motion' : 'Enable ambient motion');
    $('#railMotion').title = motion ? 'Pause motion' : 'Enable motion';
    $('#railMotion').innerHTML = `<span class="pause-symbol" aria-hidden="true">${motion ? 'Ⅱ' : '▷'}</span>`;
    $('#motionToggle').setAttribute('aria-label', motion ? 'Pause ambient motion' : 'Enable ambient motion');
    $('#motionToggle').innerHTML = `Motion ${motion ? 'on' : 'off'} <span class="motion-symbol" aria-hidden="true">${motion ? 'Ⅱ' : '▷'}</span>`;
    if (!motion) { ++scanSequence; cancelScan(); $('#modelCurrent').src = `assets/model-${current.model}.webp`; currentModel = current.model; $('#lookStatus').textContent = 'RELATED STYLED LOOK'; $('.room').style.transform = 'scale(1.04)'; }
  }
  $('#railMotion').onclick = $('#motionToggle').onclick = () => setMotion(!motion);
  motionPreference.addEventListener('change', event => { if (event.matches) setMotion(false); });

  function closePopover(restoreFocus = false) {
    $('#miniPopover').hidden = true;
    $$('[aria-controls="miniPopover"]').forEach(button => button.setAttribute('aria-expanded', 'false'));
    if (restoreFocus) popoverTrigger?.focus();
    popoverKind = '';
    popoverTrigger = null;
  }
  function showPopover(kind, trigger, refresh = false) {
    if (!refresh && popoverKind === kind && trigger === popoverTrigger) { closePopover(); return; }
    $$('[aria-controls="miniPopover"]').forEach(button => button.setAttribute('aria-expanded', 'false'));
    trigger?.setAttribute('aria-expanded', 'true');
    popoverKind = kind;
    popoverTrigger = trigger;
    let content;
    if (kind === 'sizes') {
      const footwear = category === 'Footwear';
      const accessory = category === 'Accessories';
      content = `<div class="eyebrow">FIND YOUR FIT</div><h3>${accessory ? 'The considered details.' : footwear ? 'A good place to stand.' : 'Room to be yourself.'}</h3>${accessory ? `<p>${current.name}: ${current.fit}. Select your preferred option in the dock.</p>` : footwear ? '<table><thead><tr><th>EU</th><th>UK</th><th>Foot length</th></tr></thead><tbody><tr><td>39 / 40</td><td>6 / 6.5</td><td>24.5 / 25 cm</td></tr><tr><td>41 / 42</td><td>7 / 8</td><td>26 / 26.5 cm</td></tr><tr><td>43 / 44</td><td>9 / 10</td><td>27.5 / 28 cm</td></tr></tbody></table>' : '<table><thead><tr><th>Size</th><th>Chest</th><th>Waist</th></tr></thead><tbody><tr><td>S</td><td>36–38</td><td>30–32</td></tr><tr><td>M</td><td>38–40</td><td>32–34</td></tr><tr><td>L</td><td>40–42</td><td>34–36</td></tr><tr><td>XL</td><td>42–44</td><td>36–38</td></tr><tr><td>XXL</td><td>44–46</td><td>38–40</td></tr></tbody></table><p>Body measurements in inches. Numbered trouser sizes refer to waist circumference.</p>'}<small>Illustrative sizing. The model preview does not predict personal fit.</small>`;
    } else {
      content = '<div class="eyebrow">THE FITTING ROOM</div><h3>A new perspective.</h3><p>Drag, swipe or use ← → to explore 37 eastern and western pieces. Pick a category, size and colour, or shuffle a look.</p><div class="mini-fit"><img src="assets/fit-orbit.gif" alt=""><span>Six original model looks.<br>One considered wardrobe.</span></div><small>AI-created photographs show related fixed outfits, not an exact try-on of each item. Colours update the garment illustration. Prices are concept prices.</small>';
    }
    const popover = $('#miniPopover');
    popover.innerHTML = `<button class="mini-close" aria-label="Close ${kind === 'sizes' ? 'size guide' : 'preview help'}">${icon('close')}</button>${content}`;
    popover.hidden = false;
    $('.mini-close').onclick = () => closePopover(true);
  }
  $('#measureButton').onclick = event => showPopover('sizes', event.currentTarget);
  $('#sizeGuide').onclick = event => showPopover('sizes', event.currentTarget);
  $('#helpButton').onclick = event => showPopover('help', event.currentTarget);
  $('#previewInfo').onclick = event => showPopover('help', event.currentTarget);
  document.addEventListener('pointerdown', event => { if (!event.target.closest('#miniPopover, [aria-controls="miniPopover"]')) closePopover(); });

  function tick(time) {
    intro = Math.min(1, intro + .018);
    const introEase = motion ? 1 - (1 - intro) ** 3 : 1;
    if (!dragging) pos = motion ? pos + (target - pos) * .115 : target;
    sx += (tx - sx) * .05; sy += (ty - sy) * .05;
    const width = innerWidth, height = innerHeight, phone = width < 600;
    const stops = phone ? [0, .35, .52, .62, .68, .72] : [0, .205, .345, .44, .51, .56];
    cards.forEach((button, i) => {
      const count = cards.length, offset = mod(i - pos + count / 2, count) - count / 2;
      const distance = Math.abs(offset), direction = Math.sign(offset), k = Math.min(4, Math.floor(distance)), fraction = Math.min(1, distance - k);
      const x = (stops[k] + (stops[k + 1] - stops[k]) * fraction) * width * direction * introEase;
      let scale, depth, opacity = 1, rotate;
      if (distance < 1) { scale = .55 + .45 * distance; depth = -240 * (1 - distance); opacity = distance; rotate = -direction * 16 * distance; }
      else { scale = 1 / (1 + .3 * (distance - 1) ** 1.15); depth = -100 * (distance - 1); rotate = -direction * (16 + 9 * Math.min(2, distance - 1)); }
      if (distance > 3.4) opacity = Math.max(0, 1 - (distance - 3.4) / .8);
      const bob = motion ? Math.sin(time * .0011 + i * 1.4) * height * .005 * Math.min(1, distance) : 0;
      const y = bob - (1 - scale) * height * .035;
      button.style.transform = `translate3d(${x}px,${y}px,0) perspective(1300px) translateZ(${depth}px) rotateY(${rotate + (motion ? sx * 7 : 0)}deg) rotateX(${motion ? -sy * 4 : 0}deg) scale(${scale * (.6 + .4 * introEase)})`;
      button.style.opacity = Math.max(0, opacity * introEase);
      button.style.zIndex = distance < 1 ? 1 : Math.round(100 - 10 * distance);
      button.style.filter = `blur(${Math.max(0, distance - 1.7) * (phone ? 1.2 : 2)}px)`;
      button.style.visibility = opacity < .01 ? 'hidden' : 'visible';
      button.tabIndex = opacity > .5 ? 0 : -1;
    });
    if (!dragging && Math.abs(target - pos) < .025) { const item = list[mod(Math.round(target), list.length)]; if (item.id !== current.id) updateItem(item); }
    if (motion) $('.room').style.transform = `translate3d(${-sx * 13}px,${-sy * 9}px,0) scale(1.04)`;
    requestAnimationFrame(tick);
  }
  addEventListener('resize', moveIndicator);
  document.fonts.ready.then(moveIndicator);
  buildCards(); updateItem(current, true); setMotion(motion); requestAnimationFrame(tick);
})();
