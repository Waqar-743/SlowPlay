/* Runs before styles load so a saved appearance is applied without a flash. */
(() => {
  const storageKey = 'framefolio-theme';
  const validModes = ['light', 'dark', 'system'];
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  let mode = 'system';
  try { const saved = localStorage.getItem(storageKey); if (validModes.includes(saved)) mode = saved; } catch {}

  function apply() {
    const theme = mode === 'system' ? (media.matches ? 'dark' : 'light') : mode;
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.themePreference = mode;
    const color = theme === 'dark' ? '#191815' : '#F3EFE7';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = color;
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      const label = `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`;
      button.setAttribute('aria-label', label);
      button.title = label;
    });
    document.querySelectorAll('[data-theme-select], #theme-select').forEach(select => { select.value = mode; });
  }
  function setMode(value) {
    if (!validModes.includes(value)) return;
    mode = value;
    try { localStorage.setItem(storageKey, mode); } catch {}
    apply();
  }
  apply();
  document.addEventListener('DOMContentLoaded', apply);
  document.addEventListener('click', event => {
    if (event.target.closest('[data-theme-toggle]')) setMode(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });
  document.addEventListener('change', event => {
    if (event.target.matches('[data-theme-select], #theme-select')) setMode(event.target.value);
  });
  media.addEventListener('change', () => { if (mode === 'system') apply(); });
  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) { mode = validModes.includes(event.newValue) ? event.newValue : 'system'; apply(); }
  });
})();
