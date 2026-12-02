import SectionHead from './SectionHead'
import Reveal from './Reveal'
import { vibe, sections } from '../data/profile'

export default function VibeCoding() {
  const lines = String(vibe.title || '').split('\n')
  const head = lines[0] || ''
  const line2 = lines[1] || ''
  const em = vibe.titleEm || ''
  const idx = em ? line2.indexOf(em) : -1
  const before = idx >= 0 ? line2.slice(0, idx) : line2
  const after = idx >= 0 ? line2.slice(idx + em.length) : ''

  return (
    <section className="section" id="vibecoding">
      <div className="shell">
        <SectionHead
          index="04"
          title={sections.vibecoding.title}
          en={sections.vibecoding.en}
          note={sections.vibecoding.note}
        />

        <Reveal as="h2" className="vibe-title">
          {head}
          <br />
          {before}
          {idx >= 0 ? <em>{em}</em> : null}
          {after}
        </Reveal>

        <Reveal as="p" className="vibe-note" delay={80}>
          {vibe.note}
        </Reveal>

        <div className="vibe-grid">
          {vibe.items.map((item, i) => (
            <Reveal className="vibe-item" key={item.no} delay={120 + i * 70}>
              <span className="vibe-no">{item.no}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
