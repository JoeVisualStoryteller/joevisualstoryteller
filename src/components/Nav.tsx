import { useEffect, useRef, useState } from 'react'
import { navSections, projectsLink } from '../data/content'

export default function Nav({ isGallery }: { isGallery: boolean }) {
  const toggleRef = useRef<HTMLButtonElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 1001px)')
    const closeOnDesktop = () => { if (desktop.matches) setMenuOpen(false) }
    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [menuOpen])

  const portfolio = isGallery ? import.meta.env.BASE_URL : ''
  const links = navSections.slice(1).flatMap(({ id, label }) => {
    const section = { href: `${portfolio}#${id}`, label }
    return id === 'work' ? [section, projectsLink] : [section]
  })

  return (
    <header
      className={`site-nav ${scrolled ? 'site-nav--scrolled' : ''}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false)
      }}
    >
      <div className="site-nav__inner">
        <a href={`${portfolio}#home`} className="brand" aria-label="Joseph H. Dunn II, home">
          <span className="brand__mark">JHD</span>
          <span className="brand__descriptor">Staff Engineer / Operations</span>
        </a>

        <nav className="site-nav__links" aria-label="Primary navigation">
          {links.map(({ href, label }) => (
            <a key={href} href={href} aria-current={isGallery && href === projectsLink.href ? 'page' : undefined}>{label}</a>
          ))}
        </nav>

        <a className="site-nav__cta" href="mailto:jdunn0423@gmail.com">Let’s talk <span aria-hidden="true">↗</span></a>

        <button
          ref={toggleRef}
          type="button"
          aria-controls="mobile-navigation"
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>
      </div>

        <nav id="mobile-navigation" hidden={!menuOpen} className="mobile-menu" aria-label="Mobile navigation">
          {links.map(({ href, label }) => (
            <a key={href} href={href} aria-current={isGallery && href === projectsLink.href ? 'page' : undefined} onClick={() => setMenuOpen(false)}>
              <span>{label}</span>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
          <a href="mailto:jdunn0423@gmail.com" onClick={() => setMenuOpen(false)}>
            <span>Let’s talk</span>
            <span aria-hidden="true">↗</span>
          </a>
        </nav>
    </header>
  )
}
