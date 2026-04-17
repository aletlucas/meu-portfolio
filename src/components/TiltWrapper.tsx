import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export const TiltWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isMobile, setIsMobile] = useState(false);

    // Initial mouse positions
    const x = useMotionValue(0.5);
    const y = useMotionValue(0.5);

    // Spring physics for smoothness
    const springConfig = { damping: 30, stiffness: 100, mass: 1 };
    const rotateX = useSpring(useTransform(y, [0, 1], [3, -3]), springConfig); // Elegant, subtle tilt
    const rotateY = useSpring(useTransform(x, [0, 1], [-3, 3]), springConfig);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        
        const handleMouseMove = (e: MouseEvent) => {
            if (isMobile) return;
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;
            x.set(mouseX);
            y.set(mouseY);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("resize", checkMobile);
        };
    }, [x, y, isMobile]);

    if (isMobile) return <>{children}</>;

    return (
        <div style={{ perspective: "2000px" }}>
            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}
            >
                {children}
            </motion.div>
        </div>
    );
};
