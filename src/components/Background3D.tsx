import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export const Background3D: React.FC = () => {
  // useRef instead of useState — zero re-renders on mouse move
  const mousePosRef = useRef({ x: -1000, y: -1000 });
  const cursorGlowRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();
  const orbY1 = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const orbY2 = useTransform(scrollYProgress, [0, 1], [0, -360]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      mousePosRef.current = { x: e.clientX, y: e.clientY };

      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {/* Perspective grid floor */}
      <div style={{
        position: 'absolute',
        bottom: '-10%',
        left: '-10%',
        width: '120%',
        height: '55%',
        perspective: '1200px',
        opacity: 0.08,
      }}>
        <div style={{
          width: '100%',
          height: '100%',
          backgroundImage: 'linear-gradient(rgba(14,165,233,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,233,0.3) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          transform: 'rotateX(60deg) translateY(-200px)',
          transformOrigin: 'top center',
        }} />
      </div>

      {/* Floating orb 1 */}
      <motion.div
        style={{
          position: 'absolute',
          top: '15%',
          left: '10%',
          width: '38vw',
          height: '38vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(14, 165, 233, 0.06) 0%, transparent 70%)',
          filter: 'blur(70px)',
          y: orbY1,
        }}
      />

      {/* Floating orb 2 */}
      <motion.div
        style={{
          position: 'absolute',
          top: '55%',
          right: '5%',
          width: '30vw',
          height: '30vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(14, 165, 233, 0.04) 0%, transparent 70%)',
          filter: 'blur(90px)',
          y: orbY2,
        }}
      />

      {/* Cursor glow — direct DOM update, no re-renders */}
      <div
        ref={cursorGlowRef}
        style={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(14, 165, 233, 0.025) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(50px)',
          willChange: 'transform',
          transition: 'transform 0.15s ease-out',
          zIndex: 1,
        }}
      />
    </div>
  );
};
