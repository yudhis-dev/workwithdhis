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
      <div className="min-h-svh bg-canvas text-ink">
        <a href="#main" className="skip-link t-focus-ring">
          Skip to content
        </a>
        <Nav />
        <main id="main">
          <Hero />
          <About />
          <ProjectGallery />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App
