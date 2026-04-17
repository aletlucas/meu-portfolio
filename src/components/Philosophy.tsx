import React from "react";
import { motion } from "framer-motion";

export const Philosophy: React.FC = () => {
  return (
    <section className="container" id="about">
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '5rem', alignItems: 'center' }}>
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          <span className="sub-label">A Filosofia do Core</span>
          <h2>A Narrative-First <br /> Engineering Approach.</h2>
          <p style={{ marginTop: '2rem', fontSize: '1.125rem' }}>
            Acredito que o código sem narrativa é apenas sintaxe. Meu diferencial é usar o **Storytelling** como ferramenta de engenharia: para alinhar expectativas, construir confiança e garantir que cada automação tenha um propósito claro de negócio.
          </p>
          <p style={{ marginTop: '1.5rem' }}>
            Minha obsessão é pela **Arquitetura Limpa** e **Automação de Alta Performance**. Se um processo pode ser otimizado por um agente autônomo, ele deve ser. Se pode ser mais transparente para o usuário, ele será.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="glass"
          style={{ padding: '3rem', position: 'relative', overflow: 'hidden' }}
        >
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '2px', background: 'linear-gradient(90deg, transparent, var(--accent-color), transparent)' }}></div>
          <h4 style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>O que eu busco em cada linha:</h4>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>01 / CONFIANÇA</span>
              <p style={{ color: 'var(--text-primary)', fontSize: '1.1rem', marginTop: '0.5rem' }}>Relacionamento sólido através de transparência técnica.</p>
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>02 / ESCALA</span>
              <p style={{ color: 'var(--text-primary)', fontSize: '1.1rem', marginTop: '0.5rem' }}>Automações que crescem sem aumentar custos fixos.</p>
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>03 / PAIXÃO</span>
              <p style={{ color: 'var(--text-primary)', fontSize: '1.1rem', marginTop: '0.5rem' }}>Cuidado obsessivo com o design e a estética do código.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
