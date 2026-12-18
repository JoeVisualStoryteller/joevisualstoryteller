import { projects } from '../data/projects'

export default function ProjectGallery() {
  return (
    <div id="home" className="gallery section--blueprint" tabIndex={-1}>
      <div className="shell">
        <header className="section-heading">
          <a className="text-link" href={import.meta.env.BASE_URL}>← Back to portfolio</a>
          <h1>Codex projects</h1>
          <nav className="gallery__links" aria-label="Jump to project">
            {projects.map(({ id, title }) => (
              <a className="text-link" key={id} href={`#${id}`}>{title}</a>
            ))}
          </nav>
        </header>

        {projects.map(({ id, title, captures }, index) => (
          <section className="case-card" key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-title`}>
            <p className="eyebrow">Project 0{index + 1}</p>
            <h2 id={`${id}-title`}>{title}</h2>
            {captures.map(({ src, width, height, label, alt, caption }, position) => (
              <figure key={src}>
                <figcaption>
                  <p className="eyebrow">{position === 0 ? 'Featured' : 'Supplementary'}</p>
                  <h3>{label}</h3>
                  <p className="section-heading__intro">{caption}</p>
                  <a className="text-link" href={src} aria-label={`View full size — ${label}`}>
                    View full size
                  </a>
                </figcaption>
                <img src={src} width={width} height={height} alt={alt} loading="lazy" />
              </figure>
            ))}
          </section>
        ))}

        <a className="text-link" href={`${import.meta.env.BASE_URL}#work`}>← Back to selected work</a>
      </div>
    </div>
  )
}
