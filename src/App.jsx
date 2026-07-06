import Navbar from './components/Navbar';
import ParticleBackground from './components/ParticleBackground';
import FloatingShapes from './components/FloatingShapes';
import CursorTrail from './components/CursorTrail';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Contact from './components/Contact';

function App() {
  return (
    <div className="relative min-h-screen bg-dark-void text-gray-100 overflow-x-hidden selection:bg-neon-cyan/30 selection:text-white">
      {/* Interactive Background Canvas & Trails */}
      <ParticleBackground />
      <FloatingShapes />
      <CursorTrail />

      {/* Global Navigation Bar */}
      <Navbar />

      {/* Structured Sections */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-white/5 bg-dark-void/50 backdrop-blur-sm text-center text-xs text-gray-500 tracking-wider">
        <p>© {new Date().getFullYear()} ANTIGRAVITY. All rights reserved.</p>
        <p className="mt-2 text-[10px] text-gray-600 uppercase tracking-widest font-futuristic">
          Defying design constraints through code.
        </p>
      </footer>
    </div>
  );
}

export default App;
