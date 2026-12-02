import { internship, sections } from '../data/profile'
import Reveal from './Reveal'
import SectionHead from './SectionHead'

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="shell">
        <SectionHead
          index="02"
          title={sections.experience.title}
          en={sections.experience.en}
          note={sections.experience.note}
        />

        <Reveal className="exp-card">
          <aside className="exp-aside">
            <span className="mono">INTERNSHIP — 01</span>
            <h3 className="exp-company">
              <img className="exp-logo" src="/assets/aopang-logo.png" alt="" loading="lazy" />
              {internship.company}
            </h3>
            <span className="exp-company-en">{internship.companyEn}</span>

            <p className="exp-role">{internship.role}</p>
            <div className="exp-period">
              <span>{internship.period}</span>
              <span>·</span>
              <span>{internship.location}</span>
            </div>

            <p className="exp-summary">{internship.summary}</p>

            {internship.proof ? (
              <a
                className="case-plan exp-proof"
                href={internship.proof.href}
                target="_blank"
                rel="noreferrer"
              >
                <span className="case-plan-tag">PDF</span>
                {internship.proof.label}
                <i>↗</i>
              </a>
            ) : null}
          </aside>

          <div className="exp-list">
            {internship.items.map((item) => (
              <div className="exp-item" key={item.no}>
                <span className="exp-item-no">{item.no}</span>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.body}</p>
                </div>
                <span className="exp-item-metric">{item.metric}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
