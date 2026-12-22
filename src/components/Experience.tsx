import { caseStudies, projectsUrl } from '../data/content'

export default function Experience() {
  return (
    <section id="work" tabIndex={-1} className="section section--ink">
      <div className="shell">
        <div className="section-heading section-heading--work">
          <p className="eyebrow">01 / Case studies</p>
          <h2>Selected work</h2>
          <p className="section-heading__intro">
            <a className="text-link" href={projectsUrl}>Explore Codex projects <span aria-hidden="true">→</span></a>
          </p>
        </div>

        <div className="case-grid">
          {caseStudies.map((study, index) => (
            <article className="case-card" key={study.id} id={study.id} tabIndex={-1} aria-labelledby={`${study.id}-title`}>
              <div className="case-card__top">
                <span>0{index + 1}</span>
                <a className="text-link" href={`#${study.id}`} aria-label={`Case link for ${study.title}`}>
                  Case link <span aria-hidden="true">#</span>
                </a>
              </div>
              <h3 id={`${study.id}-title`}>{study.title}</h3>
              <dl>
                <dt>Problem</dt>
                <dd>{study.problem}</dd>
                <dt>Decisions</dt>
                <dd>{study.decisions}</dd>
                <dt>Result</dt>
                <dd>{study.result}</dd>
              </dl>
              <div className="tag-list">
                {study.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
