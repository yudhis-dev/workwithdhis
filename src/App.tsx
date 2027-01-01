import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { ProjectGallery } from './components/ProjectGallery'
import { ThemeProvider } from './theme'

function App() {
  return (
    <ThemeProvider>
      <div className="page-shell text-ink">
        <div className="page-mesh" aria-hidden="true" />
        <a href="#main" className="skip-link t-focus-ring">
          Skip to content
        </a>
        <Nav />
        <main id="main">
          <Hero />
          <ProjectGallery />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App
