import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const glowRef = useRef(null);
  const trailRefs = useRef([]);
  const pos = useRef({ x: -100, y: -100 });
  const isVisible = useRef(false);

  useEffect(() => {
    // Only show custom cursor on non-touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const glow = glowRef.current;

    // GSAP quickTo for ultra-smooth following
    const xDot = gsap.quickTo(dot, 'x', { duration: 0.15, ease: 'power2.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.15, ease: 'power2.out' });
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.4, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.4, ease: 'power3.out' });
    const xGlow = gsap.quickTo(glow, 'x', { duration: 0.6, ease: 'power3.out' });
    const yGlow = gsap.quickTo(glow, 'y', { duration: 0.6, ease: 'power3.out' });

    const handleMouseMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };

      if (!isVisible.current) {
        isVisible.current = true;
        gsap.to([dot, ring, glow], { opacity: 1, duration: 0.3 });
      }

      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
      xGlow(e.clientX);
      yGlow(e.clientY);
    };

    const handleMouseLeave = () => {
      isVisible.current = false;
      gsap.to([dot, ring, glow], { opacity: 0, duration: 0.3 });
    };

    const handleMouseEnter = () => {
      isVisible.current = true;
      gsap.to([dot, ring, glow], { opacity: 1, duration: 0.3 });
    };

    // Detect interactive elements for cursor state changes
    const handleElementHover = () => {
      gsap.to(ring, { scale: 1.8, borderColor: '#ff2a2a', duration: 0.3 });
      gsap.to(dot, { scale: 0.5, backgroundColor: '#ff2a2a', duration: 0.3 });
      gsap.to(glow, { scale: 1.5, opacity: 0.6, duration: 0.3 });
    };

    const handleElementLeave = () => {
      gsap.to(ring, { scale: 1, borderColor: 'rgba(255,255,255,0.5)', duration: 0.3 });
      gsap.to(dot, { scale: 1, backgroundColor: '#ff2a2a', duration: 0.3 });
      gsap.to(glow, { scale: 1, opacity: 0.3, duration: 0.3 });
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Add hover listeners to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, [data-cursor-hover]');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleElementHover);
      el.addEventListener('mouseleave', handleElementLeave);
    });

    // MutationObserver to catch dynamically added elements
    const observer = new MutationObserver(() => {
      const newInteractiveElements = document.querySelectorAll('a, button, [data-cursor-hover]');
      newInteractiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleElementHover);
        el.removeEventListener('mouseleave', handleElementLeave);
        el.addEventListener('mouseenter', handleElementHover);
        el.addEventListener('mouseleave', handleElementLeave);
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    // Hide default cursor
    document.body.style.cursor = 'none';
    document.querySelectorAll('a, button').forEach(el => {
      el.style.cursor = 'none';
    });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleElementHover);
        el.removeEventListener('mouseleave', handleElementLeave);
      });
      observer.disconnect();
      document.body.style.cursor = '';
    };
  }, []);

  return (
    <div className="custom-cursor-container" style={{ pointerEvents: 'none', position: 'fixed', top: 0, left: 0, zIndex: 999999 }}>
      {/* Glow effect */}
      <div
        ref={glowRef}
        style={{
          position: 'fixed',
          top: -30,
          left: -30,
          width: 60,
          height: 60,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,42,42,0.4) 0%, rgba(255,42,42,0) 70%)',
          opacity: 0,
          pointerEvents: 'none',
          mixBlendMode: 'screen',
          filter: 'blur(8px)',
        }}
      />
      {/* Outer ring */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: -20,
          left: -20,
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: '1.5px solid rgba(255,255,255,0.5)',
          opacity: 0,
          pointerEvents: 'none',
          transition: 'border-color 0.3s',
        }}
      />
      {/* Inner dot */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: -5,
          left: -5,
          width: 10,
          height: 10,
          borderRadius: '50%',
          backgroundColor: '#ff2a2a',
          opacity: 0,
          pointerEvents: 'none',
          boxShadow: '0 0 10px rgba(255,42,42,0.6), 0 0 20px rgba(255,42,42,0.3)',
        }}
      />
    </div>
  );
}
