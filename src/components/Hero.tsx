import React from "react";
import { motion } from "framer-motion";
import { Terminal, Shield, Zap, Activity } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="hero container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>



      <div style={{ maxWidth: '1000px', zIndex: 5, marginTop: '4rem' }}>


        <motion.span
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="sub-label"
        >
          AI Solutions Architect & Agent Engineer
        </motion.span>

        <div style={{ overflow: 'hidden' }}>
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="glow-text"
            style={{ marginBottom: '0.5rem', lineHeight: 1.1 }}
          >
            Design que Pensa.
          </motion.h1>
        </div>
        <div style={{ overflow: 'hidden' }}>
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
            className="glow-text"
            style={{ color: 'var(--accent-color)', opacity: 0.94, lineHeight: 1.1 }}
          >
            Código que Conecta.
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ marginTop: '3rem', fontSize: '1.35rem', lineHeight: 1.6, maxWidth: '720px', letterSpacing: '-0.005em', color: 'var(--text-dim)', fontWeight: 400 }}
        >
          Não apenas construo automações; crio <span style={{ color: 'white' }}>experiências inteligentes</span> que reduzem a carga cognitiva e aceleram o crescimento exponencial.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ marginTop: '4.5rem', display: 'flex', gap: '2.5rem', alignItems: 'center', flexWrap: 'wrap' }}
        >
          <motion.a
            href="#projects"
            whileHover={{
              scale: 1.06,
              boxShadow: '0 0 60px var(--accent-glow)',
              y: -2
            }}
            whileTap={{ scale: 0.98 }}
            style={{
              padding: '1.4rem 3.2rem',
              background: 'var(--accent-color)',
              color: '#fff',
              borderRadius: '100px',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '1.05rem',
              letterSpacing: '0.02em',
              transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              boxShadow: '0 12px 40px rgba(0, 118, 255, 0.3)',
              willChange: 'transform'
            }}>
            RUN_DISCOVERY()
          </motion.a>
        </motion.div>
      </div>


    </section>
  );
};

