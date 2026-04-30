import projectsData from "./data/projects.json";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Philosophy } from "./components/Philosophy";
import { ProjectCard } from "./components/ProjectCard";
import { Background3D } from "./components/Background3D";
import { NeuralRain } from "./components/NeuralRain";
import { motion } from "framer-motion";

// Email contact — replace with your email
const EMAIL_URL = "mailto:alexandretlucas07@gmail.com?subject=Contato%20via%20Portf%C3%B3lio&body=Ol%C3%A1%20Alexandre%2C%20gostaria%20de%20conversar%20sobre%20um%20projeto.";

const STACK = [
  { category: "AI & Agents",      items: ["OpenAI", "Claude", "LangChain", "n8n"] },
  { category: "Vibe Coding",      items: ["AI Pair Programming", "Prompt Engineering", "Rapid Prototyping"] },
  { category: "Orchestration",    items: ["Agentic Workflows", "API Integrations", "Webhooks"] },
  { category: "Deploy & Tools",   items: ["Vercel / Cloud", "GitHub", "No-Code / Low-Code"] },
];

function App() {
  return (
    <div className="portfolio-app" style={{ position: 'relative' }}>
      <Background3D />
      <NeuralRain />

      {/* Ambient glows */}
      <div className="ambient-glow" style={{ width: '500px', height: '500px', top: '-8%', left: '-4%' }} />
      <div className="ambient-glow" style={{ width: '400px', height: '400px', top: '42%', right: '-4%', opacity: 0.12 }} />
      <div className="ambient-glow" style={{ width: '600px', height: '600px', bottom: '-8%', left: '20%', opacity: 0.08 }} />

      {/* ── HEADER ────────────────────────────────────────── */}
      <header
        role="banner"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          padding: '1.25rem 1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 999,
          backgroundColor: 'rgba(4, 4, 6, 0.55)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--glass-border)',
        }}
      >
        <div style={{ fontSize: '1.1rem', fontWeight: 900, letterSpacing: '-0.05em', color: 'var(--text-primary)', fontFamily: 'var(--font-header)' }}>
          ALEXANDRE.T
        </div>

        <nav aria-label="Navegação principal" style={{ display: 'flex', gap: '2rem' }}>
          <a href="#about"    className="nav-link">Whoami</a>
          <a href="#projects" className="nav-link">Archive</a>
          <a href="#contact"  className="nav-link nav-link--accent">Uplink</a>
        </nav>
      </header>

      {/* ── MAIN CONTENT ──────────────────────────────────── */}
      <main id="main-content" style={{ position: 'relative', zIndex: 5 }}>
        <Hero />
        <About />
        <Philosophy />

        {/* ── PROJECTS ──────────────────────────────────── */}
        <section id="projects" className="container" style={{ position: 'relative', zIndex: 10 }}>
          <div style={{ marginBottom: '5rem', textAlign: 'left' }}>
            <span className="sub-label">ARCHIVE_V3.0 // CASOS DE ESTUDO</span>
            <h2>Engenharia de <br /><span style={{ color: 'var(--accent-color)' }}>Agentes & Automação.</span></h2>
            <div className="accent-line" />
          </div>

          <div
            className="projects-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
              gap: '2rem',
            }}
          >
            {projectsData.length > 0 ? (
              projectsData.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))
            ) : (
              <div className="glass mono" style={{ padding: '2rem', color: 'var(--text-dim)' }}>
                NO_PROJECTS_IN_MATRIX
              </div>
            )}
          </div>
        </section>

        {/* ── STACK (no fake numbers — honest typographic layout) ── */}
        <section className="container" style={{ position: 'relative', zIndex: 10 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <div style={{ marginBottom: '5rem', textAlign: 'left' }}>
              <span className="sub-label">BATTLE_STACK_v2</span>
              <h2>O Ecossistema <br /><span style={{ color: 'var(--accent-color)' }}>que Uso.</span></h2>
              <div className="accent-line" />
            </div>

            {/* Stack grid — typographic, no fake metrics */}
            <div className="stack-grid glass">
              {STACK.map(({ category, items }, i) => (
                <motion.div
                  key={category}
                  className="stack-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <span className="mono" style={{ fontSize: '0.6rem', color: 'var(--accent-color)', opacity: 0.7, display: 'block', marginBottom: '1rem' }}>
                    {category.toUpperCase()}
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {items.map(item => (
                      <span key={item} style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', fontWeight: 500 }}>
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ── CONTACT ───────────────────────────────────── */}
        <section
          id="contact"
          className="container"
          style={{
            textAlign: 'center',
            minHeight: '80vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            zIndex: 10,
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1 }}
            style={{ maxWidth: '860px' }}
          >
            <span className="sub-label">ESTABELECER_CONEXÃO</span>
            <h2 style={{ fontSize: 'clamp(3rem, 9vw, 6.5rem)', marginBottom: '2.5rem', lineHeight: 0.9 }}>
              Pronto para o <br /><span className="glow-text" style={{ color: 'var(--accent-color)' }}>Próximo Nível?</span>
            </h2>
            <p style={{
              margin: '0 auto 4rem',
              fontSize: '1.25rem',
              color: 'var(--text-secondary)',
              maxWidth: '620px',
            }}>
              Projetos que exigem automação inteligente e visão de longo prazo.
              Entre em contato — disponibilidade limitada.
            </p>

            <motion.a
              href={EMAIL_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Enviar email para Alexandre"
              whileHover={{ scale: 1.05, boxShadow: '0 0 60px var(--accent-glow)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'inline-block',
                padding: '1.5rem 4rem',
                background: 'var(--accent-color)',
                color: '#fff',
                textDecoration: 'none',
                borderRadius: '6px',
                fontWeight: 800,
                fontSize: '1.1rem',
                letterSpacing: '0.06em',
                fontFamily: 'var(--font-mono)',
                boxShadow: '0 8px 32px var(--accent-glow)',
                willChange: 'transform',
              }}
            >
              INICIAR_PROJETO()
            </motion.a>

            <p className="mono" style={{ marginTop: '2rem', fontSize: '0.65rem', color: 'var(--text-dim)', opacity: 0.45 }}>
              VIA EMAIL // RESPOSTA EM ATÉ 24H
            </p>
          </motion.div>
        </section>
      </main>

      {/* ── FOOTER ────────────────────────────────────────── */}
      <footer
        className="container"
        style={{
          padding: '5rem 0',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid var(--glass-border)',
          fontSize: '0.75rem',
          color: 'var(--text-dim)',
          gap: '2rem',
          position: 'relative',
          zIndex: 10,
        }}
      >
        <div className="mono" style={{ fontWeight: 700, letterSpacing: '0.12em', color: 'var(--text-primary)' }}>
          ALEXANDRE.T // SYSTEMS_V2
        </div>

        <div style={{ display: 'flex', gap: '2.5rem' }}>
          <a href="https://www.linkedin.com/in/alexandre-lucas-ai-engineer" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn de Alexandre T." className="nav-link">
            LINKEDIN
          </a>
          <a href="https://github.com/aletlucas" target="_blank" rel="noopener noreferrer" aria-label="GitHub de Alexandre T." className="nav-link">
            GITHUB
          </a>
          <a href="https://www.instagram.com/aletlucas/" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Alexandre T." className="nav-link">
            INSTAGRAM
          </a>
        </div>

        <div className="mono" style={{ opacity: 0.3 }}>
          ©{new Date().getFullYear()} DESIGN_ENGINEERING
        </div>
      </footer>
    </div>
  );
}

export default App;
