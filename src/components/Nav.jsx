import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { navItems, profile } from '../data/profile'

export default function Nav({ active, solid }) {
  const listRef = useRef(null)
  const linkRefs = useRef([])
  const [pill, setPill] = useState(null)

  const measure = useCallback(() => {
    const list = listRef.current
    const index = navItems.findIndex((item) => item.id === active)
    const el = index >= 0 ? linkRefs.current[index] : null
    if (!list || !el) return
    const listRect = list.getBoundingClientRect()
    const rect = el.getBoundingClientRect()
    setPill({ x: rect.left - listRect.left, w: rect.width })
  }, [active])

  useLayoutEffect(() => {
    measure()
  }, [measure])

  useEffect(() => {
    const onResize = () => measure()
    window.addEventListener('resize', onResize)
    if (document.fonts?.ready) document.fonts.ready.then(measure)
    return () => window.removeEventListener('resize', onResize)
  }, [measure])

  return (
    <header className={`nav ${solid ? 'is-solid' : ''}`}>
      <div className="nav-inner shell">
        <a className="brand" href="#top" aria-label="符善玮 · 回到顶部">
          <img className="brand-logo" src="/assets/logo-3v.png" alt="符善玮" />
          <span className="brand-sub">PM / 2027</span>
        </a>

        <nav className="nav-links" aria-label="主导航" ref={listRef}>
          <span
            className={`nav-pill ${pill ? 'is-ready' : ''}`}
            aria-hidden="true"
            style={
              pill
                ? {
                    transform: `translate3d(${pill.x}px, 0, 0)`,
                    width: `${pill.w}px`,
                  }
                : undefined
            }
          />
          {navItems.map((item, i) => (
            <a
              key={item.id}
              ref={(el) => {
                linkRefs.current[i] = el
              }}
              href={`#${item.id}`}
              className={`nav-link ${active === item.id ? 'is-active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <a className="nav-mail" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a
            className="btn btn--primary btn--small"
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
          >
            查看简历 <span>↗</span>
          </a>
        </div>
      </div>
    </header>
  )
}
