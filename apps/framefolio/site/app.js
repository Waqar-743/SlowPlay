(() => {
  'use strict';
  const projects = window.FRAMEFOLIO_PROJECTS;
  const categories = ['All work', 'Websites', 'Hero Sections', 'Templates', '3D Characters', '3D Experiences'];
  const categorySlugs = ['all', 'websites', 'hero-sections', 'templates', '3d-characters', '3d-experiences'];
  const grid = document.querySelector('#project-grid');
  const search = document.querySelector('#search');
  const sort = document.querySelector('#sort');
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12"/></svg>';
  const escape = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[character]));
  let category = 'All work';
  let layout = 'grid';
  try { if (localStorage.getItem('framefolio-layout') === 'list') layout = 'list'; } catch {}

  function projectURL(project) {
    return project.destinationUrl || `project.html?project=${encodeURIComponent(project.slug)}`;
  }
  function countFor(name) {
    return name === 'All work' ? projects.length : projects.filter(project => project.category === name).length;
  }
  function categoryButton(name, className) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.dataset.category = name;
    button.setAttribute('aria-label', `Show ${name}`);
    button.setAttribute('aria-pressed', 'false');
    button.innerHTML = `${name === 'All work' && className === 'category-button' ? '<svg aria-hidden="true"><use href="#icon-grid"/></svg>' : ''}${escape(name)}<span class="category-count" aria-hidden="true">${String(countFor(name)).padStart(2, '0')}</span>`;
    return button;
  }

  const navigation = document.querySelector('#category-navigation');
  const mobileFilters = document.querySelector('#filters');
  categories.forEach(name => {
    mobileFilters.append(categoryButton(name, 'filter'));
    if (name === 'All work') { navigation.append(categoryButton(name, 'category-button')); return; }
    const group = document.createElement('div');
    group.className = 'directory-group';
    group.append(categoryButton(name, 'category-button'));
    const list = document.createElement('ul');
    list.className = 'directory-projects';
    projects.filter(project => project.category === name).forEach(project => {
      const item = document.createElement('li');
      item.innerHTML = `<a href="${escape(projectURL(project))}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escape(project.title)} in a new tab">${escape(project.title)}${arrow}</a>`;
      list.append(item);
    });
    group.append(list);
    navigation.append(group);
  });
  const mobileDirectory = document.querySelector('#mobile-project-links');
  projects.forEach(project => {
    const link = document.createElement('a');
    link.href = projectURL(project);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', `Open ${project.title} in a new tab`);
    link.innerHTML = `${escape(project.title)}<span>${escape(project.category)} ↗</span>`;
    mobileDirectory.append(link);
  });
  document.querySelectorAll('[data-project-count]').forEach(element => { element.textContent = String(projects.length).padStart(2, '0'); });
  document.querySelectorAll('[data-sample-count]').forEach(element => { element.textContent = String(projects.filter(project => project.concept).length); });
  document.querySelectorAll('[data-live-count]').forEach(element => { element.textContent = String(projects.filter(project => !project.concept).length); });
  document.querySelectorAll('[data-category-link]').forEach(link => {
    const index = categories.indexOf(link.dataset.categoryLink);
    if (index >= 0) link.href = `?category=${categorySlugs[index]}#collection`;
  });

  function readURL() {
    const params = new URLSearchParams(location.search);
    const index = categorySlugs.indexOf(params.get('category'));
    category = index >= 0 ? categories[index] : 'All work';
    search.value = params.get('q') || '';
    sort.value = ['az', 'za'].includes(params.get('sort')) ? params.get('sort') : 'curated';
  }
  function writeURL(push = false) {
    const url = new URL(location.href);
    if (category === 'All work') url.searchParams.delete('category');
    else url.searchParams.set('category', categorySlugs[categories.indexOf(category)]);
    if (search.value.trim()) url.searchParams.set('q', search.value.trim());
    else url.searchParams.delete('q');
    if (sort.value !== 'curated') url.searchParams.set('sort', sort.value);
    else url.searchParams.delete('sort');
    if (url.href !== location.href) history[push ? 'pushState' : 'replaceState']({}, '', url);
  }
  function render() {
    const query = search.value.trim().toLowerCase();
    const results = projects.filter(project =>
      (category === 'All work' || project.category === category) &&
      [project.title, project.description, project.category, ...project.tools].join(' ').toLowerCase().includes(query)
    );
    if (sort.value === 'az') results.sort((a, b) => a.title.localeCompare(b.title));
    if (sort.value === 'za') results.sort((a, b) => b.title.localeCompare(a.title));
    grid.classList.toggle('is-list', layout === 'list');
    document.querySelector('#grid-view').setAttribute('aria-pressed', String(layout === 'grid'));
    document.querySelector('#list-view').setAttribute('aria-pressed', String(layout === 'list'));
    document.querySelectorAll('[data-category]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
    document.querySelector('#active-category').textContent = category;
    document.querySelector('#clear-search').hidden = !search.value;
    document.querySelector('#reset-filters').hidden = category === 'All work' && !query && sort.value === 'curated';
    document.querySelector('#empty-state').hidden = results.length !== 0;
    document.querySelector('#result-count').textContent = `${results.length} ${results.length === 1 ? 'project' : 'projects'}${query ? ` matching “${search.value.trim()}”` : ''}`;
    grid.replaceChildren();
    results.forEach((project, index) => {
      const article = document.createElement('article');
      article.className = 'project-card';
      article.dataset.projectSlug = project.slug;
      article.dataset.testid = 'project-card';
      article.style.animationDelay = `${Math.min(index * 30, 150)}ms`;
      const number = String(projects.indexOf(project) + 1).padStart(2, '0');
      article.innerHTML = `<a href="${escape(projectURL(project))}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escape(project.title)} in a new tab">
        <div class="project-preview"><img src="${escape(project.thumbnail)}" alt="${escape(project.title)} — ${escape(project.description)}" width="1200" height="900" loading="lazy" decoding="async"><span class="project-number">${number}${project.concept ? ' / CONCEPT' : ''}</span><span class="open-project">Open project ${arrow}</span></div>
        <div class="project-caption"><div><h3 class="project-title">${escape(project.title)}${project.concept ? '<span class="sample-label">Sample</span>' : ''}</h3><p class="project-summary">${escape(project.description)}</p></div><span class="project-category">${escape(project.category)}</span></div>
      </a>`;
      grid.append(article);
    });
  }
  function reset() {
    category = 'All work'; search.value = ''; sort.value = 'curated';
    writeURL(); render();
  }
  document.addEventListener('click', event => {
    const filter = event.target.closest('[data-category]');
    if (filter) { category = filter.dataset.category; writeURL(true); render(); }
    const link = event.target.closest('[data-category-link]');
    if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && event.button === 0) {
      event.preventDefault();
      category = link.dataset.categoryLink; search.value = ''; sort.value = 'curated';
      writeURL(true); render();
      history.replaceState({}, '', location.pathname + location.search + '#collection');
      document.querySelector('#collection').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    }
  });
  search.addEventListener('input', () => { writeURL(); render(); });
  sort.addEventListener('change', () => { writeURL(); render(); });
  document.querySelector('#clear-search').addEventListener('click', () => { search.value = ''; writeURL(); render(); search.focus(); });
  document.querySelector('#reset-filters').addEventListener('click', reset);
  document.querySelector('#reset-search').addEventListener('click', () => { reset(); search.focus(); });
  ['grid', 'list'].forEach(value => document.querySelector(`#${value}-view`).addEventListener('click', () => {
    layout = value; try { localStorage.setItem('framefolio-layout', layout); } catch {} render();
  }));
  window.addEventListener('popstate', () => { readURL(); render(); });

  const menuToggle = document.querySelector('#menu-toggle');
  const mainNav = document.querySelector('#main-nav');
  function closeMenu() {
    mainNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    mainNav.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  mainNav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });
  document.addEventListener('keydown', event => {
    const editing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName) || document.activeElement.isContentEditable;
    if (event.key === '/' && !editing && !event.metaKey && !event.ctrlKey && !event.altKey) { event.preventDefault(); search.focus(); }
    if (event.key === 'Escape' && document.activeElement === search) { search.value = ''; writeURL(); render(); search.blur(); }
    if (event.key === 'Escape' && mainNav.classList.contains('is-open')) { closeMenu(); menuToggle.focus(); }
  });
  const sections = ['collection', 'playground', 'about'].map(id => document.getElementById(id));
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
    if (!visible) return;
    document.querySelectorAll('[data-section-link]').forEach(link => {
      if (link.dataset.sectionLink === visible.target.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-100px 0px -40% 0px', threshold: 0 });
  sections.forEach(section => observer.observe(section));
  readURL(); render();
})();
