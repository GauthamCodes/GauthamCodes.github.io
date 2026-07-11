import { useEffect } from "react"
import Background from "./components/Background"
import Nav from "./components/Nav"
import Hero, { Ticker } from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Experience from "./components/Experience"
import Publication from "./components/Publication"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

export default function App() {
  // Deep-link support: because this is a client-rendered SPA, the browser's
  // native hash-scroll runs before React mounts the sections. Re-apply it here.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "auto" })
    })
  }, [])

  return (
    <>
      <Background />
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Publication />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
