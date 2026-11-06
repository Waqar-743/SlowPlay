(() => {
  const projects = window.FRAMEFOLIO_PROJECTS;
  const destinationFor = project => project.destinationUrl || `project.html?project=${encodeURIComponent(project.slug)}`;
  const slug = new URLSearchParams(location.search).get('project');
  const currentIndex = projects.findIndex(project => project.slug === slug);
  const container = document.querySelector('#preview-navigation');
  if (currentIndex < 0) { container.hidden = true; return; }
  const label = document.createElement('label');
  label.htmlFor = 'project-switcher'; label.textContent = 'Browse projects';
  const select = document.createElement('select');
  select.id = 'project-switcher';
  [...new Set(['Websites', 'Hero Sections', 'Templates', '3D Characters', '3D Experiences', ...projects.map(project => project.category)])].filter(category => projects.some(project => project.category === category)).forEach(category => {
    const group = document.createElement('optgroup'); group.label = category;
    projects.filter(project => project.category === category).forEach(project => {
      const option = document.createElement('option'); option.value = project.slug; option.textContent = project.title; option.selected = project.slug === slug; group.append(option);
    });
    select.append(group);
  });
  select.addEventListener('change', () => {
    const selectedProject = projects.find(project => project.slug === select.value);
    if (selectedProject) location.href = destinationFor(selectedProject);
  });
  const switcher = document.createElement('div'); switcher.className = 'project-switch'; switcher.append(label, select);
  const pagination = document.createElement('nav'); pagination.className = 'project-pagination'; pagination.setAttribute('aria-label', 'Previous and next project');
  function pageLink(index, text, rel) {
    const link = document.createElement('a'); link.textContent = text;
    if (index >= 0 && index < projects.length) { link.href = destinationFor(projects[index]); link.rel = rel; }
    else { link.setAttribute('aria-disabled', 'true'); }
    return link;
  }
  const position = document.createElement('span'); position.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`;
  pagination.append(pageLink(currentIndex - 1, '← Previous', 'prev'), position, pageLink(currentIndex + 1, 'Next →', 'next'));
  container.append(switcher, pagination);
})();
