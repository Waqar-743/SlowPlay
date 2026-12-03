(() => {
  'use strict';
  const projects = window.FRAMEFOLIO_PROJECTS.filter(project => !project.concept);
  const grid = document.querySelector('#project-grid');
  const search = document.querySelector('#search');
  const sort = document.querySelector('#sort');
  const categoryDefinitions = [
    {name:'All work',slug:'all',label:'All'},
    {name:'Hero Sections',slug:'hero-sections',label:'Heroes'},
    {name:'Templates',slug:'templates',label:'Templates'},
    {name:'Websites',slug:'websites',label:'Websites'},
    {name:'3D Experiences',slug:'3d-experiences',label:'3D'}
  ].filter(item => item.name === 'All work' || projects.some(project => project.category === item.name));
  const categories = categoryDefinitions.map(item => item.name);
  const categorySlugs = categoryDefinitions.map(item => item.slug);
  const labels = categoryDefinitions.map(item => item.label);
  const captions = {
    aki: { tags: 'landscape · canvas', text: 'Autumn light, drifting leaves, and a quiet moment.' },
    grotto: { tags: 'water · interactive', text: 'A secluded cave with flowing water and ambient sound.' },
    skardu: { tags: 'mountains · atmosphere', text: 'Rose-tinted peaks, layered scenery, and changing light.' },
    arcade: { tags: 'pixel · motion', text: 'Forest-green pixels and a living, animated backdrop.' },
    kharpocho: { tags: '3D · exploration', text: 'Orbit the fort, follow the ridge, or take a free flight.' },
    raah: { tags: 'menswear · fitting room', text: 'A floating garment arc, model transitions, and a glass sidebar.' },
    mehr: { tags: 'fashion · runway', text: 'Six receding looks with a synchronized product sidebar.' },
    offcut: { tags: 'streetwear · 3D rail', text: 'Ten garments on a chrome rail that swing forward in CSS 3D.' },
    'try-the-look': { tags: 'runway · shoppable', text: 'Synchronized look panels, zoomable hotspots, and a styling bag.' },
    tarrow: { tags: 'workwear · lookbook', text: 'Six canvas workwear looks with depth transitions and piece panels.' },
    butterly: { tags: '3D · product tin', text: 'A spinning 3D butter-cookie tin with live customization and turntable controls.' }
  };
  const kindOf = name => ({'Hero Sections':'hero','Templates':'template','3D Experiences':'3d','Websites':'web'}[name] || 'other');
  const header = document.querySelector('.pixel-header');
  window.addEventListener('scroll', () => header?.classList.toggle('is-scrolled', scrollY > 15), { passive: true });
  const escape = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[character]));
  let category = 'All work';
  let previewMode = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'still' : 'live';
  let toastTimer;
  let expandObserver;

  categories.forEach((name, index) => {
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'template-filter'; button.dataset.category = name;
    button.setAttribute('aria-label', `Show ${name}`); button.setAttribute('aria-pressed', 'false');
    const count = name === 'All work' ? projects.length : projects.filter(project => project.category === name).length;
    button.innerHTML = `${labels[index]}<span>${String(count).padStart(2, '0')}</span>`;
    document.querySelector('#filters').append(button);
  });

  function setPreviewMode(mode) {
    previewMode = mode;
    document.querySelectorAll('button[data-preview-mode]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.previewMode === mode)));
    document.documentElement.dataset.previewMode = mode;
    window.FramefolioPreviews?.setAutoplay(mode === 'live');
  }

  function readURL() {
    const parameters = new URLSearchParams(location.search);
    category = categories[Math.max(categorySlugs.indexOf(parameters.get('category')), 0)];
    search.value = parameters.get('q') || '';
    sort.value = ['az', 'za'].includes(parameters.get('sort')) ? parameters.get('sort') : 'curated';
  }

  function writeURL(push = false) {
    const url = new URL(location.href);
    category === 'All work' ? url.searchParams.delete('category') : url.searchParams.set('category', categorySlugs[categories.indexOf(category)]);
    search.value.trim() ? url.searchParams.set('q', search.value.trim()) : url.searchParams.delete('q');
    sort.value === 'curated' ? url.searchParams.delete('sort') : url.searchParams.set('sort', sort.value);
    url.hash = '';
    if (url.href !== location.href) history[push ? 'pushState' : 'replaceState']({}, '', url);
  }

  function render() {
    const query = search.value.trim().toLowerCase();
    const eligible = projects.filter(project => category === 'All work' || project.category === category);
    const exact = query ? eligible.filter(project => [project.slug, project.title, ...(project.searchTerms || [])].some(value => value.toLowerCase() === query)) : [];
    const results = exact.length ? exact : eligible.filter(project => [project.title, project.category, project.description, ...project.tools, ...(project.searchTerms || [])].join(' ').toLowerCase().includes(query));
    if (sort.value === 'az') results.sort((a, b) => a.title.localeCompare(b.title));
    if (sort.value === 'za') results.sort((a, b) => b.title.localeCompare(a.title));
    document.querySelectorAll('[data-category]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
    document.querySelector('#result-count').textContent = `${String(results.length).padStart(2, '0')} ${results.length === 1 ? 'template' : 'templates'}${query ? ` matching “${search.value.trim()}”` : ''}`;
    document.querySelector('#reset-filters').hidden = category === 'All work' && !query && sort.value === 'curated';
    document.querySelector('#empty-state').hidden = results.length !== 0;
    expandObserver?.disconnect();
    grid.replaceChildren(...results.map(project => {
      const article = document.createElement('article');
      const caption = captions[project.slug];
      article.className = 'project-card'; article.id = project.slug; article.dataset.projectSlug = project.slug; article.dataset.testid = 'project-card';
      article.innerHTML = `<div class="live-preview" data-live-preview="${escape(project.destinationUrl)}" data-preview-title="${escape(project.title)}" data-preview-image="assets/previews/${escape(project.slug)}.webp" data-preview-width="1440" data-preview-height="900" data-preview-open="true"></div><div class="template-caption"><h2>${escape(project.title)}</h2><span class="template-kind" data-kind="${escape(kindOf(project.category))}">${escape(({hero:'Hero',template:'Template','3d':'3D',web:'Website'})[kindOf(project.category)] || project.category)}</span></div><p class="template-tags">${escape(caption.tags)}</p><div class="template-detail"><p>${escape(caption.text)}</p><div class="template-actions"><a class="template-open-link" href="${escape(project.destinationUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escape(project.title)} in a new tab">Open ↗</a><button type="button" data-copy-project="${escape(project.slug)}" aria-label="Copy ${escape(project.title)} project link">Copy link</button></div></div>`;
      return article;
    }));
    window.FramefolioPreviews?.refresh();
    setPreviewMode(previewMode);
    expandObserver = new MutationObserver(records => {
      records.forEach(record => {
        const preview = record.target;
        preview.closest('.project-card')?.classList.toggle('is-expanded', preview.classList.contains('is-expanded'));
      });
    });
    grid.querySelectorAll('.live-preview').forEach(preview => expandObserver.observe(preview, { attributes: true, attributeFilter: ['class'] }));
  }

  function reset(push = false) { category = 'All work'; search.value = ''; sort.value = 'curated'; writeURL(push); render(); }

  document.addEventListener('click', async event => {
    const filter = event.target.closest('[data-category]');
    if (filter) { category = filter.dataset.category; writeURL(true); render(); }
    const mode = event.target.closest('button[data-preview-mode]');
    if (mode) setPreviewMode(mode.dataset.previewMode);
    if (event.target.closest('.lp-play,.lp-retry,.lp-viewport,.lp-restart') && previewMode === 'still') setPreviewMode('live');
    const copy = event.target.closest('[data-copy-project]');
    if (copy) {
      const link = new URL(`templates.html#${copy.dataset.copyProject}`, location.href).href;
      let message;
      try { await navigator.clipboard.writeText(link); message = 'Template link copied.'; }
      catch { message = 'Copy this page’s address to share the gallery.'; }
      const toast = document.querySelector('#toast'); toast.textContent = message; toast.classList.add('visible'); clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('visible'), 2600);
    }
  });
  search.addEventListener('input', () => { writeURL(); render(); });
  sort.addEventListener('change', () => { writeURL(); render(); });
  document.querySelector('#reset-filters').addEventListener('click', () => reset(true));
  document.querySelector('#reset-search').addEventListener('click', () => { reset(true); search.focus(); });
  window.addEventListener('popstate', () => { readURL(); render(); });
  document.addEventListener('keydown', event => {
    const editing = document.activeElement.matches('input,textarea,select,[contenteditable="true"]');
    if (event.key === '/' && !editing && !event.ctrlKey && !event.metaKey && !event.altKey) { event.preventDefault(); search.focus(); }
    if (event.key === 'Escape' && document.activeElement === search) { search.value = ''; writeURL(); render(); search.blur(); }
  });
  readURL(); render();
  if (location.hash) requestAnimationFrame(() => document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView());
})();
