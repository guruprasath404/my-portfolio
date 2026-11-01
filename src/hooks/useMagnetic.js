import { useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';

/**
 * Magnetic effect hook for buttons/elements
 * Makes elements attract toward the cursor on hover
 * 
 * Usage: const magnetRef = useMagnetic(strength, radius)
 * Then: <button ref={magnetRef}>...</button>
 */
export default function useMagnetic(strength = 0.4, radius = 100) {
  const ref = useRef(null);

  const handleMouseMove = useCallback((e) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    if (distance < radius) {
      const pull = (radius - distance) / radius;
      gsap.to(el, {
        x: deltaX * strength * pull,
        y: deltaY * strength * pull,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  }, [strength, radius]);

  const handleMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.4)',
    });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave]);

  return ref;
}
