import React from "react";
import { motion } from "framer-motion";

export const Hero: React.FC = () => {
  return (
    <section className="hero container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
      <header style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        width: '100%', 
        padding: '1.5rem 4rem', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        zIndex: 100,
        backgroundColor: 'rgba(3, 3, 3, 0.4)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--glass-border)'
      }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 900, letterSpacing: '-0.06em', color: 'var(--text-primary)' }}>ALEXANDRE. T</div>
        <div style={{ display: 'flex', gap: '3rem', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          <a href="#projects" style={{ textDecoration: 'none', color: 'inherit' }}>Projetos</a>
          <a href="#about" style={{ textDecoration: 'none', color: 'inherit' }}>Sobre</a>
          <a href="#contact" style={{ textDecoration: 'none', color: 'var(--accent-color)' }}>Agenda</a>
        </div>
      </header>

      <div style={{ maxWidth: '1000px', zIndex: 5 }}>
        <motion.span 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="sub-label"
        >
          AI Solutions Architect & Storyteller
        </motion.span>
        
        <div style={{ overflow: 'hidden' }}>
          <motion.h1 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="glow-text"
            style={{ marginBottom: '0.5rem' }}
          >
            Design que Pensa.
          </motion.h1>
        </div>
        <div style={{ overflow: 'hidden' }}>
          <motion.h1 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="glow-text"
            style={{ color: 'var(--accent-color)', opacity: 0.9 }}
          >
            Código que Conecta.
          </motion.h1>
        </div>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
          style={{ marginTop: '3.5rem', fontSize: '1.4rem', lineHeight: 1.5, maxWidth: '750px', letterSpacing: '-0.01em' }}
        >
          Não apenas construo automações; crio experiências inteligentes que reduzem a carga cognitiva e aceleram o crescimento. Obsessão por arquitetura limpa e resultados exponenciais.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
          style={{ marginTop: '5rem', display: 'flex', gap: '2.5rem', alignItems: 'center' }}
        >
          <a href="#projects" style={{ 
            padding: '1.5rem 3.5rem', 
            background: 'var(--accent-color)', 
            color: '#fff', 
            borderRadius: '100px', 
            textDecoration: 'none', 
            fontWeight: 800,
            fontSize: '1.1rem',
            transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            boxShadow: '0 15px 45px rgba(0, 118, 255, 0.25)'
          }}>
            Ver Cases de Estudo
          </a>
          <div style={{ width: '1px', height: '50px', background: 'var(--glass-border)' }}></div>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 500, letterSpacing: '0.05em' }}>Focado em n8n & Agentes Autônomos</span>
        </motion.div>
      </div>

      {/* Scroll indicator with perspective */}
      <motion.div 
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        style={{ position: 'absolute', bottom: '4rem', left: '50%', transform: 'translateX(-50%)', opacity: 0.4 }}
      >
        <div style={{ width: '1px', height: '60px', background: 'linear-gradient(to bottom, var(--accent-color), transparent)' }}></div>
      </motion.div>
    </section>
  );
};
