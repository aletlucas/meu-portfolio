import projectsData from "./data/projects.json";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Philosophy } from "./components/Philosophy";
import { ProjectCard } from "./components/ProjectCard";
import { Background3D } from "./components/Background3D";
import { NeuralRain } from "./components/NeuralRain";
import { TiltWrapper } from "./components/TiltWrapper";
import { motion } from "framer-motion";

function App() {
  console.log("Lumina Noir HUD: v2.0 Initializing...");
  
  return (
    <div className="portfolio-app">
      <Background3D />
      <NeuralRain />
      
      {/* Background Ambient Glows */}
      <div className="ambient-glow" style={{ width: '600px', height: '600px', top: '-10%', left: '-5%' }} />
      <div className="ambient-glow" style={{ width: '500px', height: '500px', top: '40%', right: '-5%', opacity: 0.15 }} />
      <div className="ambient-glow" style={{ width: '800px', height: '800px', bottom: '-10%', left: '20%', opacity: 0.1 }} />
      
      {/* Premium HUD Header - Fixed top level */}
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        padding: '1.5rem 1.5rem', /* Responsive base */
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 999,
        backgroundColor: 'rgba(3, 3, 3, 0.4)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--glass-border)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ fontSize: '1.25rem', fontWeight: 900, letterSpacing: '-0.06em', color: 'var(--text-primary)' }}>ALEXANDRE.T</div>
        </div>

        <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
          <a href="#about" className="mono hover:text-white transition-colors" style={{ textDecoration: 'none', color: 'inherit' }}>Whoami</a>
          <a href="#projects" className="mono hover:text-white transition-colors" style={{ textDecoration: 'none', color: 'inherit' }}>Archive</a>
          <a href="#systems" className="mono hover:text-white transition-colors" style={{ textDecoration: 'none', color: 'inherit', display: 'none' }}>Systems</a>
          <a href="#contact" className="mono" style={{ textDecoration: 'none', color: 'var(--accent-color)' }}>Uplink</a>
        </div>
      </header>
      
      <main>
        <Hero />
        <About />
        
        <Philosophy />

        {/* Projects Bento Section */}
        <section id="projects" className="container" style={{ position: 'relative', zIndex: 10 }}>
          <div style={{ marginBottom: '6rem', textAlign: 'left' }}>
            <span className="sub-label">ARCHIVE_V3.0 // CASOS DE ESTUDO</span>
            <h2 style={{ maxWidth: '800px' }}>Engenharia de <br /> <span style={{ color: 'var(--accent-color)' }}>Agentes & Automação.</span></h2>
            <div style={{ width: '80px', height: '2px', background: 'var(--accent-color)', marginTop: '2.5rem' }}></div>
          </div>
          
          <div className="projects-grid" style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 350px), 1fr))', 
            gap: '2.5rem',
            position: 'relative',
            zIndex: 10
          }}>
            {projectsData && projectsData.length > 0 ? (
              projectsData.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))
            ) : (
              <div className="glass mono" style={{ padding: '2rem', color: 'var(--text-dim)' }}>
                NO_PROJECTS_FOUND_IN_MATRIX
              </div>
            )}
          </div>
        </section>

        {/* Expertise Section */}
        <section className="container" style={{ position: 'relative', zIndex: 10 }}>
          <div className="glass" style={{ padding: '8rem 4rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
            <div className="ambient-glow" style={{ width: '300px', height: '300px', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.2 }} />
            
            <span className="sub-label">BATTLE_STACK_v2</span>
            <h2 style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', marginBottom: '5rem' }}>O Ecossistema que <br /> <span style={{ color: 'var(--accent-color)' }}>Impulsiona o Futuro.</span></h2>
            
            <div className="mono" style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '3rem', 
              opacity: 0.8, 
              fontSize: '0.9rem', 
              fontWeight: 600,
              color: 'var(--text-dim)'
            }}>
              <div className="glass" style={{ padding: '2rem', border: '1px solid var(--glass-border)' }}>n8n / Workflows</div>
              <div className="glass" style={{ padding: '2rem', border: '1px solid var(--glass-border)' }}>OpenAI / Claude</div>
              <div className="glass" style={{ padding: '2rem', border: '1px solid var(--glass-border)' }}>React / TS</div>
              <div className="glass" style={{ padding: '2rem', border: '1px solid var(--glass-border)' }}>Node.js / APIs</div>
              <div className="glass" style={{ padding: '2rem', border: '1px solid var(--glass-border)' }}>Docker / Cloud</div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="container" style={{ textAlign: 'center', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative', zIndex: 10 }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            style={{ maxWidth: '900px' }}
          >
            <span className="sub-label">ESTABELECER_CONEXÃO</span>
            <h2 style={{ fontSize: 'clamp(3.5rem, 10vw, 7rem)', marginBottom: '3rem', lineHeight: 0.9 }}>Pronto para o <br /> <span className="glow-text" style={{ color: 'var(--accent-color)' }}>Próximo Nível?</span></h2>
            <p style={{ margin: '0 auto 5rem', fontSize: '1.4rem', color: 'var(--text-dim)', maxWidth: '700px' }}>
              Buscamos projetos que exijam automação extrema e inteligência artificial de alta performance. O futuro não espera por processos lentos.
            </p>
            
            <motion.a 
              href="#"
              whileHover={{ scale: 1.05, boxShadow: '0 0 80px var(--accent-glow)' }}
              whileTap={{ scale: 0.95 }}
              style={{ 
                display: 'inline-block', 
                padding: '1.75rem 5rem', 
                background: 'var(--accent-color)', 
                color: '#fff', 
                textDecoration: 'none', 
                borderRadius: '100px', 
                fontWeight: 800,
                fontSize: '1.25rem',
                letterSpacing: '0.05em'
              }}
            >
              INITIALIZE_CONSULTANCY()
            </motion.a>
            <p className="mono" style={{ marginTop: '2.5rem', fontSize: '0.7rem', color: 'var(--text-dim)', opacity: 0.5 }}>
              DISPONIBILIDADE LIMITADA // FOCO 100% EM ROI & ESCALA
            </p>
          </motion.div>
        </section>
      </main>

      <footer className="container" style={{ padding: '6rem 0', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--glass-border)', fontSize: '0.8rem', color: 'var(--text-dim)', gap: '2rem', position: 'relative', zIndex: 10 }}>
        <div className="mono" style={{ fontWeight: 800, letterSpacing: '0.1em', color: 'var(--text-primary)' }}>ALEXANDRE.T // SYSTEMS_V2</div>
        <div style={{ display: 'flex', gap: '3rem' }}>
          <a href="https://www.linkedin.com/in/alexandre-lucas-ai-engineer" target="_blank" rel="noopener noreferrer" className="mono hover:text-white transition-colors" style={{ color: 'inherit', textDecoration: 'none' }}>LINKEDIN</a>
          <a href="https://github.com/aletlucas" target="_blank" rel="noopener noreferrer" className="mono hover:text-white transition-colors" style={{ color: 'inherit', textDecoration: 'none' }}>GITHUB</a>
          <a href="https://www.instagram.com/aletlucas/" target="_blank" rel="noopener noreferrer" className="mono hover:text-white transition-colors" style={{ color: 'inherit', textDecoration: 'none' }}>INSTAGRAM</a>
        </div>
        <div className="mono" style={{ opacity: 0.3 }}>
          ©2024 DESIGN_ENGINEERING
        </div>
      </footer>
    </div>
  );
}

export default App;


