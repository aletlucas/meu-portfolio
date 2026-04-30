# CODEBASE.md

> System map and file dependencies for the Alexandre Portfolio project.

---

## 🏗️ Project Architecture

- **Tech Stack**: React 18, Vite, TypeScript, Framer Motion, Lucide React, CSS (Vanilla + Glassmorphism).
- **Style**: Lumina Noir HUD (Dark, Premium, Glassmorphic).

---

## 📁 File Structure & Dependencies

### Core
- `src/App.tsx`: Main entry point, orchestrates all sections (Hero, About, Projects, Footer).
- `src/index.css`: Global design tokens, animations, and glassmorphism utilities.
- `index.html`: Base template.

### Components
- `src/components/Hero.tsx`: Landing section with terminal effect.
- `src/components/About.tsx`: Premium Bento Grid profile section.
- `src/components/Projects.tsx`: Project showcase grid.
- `src/components/Footer.tsx`: (Currently integrated in App.tsx) Social links and copyright.

---

## 🔗 File Dependencies

| File | Depends On | Used By |
| --- | --- | --- |
| `src/App.tsx` | `Hero.tsx`, `About.tsx`, `Projects.tsx`, `index.css` | - |
| `src/components/About.tsx` | `index.css`, `lucide-react`, `framer-motion` | `src/App.tsx` |
| `src/components/Hero.tsx` | `index.css`, `framer-motion` | `src/App.tsx` |
| `src/components/Projects.tsx` | `index.css` | `src/App.tsx` |
| `src/index.css` | - | All Components |

---

## 🚀 Active Modes
- **Development**: `npm run dev`
- **Build**: `npm run build`
- **Preview**: `npm run preview`
