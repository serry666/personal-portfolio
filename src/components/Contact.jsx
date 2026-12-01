import { useEffect, useState } from 'react'
import { contact, profile } from '../data/profile'
import Reveal from './Reveal'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(false), 2200)
    return () => window.clearTimeout(id)
  }, [copied])

  const copyEmail = async () => {
    const text = profile.email
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        return
      }
      const field = document.createElement('textarea')
      field.value = text
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      document.execCommand('copy')
      document.body.removeChild(field)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-bg" aria-hidden="true" />

      <div className="shell contact-main">
        <Reveal className="contact-kicker">
          <span className="mono">05 — CONTACT</span>
          <span className="line" />
        </Reveal>

        <Reveal as="h2" className="contact-title" delay={60}>
          {contact.title}
        </Reveal>

        <Reveal as="p" className="contact-note" delay={120}>
          {contact.note}
        </Reveal>

        <Reveal className="contact-mail-row" delay={160}>
          <a className="contact-mail" href={`mailto:${profile.email}`}>
            {profile.email}
            <span>↗</span>
          </a>
          <button className="copy-btn" type="button" onClick={copyEmail}>
            {copied ? '已复制 ✓' : '复制邮箱'}
          </button>
          <a
            className="btn btn--primary btn--small"
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
          >
            查看简历 <span>↗</span>
          </a>
        </Reveal>

        <Reveal className="contact-grid" delay={200}>
          <div className="contact-cell">
            <span className="mono">PHONE</span>
            <a href={`tel:${profile.phone}`}>{profile.phone}</a>
          </div>
          <div className="contact-cell">
            <span className="mono">WECHAT</span>
            <p>{profile.wechat}（微信同号）</p>
          </div>
          <div className="contact-cell">
            <span className="mono">BASE</span>
            <p>{profile.location}</p>
          </div>
          <div className="contact-cell">
            <span className="mono">STATUS</span>
            <p>{profile.status}</p>
          </div>
        </Reveal>
      </div>

      <div className="shell">
        <footer className="footer">
          <span className="mono">© 2026 符善玮 · FU SHANWEI</span>
          <span className="mono">REACT + VITE — BUILT IN CHENGDU</span>
          <a className="mono" href="#top">
            回到顶部 ↑
          </a>
        </footer>
      </div>

      <div className={`toast ${copied ? 'is-show' : ''}`} role="status" aria-live="polite">
        邮箱已复制到剪贴板
      </div>
    </section>
  )
}
