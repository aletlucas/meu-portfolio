import React from "react";
import { motion } from "framer-motion";
import { TiltWrapper } from "./TiltWrapper";

interface Project {
  id: string;
  title: string;
  role: string;
  status: string;
  github: string | null;
  demo: string | null;
  tags: string[];
  description: string;
  storytelling: {
    context: string;
    solution: string;
    impact: string;
  };
}

// Custom GitHub SVG since Lucide-React removed brand icons
const GithubIcon = ({ size = 18 }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  MVP_LIVE:   { label: 'MVP Live',   color: '#22D3EE' },
  PRODUCTION: { label: 'Production', color: '#4ADE80' },
  WIP:        { label: 'Em Progresso', color: '#FBBF24' },
};

export const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const status = STATUS_LABELS[project.status] ?? { label: project.status, color: 'var(--text-dim)' };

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
          gap: '2rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Top accent scan line */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0,
          width: '100%', height: '1px',
          background: 'linear-gradient(90deg, transparent, var(--accent-color) 40%, transparent)',
          opacity: 0.6,
        }} />

        {/* HUD Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <div style={{
              width: '8px', height: '8px',
              borderRadius: '50%',
              background: status.color,
              boxShadow: `0 0 8px ${status.color}`,
            }} />
            <span className="mono" style={{ fontSize: '0.65rem', letterSpacing: '0.2em', color: 'var(--text-dim)' }}>
              {project.role.toUpperCase()} // {status.label.toUpperCase()}
            </span>
          </div>

          {/* GitHub link — using custom SVG to avoid export error */}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver código de ${project.title} no GitHub`}
              style={{ color: 'var(--text-dim)', transition: 'color 0.2s ease', display: 'flex' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-color)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-dim)')}
            >
              <GithubIcon size={18} />
            </a>
          )}
        </div>

        {/* Title + Description */}
        <div>
          <h3 style={{ fontSize: '2rem', marginBottom: '1rem', letterSpacing: '-0.03em', color: 'var(--text-primary)' }}>
            {project.title}
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.65, marginBottom: '1.5rem', maxWidth: '100%' }}>
            {project.description}
          </p>

          {/* Tags */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {project.tags.map(tag => (
              <span key={tag} className="tag-chip">{tag}</span>
            ))}
          </div>
        </div>

        {/* Storytelling grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: '1.5rem',
          paddingTop: '2rem',
          borderTop: '1px solid var(--glass-border)',
          marginTop: 'auto',
        }}>
          {[
            { label: 'CONTEXTO',   value: project.storytelling.context },
            { label: 'ARQUITETURA', value: project.storytelling.solution },
            { label: 'RESULTADO',  value: project.storytelling.impact, highlight: true },
          ].map(({ label, value, highlight }) => (
            <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <span className="mono" style={{ fontSize: '0.6rem', letterSpacing: '0.15em', color: 'var(--accent-color)', opacity: 0.6 }}>
                {label}
              </span>
              <p style={{
                fontSize: '0.82rem',
                lineHeight: 1.5,
                margin: 0,
                maxWidth: '100%',
                color: highlight ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontWeight: highlight ? 600 : 400,
              }}>
                {value}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </TiltWrapper>
  );
};
