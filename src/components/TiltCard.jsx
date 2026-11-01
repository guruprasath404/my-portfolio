import React, { useRef, useState, useCallback } from 'react';
import gsap from 'gsap';

/**
 * TiltCard component
 * Adds a 3D parallax tilt effect on hover
 * 
 * Props:
 * - children: Card content
 * - className: Additional CSS classes
 * - intensity: Tilt intensity (default: 15)
 * - glare: Enable glare effect (default: true)
 * - scale: Scale on hover (default: 1.02)
 */
export default function TiltCard({ children, className = '', intensity = 15, glare = true, scale = 1.02, ...props }) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const percentX = (e.clientX - centerX) / (rect.width / 2);
    const percentY = (e.clientY - centerY) / (rect.height / 2);

    const rotateX = -percentY * intensity;
    const rotateY = percentX * intensity;

    gsap.to(card, {
      rotateX,
      rotateY,
      scale,
      duration: 0.4,
      ease: 'power2.out',
      transformPerspective: 800,
    });

    if (glare && glareRef.current) {
      const glareX = (percentX + 1) / 2 * 100;
      const glareY = (percentY + 1) / 2 * 100;
      gsap.to(glareRef.current, {
        background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 40%, transparent 80%)`,
        opacity: 1,
        duration: 0.3,
      });
    }
  }, [intensity, glare, scale]);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;

    setIsHovered(false);
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.6,
      ease: 'elastic.out(1, 0.5)',
    });

    if (glare && glareRef.current) {
      gsap.to(glareRef.current, { opacity: 0, duration: 0.3 });
    }
  }, [glare]);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  return (
    <div
      ref={cardRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{ transformStyle: 'preserve-3d', willChange: 'transform', position: 'relative' }}
      {...props}
    >
      {children}
      {glare && (
        <div
          ref={glareRef}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            borderRadius: 'inherit',
            pointerEvents: 'none',
            opacity: 0,
            zIndex: 50,
          }}
        />
      )}
    </div>
  );
}
