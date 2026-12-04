import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Education from './components/Education';
import Certificates from './components/Certificates';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <section id="hero" className="hero-section page-section">
          <Hero />
        </section>
        <section id="skills" className="page-section section-border">
          <Skills />
        </section>
        <section id="education" className="page-section section-border">
          <Education />
        </section>
        <section id="certificates" className="page-section section-border">
          <Certificates />
        </section>
        <section id="projects" className="page-section section-border">
          <Projects />
        </section>
        <section id="contact" className="page-section section-border">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
