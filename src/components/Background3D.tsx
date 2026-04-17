import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export const Background3D: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  
  // Parallax for orbs based on scroll
  const orbY1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const orbY2 = useTransform(scrollYProgress, [0, 1], [0, -400]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, overflow: 'hidden' }}>
      {/* 3D Perspective Grid */}
      <div style={{ 
        position: 'absolute', 
        bottom: '-10%', 
        left: '-10%', 
        width: '120%', 
        height: '60%', 
        perspective: '1000px',
        opacity: 0.15
      }}>
        <div style={{ 
          width: '100%', 
          height: '100%', 
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          transform: 'rotateX(60deg) translateY(-200px)',
          transformOrigin: 'top center',
        }} />
      </div>

      {/* Floating Glow Orbs */}
      <motion.div 
        style={{ 
          position: 'absolute', 
          top: '20%', 
          left: '15%', 
          width: '40vw', 
          height: '40vw', 
          borderRadius: '50%', 
          background: 'radial-gradient(circle, rgba(0, 118, 255, 0.08) 0%, transparent 70%)',
          filter: 'blur(80px)',
          y: orbY1
        }}
      />
      <motion.div 
        style={{ 
          position: 'absolute', 
          top: '50%', 
          right: '5%', 
          width: '35vw', 
          height: '35vw', 
          borderRadius: '50%', 
          background: 'radial-gradient(circle, rgba(0, 118, 255, 0.05) 0%, transparent 70%)',
          filter: 'blur(100px)',
          y: orbY2
        }}
      />

      {/* Interactive Cursor Glow */}
      <motion.div 
        animate={{ 
          x: mousePos.x - 200, 
          y: mousePos.y - 200 
        }}
        transition={{ type: "spring", damping: 30, stiffness: 100 }}
        style={{ 
          position: 'absolute', 
          width: '400px', 
          height: '400px', 
          background: 'radial-gradient(circle, rgba(0, 118, 255, 0.03) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          pointerEvents: 'none',
          zIndex: 2
        }}
      />
    </div>
  );
};
