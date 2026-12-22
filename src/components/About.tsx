import { aboutContent, careerData } from '../data/content'

export default function About() {
  return (
    <section id="about" className="section section--black">
      <div className="shell">
        <div className="section-heading section-heading--split">
          <p className="eyebrow">{aboutContent.eyebrow}</p>
          <h2>{aboutContent.title}</h2>
        </div>

        <div className="signal-layout">
          <div className="signal-copy">
            {aboutContent.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="scope-panel">
            <p className="scope-panel__label">{aboutContent.scopeLabel}</p>
            <ul>
              {aboutContent.scope.map((item) => (
                <li key={item}><span aria-hidden="true">+</span>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="career-block">
          <div className="career-block__heading">
            <p className="eyebrow">Career path</p>
            <p>From mission-critical systems to company-wide operations and applied AI.</p>
          </div>
          <div className="career-list">
            {careerData.map((entry) => (
              <div className="career-item" key={`${entry.company}-${entry.role}`}>
                <span className="career-item__period">{entry.period}</span>
                <div>
                  <h3>{entry.role}</h3>
                  <p>{entry.company} <span>·</span> {entry.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
