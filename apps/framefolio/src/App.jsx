import { useEffect, useRef, useState } from 'react'

const base = import.meta.env.BASE_URL
const projects = [
  { slug: 'aki', title: 'AKI', subtitle: 'A moment apart', category: 'Landscapes', type: 'Living landscape', image: 'art/daylight.webp', alt: 'A samurai rests beneath a red maple, with Mount Fuji in the distance.', description: 'Autumn leaves, a passing breeze, and a quiet hillside. Stay a while. Change the light. Let the world fall quiet.', accent: 'rose', number: '01' },
  { slug: 'grotto', title: 'Grotto', subtitle: 'Find your quiet', category: 'Landscapes', type: 'Ambient escape', image: 'art/grotto.webp', alt: 'Soft daylight falls into a secluded grotto above still turquoise water.', description: 'Step into a hidden place of flowing water and layered soundscapes. Make a little room for focus.', accent: 'green', number: '02' },
  { slug: 'skardu', title: 'Skardu', subtitle: 'Into the mountains', category: 'Landscapes', type: 'Mountain interlude', image: 'hero/rose-landscape.webp', alt: 'A rose-tinted mountain landscape framed by trees.', description: 'A mountain view with room to breathe. Explore the light, the leaves, and the layers of the landscape.', accent: 'rose', number: '03' },
  { slug: 'arcade', title: 'SlowPlay Arcade', subtitle: 'One more round', category: 'Play', type: 'Interactive arcade', image: 'art/island-day.webp', alt: 'An illustrated island surrounded by blue coastal water.', description: 'Take Island Drift for a spin, or settle a best-of-five Rock Paper Scissors match. A small detour for your day.', accent: 'yellow', number: '04' },
  { slug: 'kharpocho', title: 'Kharpocho', subtitle: 'A different perspective', category: 'Explore', type: '3D explorer', image: 'presentation/01-complete-mountain.png', alt: 'A rendered mountain ridge and Kharpocho Fort.', description: 'Orbit the fort, follow the mountain ridge, and discover the landscape from a new angle.', accent: 'blue', number: '05' },
  { slug: 'framefolio-original', title: 'Framefolio Studio', subtitle: 'The original collection', category: 'Explore', type: 'Sample concept gallery', image: 'assets/og-cover.png', alt: 'The original Framefolio Studio collection of design studies.', description: 'Eight original sample concepts: websites, hero studies, portfolio layouts, and still character renders. Browse the gallery, try the Hero Lab, and explore each concept.', accent: 'yellow', number: '06' },
]
const collectionCount = String(projects.length).padStart(2, '0')
const categories = ['All projects', 'Landscapes', 'Play', 'Explore']

function Arrow({ diagonal = false }) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M4 12h15m-6-6 6 6-6 6'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" strokeLinejoin="miter" /></svg>
}

function ProjectCard({ project, index }) {
  const card = useRef(null)
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const element = card.current
    element.classList.add('is-waiting')
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        element.classList.remove('is-waiting')
        observer.disconnect()
      }
    }, { threshold: 0.08 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return <article ref={card} className={`project-card card-${project.slug}`} data-testid="project-card" style={{ '--index': index }}>
    <a className="project-image-link" href={`${base}projects/${project.slug}/`} aria-label={`Open ${project.title}`}>
      <div className="project-image-wrap">
        <img src={`${base}projects/${project.slug}/${project.image}`} alt={project.alt} loading={index < 2 ? 'eager' : 'lazy'} decoding="async" />
        <span className="image-number" aria-hidden="true">{project.number} / FRAMEFOLIO</span>
        <span className="image-open" aria-hidden="true"><Arrow diagonal /></span>
      </div>
    </a>
    <div className="project-info">
      <div className="project-meta"><span className={`project-tag tag-${project.accent}`}>{project.type}</span><span className="project-number">{project.number}</span></div>
      <div className="project-title-row"><h3><a href={`${base}projects/${project.slug}/`}>{project.title}</a></h3><span className="project-subtitle">{project.subtitle}</span></div>
      <p>{project.description}</p>
      <a className="project-cta" href={`${base}projects/${project.slug}/`} aria-label={`Explore ${project.title}`}>Step inside <Arrow /></a>
    </div>
  </article>
}

