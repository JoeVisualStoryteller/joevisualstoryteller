import { useEffect } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProjectGallery from './components/ProjectGallery'

export default function App({ isGallery }: { isGallery: boolean }) {
  // Resolve gallery and portfolio links after React mounts the page.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return
    const target = document.getElementById(id)
    if (!target) return

    const frame = window.requestAnimationFrame(() => {
      target.focus({ preventScroll: true })
      target.scrollIntoView({ behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Nav isGallery={isGallery} />
      <main id="main-content" tabIndex={-1}>
        {isGallery ? <ProjectGallery /> : (
          <>
            <Hero />
            <About />
            <Experience />
            <Skills />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </>
  )
}
