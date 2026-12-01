import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

function formatClock() {
  return new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date())
}

export default function Hero() {
  const [clock, setClock] = useState(formatClock)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const total = profile.heroPhotos.length

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatClock()), 15000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % total)
    }, 4600)
    return () => window.clearInterval(timer)
  }, [paused, total])

  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <img className="hero-texture" src="/assets/hero-texture.webp" alt="" />
        <div className="hero-veil" />
        <div className="hero-grid" />
      </div>

      <div className="hero-inner shell">
        <div className="hero-top">
          <span className="mono">PORTFOLIO / 2026 — 2027</span>
          <span className="hero-clock mono" title="当前时间 · Asia/Shanghai">
            <i />
            成都 {clock}
          </span>
        </div>

        <div className="hero-main">
          <div className="hero-copy">
            <p className="hero-hi">
              <span className="wave" role="img" aria-label="挥手">
                👋
              </span>
              你好，我是 <b>符善玮</b> — 产品经理
            </p>

            <h1 className="hero-title">
              <span className="t-line t-line--solid">PRODUCT</span>
              <span className="t-line t-line--outline">MANAGER</span>
            </h1>

            <div className="hero-bottom">
              <p className="hero-lede">
                {profile.heroLede}
                <br />
                <strong>{profile.heroLedeStrong}</strong>
              </p>

              <div className="hero-actions">
                <a
                  className="btn btn--primary"
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                >
                  查看简历 <span>↗</span>
                </a>
                <a className="btn btn--ghost" href="#contact">
                  联系我 <span>↘</span>
                </a>
              </div>
            </div>
          </div>

          <div
            className="hero-photo"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <span className="hero-photo-glow" aria-hidden="true" />

            <div className="hero-deck">
              {profile.heroPhotos.map((photo, i) => {
                const offset = (i - index + profile.heroPhotos.length) % profile.heroPhotos.length
                const visible = offset < 3
                return (
                  <figure
                    className={`hero-card ${offset === 0 ? 'is-front' : ''} ${
                      visible ? '' : 'is-hidden'
                    }`}
                    key={photo.src}
                    style={{ '--offset': Math.min(offset, 2) }}
                    aria-hidden={offset !== 0}
                    onClick={() => setIndex(i)}
                  >
                    <img src={photo.src} alt={photo.alt} loading={i === 0 ? 'eager' : 'lazy'} />
                  </figure>
                )
              })}

              <figcaption className="hero-deck-caption">
                <span className="mono">{profile.heroPhotos[index].label}</span>
                <span className="mono">
                  {String(index + 1).padStart(2, '0')} / {String(profile.heroPhotos.length).padStart(2, '0')}
                </span>
              </figcaption>
            </div>

            <div className="hero-thumbs" role="tablist" aria-label="切换照片">
              {profile.heroPhotos.map((photo, i) => (
                <button
                  key={photo.src}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`查看第 ${i + 1} 张照片`}
                  className={`hero-thumb ${i === index ? 'is-active' : ''}`}
                  onClick={() => setIndex(i)}
                >
                  <img src={photo.src} alt="" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="hero-foot">
          <div className="hero-meta">
            <span className="mono">CURRENTLY</span>
            <p>{profile.heroMeta.currently}</p>
          </div>
          <div className="hero-meta">
            <span className="mono">PREVIOUSLY</span>
            <p>{profile.heroMeta.previously}</p>
          </div>
          <a className="hero-scroll mono" href="#about">
            SCROLL <em />
          </a>
        </div>
      </div>
    </section>
  )
}
