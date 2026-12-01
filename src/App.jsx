import { useEffect, useRef, useState } from 'react'
import { navItems } from './data/profile'
import ShaderBackdrop from './components/ShaderBackdrop'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Beyond from './components/Beyond'
import VibeCoding from './components/VibeCoding'
import Contact from './components/Contact'

const SECTION_IDS = [
  'about',
  'coordinates',
  'capability',
  ...navItems.map((item) => item.id).filter((id) => id !== 'about'),
]

function useActiveSection(ids) {
  const [active, setActive] = useState('')

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const marker = window.innerHeight * 0.42
      let current = ''
      ids.forEach((id) => {
        const el = document.getElementById(id)
        if (!el) return
        if (el.getBoundingClientRect().top <= marker) current = id
      })
      setActive(current)
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [ids])

  return active || ids[0]
}

export default function App() {
  const [solid, setSolid] = useState(false)
  const activeId = useActiveSection(SECTION_IDS)
  // 关于我拆成三屏，导航高亮归到「关于我」
  const active =
    activeId === 'coordinates' || activeId === 'capability' ? 'about' : activeId
  const barRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <ShaderBackdrop />
      <div className="grain" aria-hidden="true" />
      <div className="progress" ref={barRef} aria-hidden="true" />
      <Nav active={active} solid={solid} />

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Beyond />
        <VibeCoding />
        <Contact />
      </main>

      <nav className="rail" aria-label="章节导航">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={active === item.id ? 'is-active' : ''}
          >
            <span className="rail-num">{item.index}</span>
            <span className="rail-line" />
          </a>
        ))}
      </nav>
    </>
  )
}
