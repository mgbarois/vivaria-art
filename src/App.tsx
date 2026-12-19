import { useLayoutEffect } from 'react'
import FieldNotes from './components/FieldNotes'
import Animarium from './components/Animarium'
import Header from './components/Header.tsx'
import Hero from './components/Hero.tsx'
import Blurb from './components/Blurb.tsx'
import Portfolio from './components/Portfolio.tsx'
import Shop from './components/Shop.tsx'
import Footer from './components/Footer.tsx'

function App() {
  const journal = location.pathname.startsWith('/field-notes')
  // Cross-page fragments can resolve before React mounts the target section.
  useLayoutEffect(() => {
    const id = location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <div id="top">
      <Header />
      <main>
        {journal ? <FieldNotes full /> : <>
        <Hero />
        <Animarium />
        <Shop />
        <FieldNotes />
        <Portfolio />
        <Blurb />
        </>}
      </main>
      <Footer />
    </div>
  )
}

export default App
