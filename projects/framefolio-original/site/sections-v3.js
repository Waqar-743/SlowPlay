(() => {
  const projects = window.FRAMEFOLIO_PROJECTS;
  const find = slug => projects.find(project => project.slug === slug);
  const url = project => project.destinationUrl || `project.html?project=${encodeURIComponent(project.slug)}`;
  const spotlight = [
    {slug:'forma', note:'An exercise in considered space, warm materials, and an unhurried first impression.'},
    {slug:'orbit', note:'Expressive typography meets orbital forms. A study in making the first screen feel alive.'},
    {slug:'pebble', note:'Soft shapes and tactile materials turn a small idea into a character with its own point of view.'}
  ];
  const tabs = [...document.querySelectorAll('[data-spotlight]')];
  function showSpotlight(index) {
    const item = spotlight[index], project = find(item.slug); if (!project) return;
    tabs.forEach((button, i) => {button.setAttribute('aria-selected', String(i === index));button.tabIndex = i === index ? 0 : -1;});
    document.querySelector('#spotlight-panel').setAttribute('aria-labelledby', tabs[index].id);
    const image = document.querySelector('#spotlight-image'); image.src = project.thumbnail; image.alt = `${project.title} — ${project.description}`;
    document.querySelector('#spotlight-project-title').textContent = project.title;
    document.querySelector('#spotlight-type').textContent = project.category.toUpperCase() + (project.concept ? ' / SAMPLE CONCEPT' : '');
    document.querySelector('#spotlight-description').textContent = project.description;
    document.querySelector('#spotlight-note').textContent = item.note;
    const tools = document.querySelector('#spotlight-tools'); tools.replaceChildren(...project.tools.map(tool => {const tag = document.createElement('span');tag.textContent = tool;return tag;}));
    document.querySelector('#spotlight-link').href = url(project);
    const imageLink = document.querySelector('#spotlight-image-link'); imageLink.href = url(project);imageLink.setAttribute('aria-label', `Open ${project.title} in a new tab`);
  }
  tabs.forEach((button,index) => {
    button.addEventListener('click', () => showSpotlight(index));
    button.addEventListener('keydown', event => {
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();showSpotlight(next);tabs[next].focus();
    });
  });
  const styles = {
    editorial: {slug:'folio',brand:'THE QUIET FOLIO',kicker:'A CONSIDERED FIRST IMPRESSION',headline:['Let the work','say something.'],description:'A little structure. A lot of room for your own point of view.',note:'Editorial · Warm paper, expressive serif type, and a quiet pace.'},
    statement: {slug:'archive',brand:'ARCHIVE / STUDIO',kicker:'A FIRST SCREEN WITH SOMETHING TO SAY',headline:['MAKE. THEN','MAKE IT MATTER.'],description:'Large type. A single warm accent. A clear point of view.',note:'Statement · Bold type, burnt orange, and a confident first impression.'},
    minimal: {slug:'mono',brand:'MONO / STUDIO',kicker:'INDEPENDENT DESIGN & DIRECTION',headline:['Less noise.','More intention.'],description:'A warm, minimal introduction with room to breathe.',note:'Minimal · Charcoal, careful spacing, and considered contrast.'}
  };
  document.querySelectorAll('[data-lab-style]').forEach(button => button.addEventListener('click', () => {
    const key = button.dataset.labStyle, style = styles[key], project = find(style.slug); if (!project) return;
    document.querySelectorAll('[data-lab-style]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    document.querySelector('#lab-preview').dataset.style = key;
    document.querySelector('#lab-brand').textContent = style.brand;document.querySelector('#lab-kicker').textContent = style.kicker;
    const title = document.querySelector('#lab-headline');const emphasis = document.createElement('em');emphasis.textContent = style.headline[1];title.replaceChildren(style.headline[0], document.createElement('br'), emphasis);
    document.querySelector('#lab-description').textContent = style.description;document.querySelector('#lab-style-description').textContent = style.note;document.querySelector('#lab-link').href = url(project);
  }));
  showSpotlight(0);
})();
