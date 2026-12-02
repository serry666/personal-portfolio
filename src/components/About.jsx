import { profile, education, aboutFacts, strengths, skills, certificates, sections } from '../data/profile'
import Reveal from './Reveal'
import SectionHead from './SectionHead'

export default function About() {
  return (
    <>
      {/* 01 · 基本信息 */}
      <section className="section" id="about">
        <div className="shell">
          <SectionHead
            index="01"
            title={sections.about.title}
            en={sections.about.en}
            note={sections.about.note}
          />

          <Reveal className="about-top" delay={40}>
            <div className="portrait">
              <div className="portrait-frame portrait-corners">
                <span className="portrait-halo" aria-hidden="true" />
                <img src="/assets/portrait.webp" alt="符善玮的个人照片" />
                <div className="portrait-tag">
                  <span>PORTRAIT — 2026</span>
                  <span>FU / SW</span>
                </div>
              </div>
            </div>

            <div className="about-intro">
              <p className="about-lead">
                {profile.aboutLeadBefore}
              <em>{profile.aboutLeadEm}</em>
              {profile.aboutLeadAfter}
              </p>

              <div className="about-body">
                <p>{profile.intro}</p>
                <p>{profile.intro2}</p>
              </div>

              <div className="about-facts">
                {aboutFacts.map((fact) => (
                  <div className="fact" key={fact.label}>
                    <span className="fact-label">{fact.label}</span>
                    <span className="fact-value">
                      {fact.value}
                      <i>{fact.unit}</i>
                    </span>
                    <span className="fact-note">{fact.note}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 01 · 学习坐标 */}
      <section className="section" id="coordinates">
        <div className="shell">
          <SectionHead
            index="01"
            title={sections.coordinates.title}
            en={sections.coordinates.en}
            note={sections.coordinates.note}
          />

          <div className="edu-cards">
            {education.map((edu) => (
              <Reveal as="article" className="edu-card" key={edu.id || edu.school}>
                <div className={`edu-card-media ${edu.photo ? '' : 'is-mark'}`}>
                  {edu.photo ? (
                    <img src={edu.photo} alt={`${edu.school}${edu.place}`} loading="lazy" />
                  ) : (
                    <img className="edu-card-mark" src={edu.logo} alt={`${edu.school}校徽`} loading="lazy" />
                  )}
                  <span className="edu-card-index">{edu.index}</span>
                  <span className="edu-card-period">{edu.period}</span>
                </div>

                <div className="edu-card-body">
                  <div className="edu-card-badges">
                    <span className="edu-badge edu-badge--solid">{edu.degree}</span>
                    <span className="edu-badge">{edu.status}</span>
                    <span className="edu-badge edu-badge--tier">{edu.tier}</span>
                  </div>

                  <h3 className="edu-card-title">{edu.major}</h3>
                  <p className="edu-card-school">
                    {edu.school} · {edu.place}
                  </p>
                  <p className="edu-card-focus">{edu.focus}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 01 · 优势与工具 */}
      <section className="section" id="capability">
        <div className="shell">
          <SectionHead
            index="01"
            title={sections.capability.title}
            en={sections.capability.en}
            note={sections.capability.note}
          />

          <div className="strength-cards">
            {strengths.map((item, i) => (
              <Reveal className="strength-card" key={item.title} delay={i * 60}>
                <span className="strength-card-no">{String(i + 1).padStart(2, '0')}</span>
                <h4>{item.title}</h4>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </div>

          <div className="capability-chips">
            <div className="chips-row">
              <span className="capability-label">证书</span>
              {certificates.map((cert) => (
                <span className="chip" key={cert}>
                  {cert}
                </span>
              ))}
            </div>

            <div className="chips-row">
              <span className="capability-label">工具</span>
              {skills.map((skill) => (
                <span className="chip" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
