import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import OpenSource from './components/opensource'
import Achievements from './components/achievements'
import Certifications from './components/Certifications'
import Internship from './components/internship'
import ResearchExperience from './components/research_internship'
export default function App() {
  return (
    <div className="min-h-screen noise">
      
      <Navbar />
      <main>
        <Hero />
        <About />
         <Internship/>
          <ResearchExperience/>
        <Skills />
        <Projects />
        <OpenSource />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
    </div>
  )
}
