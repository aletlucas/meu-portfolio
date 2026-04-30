import React from "react";
import { motion } from "framer-motion";
import { Cpu, Users, Dumbbell, BookOpen, Zap, Rocket, Activity, Code2, HeartPulse } from "lucide-react";

export const About: React.FC = () => {
  return (
    <section id="about" className="container" style={{ position: 'relative', zIndex: 10, paddingTop: '8rem', paddingBottom: '6rem' }}>
      
      <style>{`
        .about-bento {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }
        @media (min-width: 992px) {
          .about-bento {
            grid-template-columns: repeat(12, 1fr);
            grid-template-rows: auto auto;
          }
          .bento-intro { grid-column: span 8; }
          .bento-project { grid-column: span 4; }
          .bento-team { grid-column: span 6; }
          .bento-lifestyle { grid-column: span 6; }
        }
        .bento-card {
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          border: 1px solid rgba(255,255,255,0.03);
          background: linear-gradient(145deg, rgba(20, 19, 19, 0.8) 0%, rgba(10, 10, 10, 0.9) 100%);
        }
        .bento-card:hover {
          border-color: rgba(0, 118, 255, 0.3);
          transform: translateY(-5px);
          box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.5), 0 0 30px -10px rgba(0, 118, 255, 0.15);
        }
        .bento-card::before {
          content: "";
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          background: radial-gradient(800px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.06), transparent 40%);
          z-index: 0;
          pointer-events: none;
        }
        .bento-content {
          position: relative;
          z-index: 1;
        }
      `}</style>

      <div style={{ marginBottom: '5rem', textAlign: 'left' }}>
        <span className="sub-label">[ALEXANDRE ~]$ WHOAMI</span>
        <h2 style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)' }}>Sobre <span style={{ color: 'var(--accent-color)' }}>mim.</span></h2>
        <div style={{ width: '100px', height: '2px', background: 'var(--accent-color)', marginTop: '1.5rem', boxShadow: '0 0 15px var(--accent-glow)' }}></div>
      </div>

      <div className="about-bento">
        {/* Bloco 1: Quem sou eu (Intro & Stack) */}
        <motion.div 
          className="glass bento-card bento-intro" 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{ padding: '3.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
        >
          <div className="ambient-glow" style={{ width: '300px', height: '300px', top: '-20%', left: '-10%', opacity: 0.1 }} />
          <div className="bento-content">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ padding: '12px', background: 'rgba(0, 118, 255, 0.1)', borderRadius: '12px', border: '1px solid rgba(0, 118, 255, 0.2)' }}>
                <Cpu size={28} color="var(--accent-color)" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.6rem', margin: 0, fontWeight: 800 }}>Engenharia & Intuição</h3>
                <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>NÍVEL_17 // VIBE_CODER</span>
              </div>
            </div>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-primary)', fontWeight: 500, lineHeight: 1.6, marginBottom: '1.5rem' }}>
              E aí! Sou o Alexandre, tenho 17 anos e sou apaixonado por automatizar processos e criar ecossistemas que funcionam de forma inteligente.
            </p>
            <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem', lineHeight: 1.7, maxWidth: '90%' }}>
              Para criar plataformas e automações que impressionam, utilizo a abordagem do <strong style={{ color: '#fff' }}>'vibe coding'</strong>. Juntando inteligências artificiais (como Claude/OpenAI) com pura intuição humana, consigo tirar projetos complexos do papel de forma exponencialmente mais rápida.
            </p>
          </div>
        </motion.div>

        {/* Bloco 2: O Projeto Principal */}
        <motion.div 
          className="glass bento-card bento-project" 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          style={{ padding: '3.5rem', display: 'flex', flexDirection: 'column' }}
        >
          <div className="ambient-glow" style={{ width: '200px', height: '200px', bottom: '-10%', right: '-10%', opacity: 0.2 }} />
          <div className="bento-content" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <span style={{ display: 'flex', width: '8px', height: '8px', borderRadius: '50%', background: '#00ff88', boxShadow: '0 0 10px #00ff88' }}></span>
              <span className="mono" style={{ fontSize: '0.75rem', color: '#00ff88', letterSpacing: '0.1em' }}>EM DESENVOLVIMENTO</span>
            </div>
            
            <h4 style={{ fontSize: '2rem', marginBottom: '1rem', fontWeight: 800, lineHeight: 1.1 }}>Surge / Power Pulse</h4>
            <p style={{ color: 'var(--text-dim)', marginBottom: '2.5rem', fontSize: '1.05rem', lineHeight: 1.5 }}>
              O próximo nível em inteligência fitness. Um ecossistema focado em alta performance com interface HUD.
            </p>
            
            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <Activity size={20} style={{ color: 'var(--accent-color)', flexShrink: 0, marginTop: '2px' }} /> 
                <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>Monitoramento dinâmico em tempo real</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <HeartPulse size={20} style={{ color: 'var(--accent-color)', flexShrink: 0, marginTop: '2px' }} /> 
                <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>Análise preditiva de métricas de saúde</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bloco 3: O Fator Humano (Soft Skills) */}
        <motion.div 
          className="glass bento-card bento-team" 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          style={{ padding: '3.5rem' }}
        >
          <div className="bento-content">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ padding: '10px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '10px' }}>
                <Users size={24} color="#fff" />
              </div>
              <h3 style={{ fontSize: '1.4rem', margin: 0 }}>Trabalhando em equipe</h3>
            </div>
            <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem', lineHeight: 1.7 }}>
              Sou guiado por um otimismo radical e energia de sobra. Para mim, de nada adianta um código impecável se o clima no time for ruim. Adoro trabalhar junto com a galera, manter a comunicação transparente e criar <strong style={{ color: '#fff' }}>amizades verdadeiras</strong> no ambiente profissional.
            </p>
          </div>
        </motion.div>

        {/* Bloco 4: Lifestyle */}
        <motion.div 
          className="glass bento-card bento-lifestyle" 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          style={{ padding: '3.5rem', display: 'flex', flexDirection: 'column' }}
        >
          <div className="bento-content">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ padding: '10px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '10px' }}>
                <Zap size={24} color="#fff" />
              </div>
              <h3 style={{ fontSize: '1.4rem', margin: 0 }}>Fora da tela</h3>
            </div>
            <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '2rem' }}>
              A disciplina física alimenta a clareza mental. Quando não estou testando automações, meu foco é recarregar as energias:
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: 'auto' }}>
              <div className="glass" style={{ padding: '0.8rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)' }}>
                <Dumbbell size={16} color="var(--accent-color)" />
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Musculação</span>
              </div>
              <div className="glass" style={{ padding: '0.8rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)' }}>
                <Activity size={16} color="var(--accent-color)" />
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Corrida</span>
              </div>
              <div className="glass" style={{ padding: '0.8rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)' }}>
                <BookOpen size={16} color="var(--accent-color)" />
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Leitura</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
