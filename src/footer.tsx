import * as React from 'react';
import {createRoot} from 'react-dom/client';
import MurmurationWordmark from '@/components/ui/murmuration-wordmark';

function FooterFlock() {
  const [theme, setTheme] = React.useState(document.documentElement.dataset.theme || 'light');
  const [paused, setPaused] = React.useState(false);
  const [ready, setReady] = React.useState(false);
  const [reduced, setReduced] = React.useState(matchMedia('(prefers-reduced-motion: reduce)').matches);
  React.useEffect(() => {
    const observer = new MutationObserver(() => setTheme(document.documentElement.dataset.theme || 'light'));
    observer.observe(document.documentElement, {attributes:true, attributeFilter:['data-theme']});
    const host = document.getElementById('murmuration-footer');
    const refreshReady = () => setReady(host?.querySelector('.mmw-root')?.getAttribute('data-ready') === 'true');
    const rendererObserver = new MutationObserver(refreshReady);
    if (host) rendererObserver.observe(host, {subtree:true, attributes:true, attributeFilter:['data-ready']});
    refreshReady();
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const changed = () => setReduced(media.matches);
    media.addEventListener('change', changed);
    const button = document.getElementById('flock-toggle') as HTMLButtonElement | null;
    const toggle = () => setPaused(value => !value);
    button?.addEventListener('click', toggle);
    return () => {observer.disconnect();rendererObserver.disconnect();media.removeEventListener('change',changed);button?.removeEventListener('click',toggle);};
  }, []);
  React.useEffect(() => {
    const button = document.getElementById('flock-toggle') as HTMLButtonElement | null;
    if (!button) return;
    button.disabled = reduced || !ready;
    button.textContent = !ready ? 'Still wordmark' : reduced ? 'Still view · reduced motion' : paused ? 'Play the flock' : 'Pause the flock';
    button.setAttribute('aria-label', !ready ? 'Static wordmark' : reduced ? 'Animation disabled by your reduced-motion preference' : paused ? 'Play flock animation' : 'Pause flock animation');
    button.setAttribute('aria-pressed', String(paused || reduced));
  }, [paused, reduced, ready]);
  const palette = theme === 'dark'
    ? {skyTop:'#191815', skyLow:'#4c3022', sun:'#92512e', ink:'#f0e4d2'}
    : {skyTop:'#e8dfcf', skyLow:'#d6b58d', sun:'#f4ddb4', ink:'#31271e'};
  return <div className="w-full"><MurmurationWordmark word="Framefolio" birds={4800} preset={theme === 'dark' ? 'night' : 'paper'} palette={palette} height="clamp(300px, 34vw, 480px)" fontFamily={'"DM Sans", Arial, sans-serif'} flyFor={4.5} holdFor={4.2} paused={paused} /></div>;
}

const host = document.getElementById('murmuration-footer');
if (host) createRoot(host).render(<FooterFlock />);
