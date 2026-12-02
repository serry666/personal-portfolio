import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { projects, sections } from '../data/profile'
import Reveal from './Reveal'
import SectionHead from './SectionHead'

function DemoVideo({ demo }) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  const start = () => {
    const v = videoRef.current
    if (!v) return
    v.play()
  }

  // 滚出可视区域后自动暂停，避免「人已经走了视频还在响」
  useEffect(() => {
    const v = videoRef.current
    if (!v || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !v.paused) v.pause()
      },
      { threshold: 0, rootMargin: '-40px 0px -40px 0px' },
    )
    observer.observe(v)
    return () => observer.disconnect()
  }, [])

  return (
    <figure className={`case-video ${playing ? 'is-playing' : ''}`}>
      <video
        ref={videoRef}
        controls
        playsInline
        preload="metadata"
        poster={demo.poster}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      >
        <source src={demo.src} type="video/mp4" />
        你的浏览器暂不支持内嵌视频，可
        <a href={demo.src}>直接打开视频</a>。
      </video>

      {!playing ? (
        <button className="case-video-play" type="button" onClick={start}>
          <span className="case-video-play-icon" aria-hidden="true" />
          播放演示
        </button>
      ) : null}
    </figure>
  )
}


function ProjectCard({ project, delay, onOpen }) {
  return (
    <Reveal
      as="article"
      className="proj-card"
      delay={delay}
      data-project={project.id}
    >
      <button
        type="button"
        className="proj-card-hit"
        onClick={() => onOpen(project.id)}
        aria-haspopup="dialog"
      >
        <span className="sr-only">查看 {project.name} 详细介绍</span>
      </button>

      <div className="proj-card-media">
        <img src={project.cover || project.media[0].src} alt={project.media[0].alt} loading="lazy" />
        <span className="proj-card-year">{yearOf(project.period)}</span>
        <span className="proj-card-arrow" aria-hidden="true">
          ↗
        </span>
      </div>

      <div className="proj-card-body">
        <div className="proj-card-title">
          <h3>{project.name}</h3>
          <span className="proj-card-en">{project.nameEn}</span>
        </div>
        <p className="proj-card-text">{project.lede}</p>
        <div className="proj-card-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </Reveal>
  )
}

function ProjectModal({ project, onClose }) {
  const panelRef = useRef(null)
  const [zoom, setZoom] = useState(null)
  const [stripFast, setStripFast] = useState(false)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      // 先关大图，再关弹窗
      setZoom((z) => {
        if (z) return null
        onClose()
        return null
      })
    }
    document.addEventListener('keydown', onKey)

    const { overflow, paddingRight } = document.body.style
    const gap = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (gap > 0) document.body.style.paddingRight = `${gap}px`

    panelRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
    }
  }, [onClose])

  return createPortal(
    <div
      className="proj-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="proj-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="proj-modal-panel" ref={panelRef} tabIndex={-1}>
        <button className="proj-modal-close" type="button" onClick={onClose} aria-label="关闭">
          <span />
          <span />
        </button>

        <header className="proj-modal-head">
          <span className="proj-modal-index">{project.index}</span>
          {project.logo ? <img className="proj-modal-logo" src={project.logo} alt="" /> : null}
          <h2 id="proj-modal-title">{project.name}</h2>
          <span className="proj-modal-en">{project.nameEn}</span>
        </header>

        <p className="proj-modal-sub">{project.subtitle}</p>

        <div className="proj-modal-meta">
          <span>{project.role}</span>
          <span className="sep" />
          <span>{project.period}</span>
          {project.plan ? (
            <a className="case-plan" href={project.plan.href} target="_blank" rel="noreferrer">
              <span className="case-plan-tag">PDF</span>
              {project.plan.label}
              <i>↗</i>
            </a>
          ) : null}
          {project.deck ? (
            <a className="case-plan case-plan--deck" href={project.deck.href} target="_blank" rel="noreferrer">
              <span className="case-plan-tag">PPT</span>
              {project.deck.label}
              <i>↗</i>
            </a>
          ) : null}
        </div>

        <div
          className={`proj-strip ${stripFast ? "is-fast" : ""}`}
          aria-label="项目配图：移入左侧暂停，移入右侧加速"
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            setStripFast(e.clientX > r.left + r.width * 0.55)
          }}
          onMouseLeave={() => setStripFast(false)}
        >
          <div className="proj-strip-track">
            {[...project.media, ...project.media].map((media, i) => (
              <figure
                className="proj-strip-item"
                key={`${media.src}-${i}`}
                onClick={() => setZoom(media)}
                role="button"
                tabIndex={i < project.media.length ? 0 : -1}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setZoom(media)
                }}
              >
                <img
                  src={media.src}
                  alt={media.alt}
                  loading="lazy"
                  onLoad={(e) => {
                    const img = e.currentTarget
                    const item = img.closest('.proj-strip-item')
                    if (!item || !img.naturalHeight) return
                    item.style.setProperty('--ar', (img.naturalWidth / img.naturalHeight).toFixed(3))
                  }}
                />
                <figcaption>
                  <span>{media.caption}</span>
                  <i aria-hidden="true">＋</i>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <p className="proj-modal-lede">{project.lede}</p>

        <dl className="case-blocks proj-modal-blocks">
          {project.blocks.map((block) => (
            <div className="case-block" key={block.label}>
              <dt>{block.label}</dt>
              <dd>{block.body}</dd>
            </div>
          ))}
        </dl>

        <div className="proj-modal-foot">
          <div className="case-metrics">
            {project.metrics.map((metric) => (
              <div className="case-metric" key={metric.label}>
                <div className="case-metric-value">
                  {metric.value}
                  <i>{metric.unit}</i>
                </div>
                <span className="case-metric-label">{metric.label}</span>
              </div>
            ))}
          </div>
          <div className="case-tags">
            {project.tags.map((tag) => (
              <span className="case-tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        {project.demo ? (
          <div className="proj-modal-demo">
            <div className="proj-modal-demo-side">
              <span className="mono">DEMO / 产品演示</span>
              <h4>{project.demo.label || '真实操作录屏'}</h4>
              <p>{project.demo.note}</p>
              <span className="mono proj-modal-demo-meta">
                {project.demo.duration} · 点击播放，可全屏
              </span>
            </div>
            <DemoVideo demo={project.demo} />
          </div>
        ) : null}
      </div>

      {zoom
        ? createPortal(
            <div
              className="lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={zoom.alt}
              onClick={() => setZoom(null)}
            >
              <button className="lightbox-close" type="button" onClick={() => setZoom(null)} aria-label="关闭">
                <span />
                <span />
              </button>
              <img src={zoom.src} alt={zoom.alt} onClick={(e) => e.stopPropagation()} />
              <span className="lightbox-cap">{zoom.caption}</span>
            </div>,
            document.body,
          )
        : null}
    </div>,
    document.body,
  )
}


