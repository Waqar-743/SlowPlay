import { useEffect, useState } from 'react'
import Icon from './components/Icon'
import PixelBackdrop from './components/PixelBackdrop'

export default function App() {
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [sceneVersion, setSceneVersion] = useState(0)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncPreference = event => setPaused(event.matches)
    preference.addEventListener('change', syncPreference)
    return () => preference.removeEventListener('change', syncPreference)
  }, [])

  function replayAtmosphere() {
    setSceneVersion(version => version + 1)
    setPaused(false)
  }

  return <main className="slowplay-hero-page">
    <section className="intro slowplay-hero" aria-labelledby="library-heading" data-paused={paused}>
      <PixelBackdrop key={sceneVersion} paused={paused}/>
      <div className="intro-copy">
        <p className="eyebrow"><span className="availability-dot"/> Pixel forest · A little escape</p>
        <h1 id="library-heading">A little play.<br/><span>A little escape.</span></h1>
        <p className="intro-lede">Step out of the everyday.<br/>A quiet forest. A softer moment. Your own pace.</p>
        <div className="intro-actions">
          <button className="button button-primary" type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)}><Icon name={paused ? 'play' : 'pause'} size={18}/>{paused ? 'Play atmosphere' : 'Pause atmosphere'}</button>
          <button className="button button-secondary" type="button" onClick={replayAtmosphere}><Icon name="restart" size={18}/>Replay atmosphere</button>
        </div>
      </div>
      <div className="intro-aside"><span className="hero-status"><Icon name="compass" size={20}/> A MOMENT OF STILLNESS</span><p>Step off the path.<br/>Take a breath. Stay a while.</p></div>
      <div className="hero-bottom"><span>TAKE YOUR TIME.</span><span>SLOWPLAY / PIXEL FOREST <Icon name="compass" size={14}/></span></div>
    </section>
  </main>
}
