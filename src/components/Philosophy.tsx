import React from "react";
import { motion } from "framer-motion";

export const Philosophy: React.FC = () => {
  return (
    <section className="container" id="philosophy">
      <div className="philosophy-grid">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          <span className="sub-label">A Filosofia do Core</span>
          <h2>A Narrative-First <br /> Engineering Approach.</h2>
          <p style={{ marginTop: '2rem', fontSize: '1.125rem', color: 'var(--text-secondary)' }}>
            Acredito que código sem narrativa é apenas sintaxe. Meu diferencial é usar o{' '}
            <strong style={{ color: 'var(--text-primary)' }}>Storytelling</strong> como ferramenta de engenharia:
            para alinhar expectativas, construir confiança e garantir que cada automação tenha um propósito claro.
          </p>
          <p style={{ marginTop: '1.5rem', fontSize: '1.125rem', color: 'var(--text-secondary)' }}>
            Minha obsessão é pela{' '}
            <strong style={{ color: 'var(--text-primary)' }}>Arquitetura Limpa</strong> e pela{' '}
            <strong style={{ color: 'var(--text-primary)' }}>Automação de Alta Performance</strong>.
            Se um processo pode ser otimizado por um agente autônomo, ele deve ser.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
          className="glass"
          style={{ padding: '3rem', position: 'relative', overflow: 'hidden' }}
        >
          {/* Top accent line */}
          <div style={{
            position: 'absolute',
            top: 0, left: 0,
            width: '100%', height: '1px',
            background: 'linear-gradient(90deg, transparent, var(--accent-color), transparent)'
          }} />

          <h4 style={{ fontSize: '1.1rem', marginBottom: '2.5rem', color: 'var(--text-secondary)', fontWeight: 600, letterSpacing: '0.05em' }}>
            O que busco em cada linha:
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {[
              { num: '01', label: 'CONFIANÇA', text: 'Relacionamento sólido através de transparência técnica.' },
              { num: '02', label: 'ESCALA', text: 'Automações que crescem sem aumentar custos fixos.' },
              { num: '03', label: 'PAIXÃO', text: 'Cuidado obsessivo com o design e a estética do código.' },
            ].map(({ num, label, text }) => (
              <div key={num} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--accent-color)', opacity: 0.7, paddingTop: '0.2rem', flexShrink: 0 }}>
                  {num}
                </span>
                <div>
                  <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-dim)', display: 'block', marginBottom: '0.4rem' }}>
                    {label}
                  </span>
                  <p style={{ color: 'var(--text-primary)', fontSize: '1rem', margin: 0, maxWidth: '100%' }}>
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