const yearOf = (period) => (period?.match(/\d{4}/g) || [])[0] || ''

function FileCard({ project, index, open, onOpen, onDetail }) {
  return (
    <article
      className={`file-card ${open ? 'is-open' : ''}`}
      style={{ '--i': index, '--cx': (index % 3) - 1, '--cy': index < 3 ? 0 : 1 }}
      aria-hidden={!open}
    >
      <div className="file-card-media">
        <img src={project.cover || project.media[0].src} alt={project.media[0].alt} loading="lazy" />
        <span className="file-card-no">LOOK 0{index + 1}</span>
      </div>

      <div className="file-card-body">
        <div className="file-card-head">
          <h3>{project.name}</h3>
          <span className="file-card-year">{yearOf(project.period)}</span>
        </div>
        <p className="file-card-sub">{project.subtitle}</p>
        <div className="file-card-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <button className="file-card-btn" type="button" onClick={() => onDetail(project.id)}>
          查看详情 <i>↗</i>
        </button>
      </div>
    </article>
  )
}

export default function Projects() {
  const [openId, setOpenId] = useState(null)
  const [folderOpen, setFolderOpen] = useState(false)
  const active = projects.find((p) => p.id === openId) || null

  return (
    <section className="section" id="projects">
      <div className="shell">
        <SectionHead
          index="03"
          title={sections.projects.title}
          en={sections.projects.en}
          note={sections.projects.note}
        />

        <div className={`folder ${folderOpen ? 'is-open' : ''}`}>
          <div className="folder-stage">
            {projects.map((project, i) => (
              <FileCard
                key={project.id}
                project={project}
                index={i}
                open={folderOpen}
                onDetail={setOpenId}
              />
            ))}
          </div>

          <button
            type="button"
            className="folder-cover"
            onClick={() => setFolderOpen(true)}
            aria-expanded={folderOpen}
          >
            <span className="folder-tab" />
            <span className="folder-cover-inner">
              <span className="folder-label mono">FILE 01 — PROJECT ARCHIVE</span>
              <span className="folder-title">项目档案</span>
              <span className="folder-meta mono">{projects.length} ITEMS · 2024 — 2026</span>
            </span>
            <span className="folder-clip" aria-hidden="true" />
            <span className="folder-open-hint mono">
              <i /> OPEN FILE
            </span>
          </button>
        </div>

        <button
          type="button"
          className={`folder-close mono ${folderOpen ? 'is-visible' : ''}`}
          onClick={() => setFolderOpen(false)}
        >
          <i /> CLOSE FILE
        </button>
      </div>

      {active ? <ProjectModal project={active} onClose={() => setOpenId(null)} /> : null}
    </section>
  )
}
