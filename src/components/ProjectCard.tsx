import React from "react";
import { motion } from "framer-motion";

interface Project {
  id: string;
  title: string;
  role: string;
  status: string;
  tags: string[];
  description: string;
  storytelling: {
    context: string;
    solution: string;
    impact: string;
  };
}

export const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="project-card glass"
      style={{ 
        padding: '4rem', 
        marginBottom: '6rem', 
        display: 'grid', 
        gridTemplateColumns: 'minmax(300px, 1fr) 1fr', 
        gap: '4rem',
        alignItems: 'start'
      }}
    >
      <div className="project-info">
        <span className="sub-label" style={{ marginBottom: '0.5rem' }}>
          {project.role} — {project.status}
        </span>
        <h2 style={{ fontSize: '3rem', marginTop: '1rem', marginBottom: '2rem', lineHeight: 1 }}>{project.title}</h2>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '3rem', lineHeight: 1.6, maxWidth: '100%' }}>
          {project.description}
        </p>
        
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          {project.tags.map(tag => (
            <span key={tag} style={{ 
              fontSize: '0.75rem', 
              fontWeight: 600,
              padding: '0.5rem 1rem', 
              borderRadius: '100px', 
              background: 'rgba(255,255,255,0.03)', 
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'var(--text-primary)'
            }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="project-story" style={{ paddingLeft: '2rem', borderLeft: '1px solid var(--glass-border)' }}>
        <div style={{ marginBottom: '2.5rem' }}>
          <h4 style={{ fontSize: '0.8rem', color: 'var(--accent-color)', textTransform: 'uppercase', marginBottom: '0.75rem', letterSpacing: '0.1em' }}>Contexto</h4>
          <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--text-primary)' }}>{project.storytelling.context}</p>
        </div>
        <div style={{ marginBottom: '2.5rem' }}>
          <h4 style={{ fontSize: '0.8rem', color: 'var(--accent-color)', textTransform: 'uppercase', marginBottom: '0.75rem', letterSpacing: '0.1em' }}>Arquitetura</h4>
          <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--text-primary)' }}>{project.storytelling.solution}</p>
        </div>
        <div>
          <h4 style={{ fontSize: '0.8rem', color: 'var(--accent-color)', textTransform: 'uppercase', marginBottom: '0.75rem', letterSpacing: '0.1em' }}>Resultado Estratégico</h4>
          <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--text-primary)' }}>{project.storytelling.impact}</p>
        </div>
      </div>
    </motion.div>
  );
};
