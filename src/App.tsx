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
  // A shared fragment can arrive before the dynamic React import mounts its target.
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (!target) return

    const frame = requestAnimationFrame(() => {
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
            <Experience />
            <About />
            <Skills />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </>
  )
}
