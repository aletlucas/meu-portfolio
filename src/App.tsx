import projectsData from "./data/projects.json";
import { Hero } from "./components/Hero";
import { Philosophy } from "./components/Philosophy";
import { ProjectCard } from "./components/ProjectCard";
import { Background3D } from "./components/Background3D";
import { NeuralRain } from "./components/NeuralRain";
import { TiltWrapper } from "./components/TiltWrapper";
import { motion } from "framer-motion";

function App() {
  return (
    <div className="portfolio">
      <Background3D />
      <NeuralRain />
      
      <TiltWrapper>
        <Hero />
        <Philosophy />

        {/* Projects Section */}
        <section id="projects" className="container">
          <div style={{ marginBottom: '8rem', textAlign: 'left' }}>
            <span className="sub-label">Casos de Estudo</span>
            <h2 style={{ maxWidth: '600px' }}>Engenharia de <br /> Agentes & Automação.</h2>
            <div style={{ width: '100px', height: '2px', background: 'var(--accent-color)', marginTop: '2.5rem' }}></div>
          </div>
          
          <div className="projects-grid">
            {projectsData?.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* Expertise Section */}
        <section className="container">
          <div className="glass" style={{ padding: '8rem', textAlign: 'center' }}>
            <span className="sub-label">Minha Stack de Batalha</span>
            <h2 style={{ fontSize: '4rem', marginBottom: '5rem' }}>Tecnologias que <br /> Dominamos.</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '4rem', opacity: 0.7, fontSize: '1.25rem', fontWeight: 600 }}>
              <div>n8n / Workflows</div>
              <div>OpenAI / Claude</div>
              <div>React / TS</div>
              <div>Node.js / APIs</div>
              <div>Docker / Cloud</div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="container" style={{ textAlign: 'center', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            <span className="sub-label">Vamos Construir o Futuro?</span>
            <h2 style={{ fontSize: 'clamp(4rem, 12vw, 8rem)', marginBottom: '4rem', lineHeight: 0.85 }}>Conecte sua <br /> Visão.</h2>
            <p style={{ margin: '0 auto 5rem', fontSize: '1.5rem', maxWidth: '700px' }}>
              Buscamos projetos que exijam automação extrema e inteligência artificial de alta performance.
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
              Agendar Consultoria
            </motion.a>
            <p style={{ marginTop: '2rem', fontSize: '0.9rem', opacity: 0.5, fontWeight: 500 }}>
              Análise estratégica sem compromisso. Foco 100% em ROI e Automação de Escala.
            </p>
          </motion.div>
        </section>
      </TiltWrapper>

      <footer className="container" style={{ padding: '6rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--glass-border)', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
        <div style={{ fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>ALEXANDRE. T</div>
        <div style={{ display: 'flex', gap: '3rem' }}>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>LinkedIn</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>GitHub</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
