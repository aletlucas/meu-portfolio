import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Database, Cpu, Activity } from "lucide-react";
import { TiltWrapper } from "./TiltWrapper";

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
    <TiltWrapper>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="project-card glass"
      style={{
        padding: '2.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '2.5rem',
        border: '1px solid var(--glass-border)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* HUD Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '2px', background: 'var(--accent-color)', boxShadow: '0 0 10px var(--accent-glow)' }}></div>
          <span className="mono" style={{ fontSize: '0.75rem', letterSpacing: '0.2em', opacity: 0.6 }}>ID: {project.id} // {project.status}</span>
        </div>
        <ExternalLink size={18} style={{ opacity: 0.4 }} />
      </div>



      {/* Content */}
      <div>
        <h3 style={{ fontSize: '2.25rem', marginBottom: '1rem', letterSpacing: '-0.02em' }}>{project.title}</h3>
        <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '2rem' }}>{project.description}</p>
        
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          {project.tags.map(tag => (
            <span key={tag} className="glass mono" style={{ padding: '0.5rem 1rem', fontSize: '0.7rem', border: '1px solid var(--glass-border)' }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Narrative Technical Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', 
        gap: '1.5rem', 
        paddingTop: '2.5rem', 
        borderTop: '1px solid var(--glass-border)',
        marginTop: 'auto'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.5 }}>
            <Activity size={12} className="text-accent" />
            <span className="mono" style={{ fontSize: '10px', letterSpacing: '0.1em' }}>CONTEXTO</span>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: 1.4 }}>{project.storytelling.context}</p>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.5 }}>
            <Database size={12} className="text-accent" />
            <span className="mono" style={{ fontSize: '10px', letterSpacing: '0.1em' }}>ARQUITETURA</span>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: 1.4 }}>{project.storytelling.solution}</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.5 }}>
            <Cpu size={12} className="text-accent" />
            <span className="mono" style={{ fontSize: '10px', letterSpacing: '0.1em' }}>RESULTADO</span>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', lineHeight: 1.4, fontWeight: 600 }}>{project.storytelling.impact}</p>
        </div>
      </div>
    </motion.div>
    </TiltWrapper>
  );
};
