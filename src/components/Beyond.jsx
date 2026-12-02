import { useEffect, useRef } from 'react'
import { beyond, beyondGallery, sections } from '../data/profile'
import Reveal from './Reveal'
import SectionHead from './SectionHead'

const SPIN = 0.0075 // 度 / 毫秒，约 8°/s，转一圈 48s

function RingGallery({ items }) {
  const ringRef = useRef(null)
  const itemRefs = useRef([])
  const angle = useRef(0)
  const paused = useRef(false)
  const step = 360 / items.length
  // 让卡片之间留出缝隙：半径 ≈ 半宽 / tan(π/n) × 1.22
  const radius = `calc(clamp(200px, 21vw, 300px) / 2 / ${Math.tan(Math.PI / items.length)} * 1.22)`

  useEffect(() => {
    const ring = ringRef.current
    if (!ring) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let visible = true
    let raf = 0
    let last = 0

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
      },
      { threshold: 0.05 },
    )
    observer.observe(ring)

    const paint = () => {
      ring.style.transform = `rotateY(${angle.current}deg)`
      itemRefs.current.forEach((el, i) => {
        if (!el) return
        const rel = (((i * step + angle.current) % 360) + 360) % 360
        const distance = Math.abs(rel > 180 ? 360 - rel : rel)
        el.style.opacity = String(Math.max(0.42, 1 - distance / 210))
        el.classList.toggle('is-front', distance < 18)
      })
    }

    const tick = (time) => {
      const delta = last ? Math.min(48, time - last) : 16
      last = time
      if (!paused.current && visible && !reduce && !document.hidden) {
        angle.current += delta * SPIN
        paint()
      }
      raf = requestAnimationFrame(tick)
    }

    paint()
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [step])

  return (
    <div
      className="ring-gallery"
      onPointerEnter={() => {
        paused.current = true
      }}
      onPointerLeave={() => {
        paused.current = false
      }}
      onFocusCapture={() => {
        paused.current = true
      }}
      onBlurCapture={() => {
        paused.current = false
      }}
    >
      <div className="ring" ref={ringRef}>
        {items.map((photo, i) => (
          <figure
            className="ring-item"
            key={`${photo.src}-${i}`}
            ref={(el) => {
              itemRefs.current[i] = el
            }}
            style={{
              '--angle': `${i * step}deg`,
              '--radius': radius,
            }}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              draggable="false"
              onLoad={(e) => {
                const img = e.currentTarget
                const card = img.closest('.ring-item')
                if (!card || !img.naturalHeight) return
                card.style.setProperty('--ar', (img.naturalWidth / img.naturalHeight).toFixed(3))
              }}
            />
            <figcaption>
              <span>{photo.caption}</span>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}

export default function Beyond() {
  return (
    <section className="section" id="beyond">
      <div className="shell">
        <SectionHead
          index="04"
          title={sections.beyond.title}
          en={sections.beyond.en}
          note={sections.beyond.note}
        />

        <Reveal as="p" className="beyond-statement">
          产品之外，我最喜欢的是播音主持。作为校艺术团播音主持中心负责人，我主持、参演过 30 余场文艺活动，
          <span>也在后台把流程、人员和突发状况一件件理顺；</span>
          同时负责部门 QQ 号与公众号的内容运营。
        </Reveal>

        <Reveal className="beyond-gallery" delay={80}>
          <div className="beyond-gallery-head">
            <span className="mono">2023 — 2025 · 校艺术团演出记录</span>
            <span className="mono">HOVER TO PAUSE / 悬停暂停</span>
          </div>

          <RingGallery items={[...beyondGallery, ...beyondGallery]} />
        </Reveal>

        <div className="beyond-grid">
          {beyond.map((item, i) => (
            <Reveal className="beyond-item" key={item.title} delay={i * 80}>
              <span className="beyond-index">{item.index}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <span className="beyond-stat">{item.stat}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
