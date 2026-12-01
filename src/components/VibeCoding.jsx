import SectionHead from './SectionHead'
import Reveal from './Reveal'

const ITEMS = [
  {
    no: '01',
    title: '从真实问题出发',
    body: '先确认谁真的会遇到，为什么现有方案没有解决。',
  },
  {
    no: '02',
    title: '把产品判断写清楚',
    body: '定义核心矛盾、用户任务、边界与最小可用链路。',
  },
  {
    no: '03',
    title: '和 AI 一起做出 MVP',
    body: '让交互尽早可用，让判断尽早接受真实体验检验。',
  },
  {
    no: '04',
    title: '在使用中继续改',
    body: '不是生成一次就结束，而是复盘问题，重写方案，反复自洽。',
  },
]

export default function VibeCoding() {
  return (
    <section className="section" id="vibecoding">
      <div className="shell">
        <SectionHead
          index="04"
          title="AI 编程"
          en="VIBE CODING JOURNEY"
          note="我不把 Vibe Coding 当成「让 AI 帮我写代码」，而把它当作一种产品验证方式。"
        />

        <Reveal as="h2" className="vibe-title">
          AI 让想法，
          <br />
          更快拥有<em>可使用的形状</em>。
        </Reveal>

        <Reveal as="p" className="vibe-note" delay={80}>
          先把问题想清楚，再尽快做出真实交互，让判断继续往下走，而不是只停在 PRD 里。
        </Reveal>

        <div className="vibe-grid">
          {ITEMS.map((item, i) => (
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