export default function App() {
  const [category, setCategory] = useState('All projects')
  const [query, setQuery] = useState('')
  const normalizedQuery = query.trim().toLocaleLowerCase()
  const filtered = projects.filter(project => (category === 'All projects' || project.category === category) && `${project.title} ${project.subtitle} ${project.type} ${project.description}`.toLocaleLowerCase().includes(normalizedQuery))
  const reset = () => { setCategory('All projects'); setQuery('') }

  return <>
    <style>{`@font-face{font-family:Frame Sans;src:url('${base}projects/aki/fonts/dm-sans.ttf') format('truetype');font-display:swap}@font-face{font-family:Frame Serif;src:url('${base}projects/aki/fonts/cormorant-regular.ttf') format('truetype');font-display:swap}@font-face{font-family:Frame Serif;src:url('${base}projects/aki/fonts/cormorant-italic.ttf') format('truetype');font-style:italic;font-display:swap}`}</style>
    <a className="skip-link" href="#collection">Skip to projects</a>
    <div className="page-shell">
      <header className="site-header">
        <a className="wordmark" href={base} aria-label="Framefolio home"><span className="frame-mark" aria-hidden="true"><i /></span>framefolio<span className="wordmark-period">.</span></a>
        <nav aria-label="Main navigation"><a href="#collection">The collection</a><a href="#about">About</a></nav>
        <span className="header-edition">A COLLECTION IN MOTION</span>
      </header>

      <main>
        <section className="intro" aria-labelledby="intro-title">
          <div className="intro-copy">
            <p className="eyebrow"><span className="small-rule" /> SMALL FRAMES, WHOLE WORLDS</p>
            <h1 id="intro-title">Some places are<br />worth <em>getting lost in.</em></h1>
            <p className="intro-description">Living landscapes, quiet corners, and little adventures.<br className="desktop-break" /> A collection of experiences made to be explored.</p>
            <a className="primary-link" href="#collection">Find your next escape <Arrow /></a>
          </div>
          <aside className="intro-note" aria-label="Collection overview">
            <span className="note-index">FIELD NOTES / 001</span>
            <div className="mini-frames" aria-hidden="true"><span /><span /><span /></div>
            <p>A change of scenery.<br />A moment of play.<br />A little more curiosity.</p>
            <span className="note-count">{collectionCount} EXPERIENCES TO DISCOVER</span>
          </aside>
        </section>

        <section id="collection" className="collection" aria-labelledby="collection-title">
          <div className="section-heading"><div><p className="eyebrow">THE COLLECTION</p><h2 id="collection-title">Pick a place. <em>Take your time.</em></h2></div><span className="collection-count" aria-hidden="true">01 — {collectionCount}</span></div>
          <div className="collection-tools">
            <div className="category-filters" role="group" aria-label="Filter projects">{categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}{item === 'All projects' && <span>{collectionCount}</span>}</button>)}</div>
            <div className="search-wrap"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.8"/><path d="m16 16 5 5" stroke="currentColor" strokeWidth="1.8"/></svg><label className="sr-only" htmlFor="project-search">Search projects</label><input id="project-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Find a project" autoComplete="off" /></div>
          </div>
          <p className="results-status sr-only" role="status" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'} shown{query ? ` for ${query}` : ''}.</p>
          {filtered.length ? <div className={`project-grid ${filtered.length < 3 ? 'filtered-grid' : ''}`}>{filtered.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div> : <div className="empty-state"><span className="empty-mark" aria-hidden="true">∅</span><h3>No frames found.</h3><p>Try a different word or explore the whole collection.</p><button type="button" className="primary-link" onClick={reset}>Show all projects <Arrow /></button></div>}
          {(category !== 'All projects' || query) && filtered.length > 0 && <button className="reset-filters" type="button" onClick={reset}>Clear filters and view all projects <span aria-hidden="true">↗</span></button>}
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div><p className="eyebrow">A NOTE ABOUT FRAMEFOLIO</p><h2 id="about-title">Made for the<br /><em>in-between moments.</em></h2></div>
          <div className="about-copy"><p>Not every visit needs a destination. Sometimes a new view, a quiet sound, or a quick game is enough.</p><p>Framefolio brings these small worlds together. Each has its own atmosphere and its own pace. Follow your curiosity, and see where it takes you.</p><a href="#collection" className="text-link">Back to the collection <Arrow /></a></div>
        </section>
      </main>

      <footer className="site-footer"><a className="wordmark footer-wordmark" href={base}>framefolio<span className="wordmark-period">.</span></a><p>A little pause. A different perspective.</p><a href="#intro-title">Back to top <span aria-hidden="true">↑</span></a></footer>
    </div>
  </>
}
