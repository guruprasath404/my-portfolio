import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * SectionTransition component
 * Wraps a section and adds smooth GSAP ScrollTrigger entrance animations
 * 
 * Props:
 * - children: Section content
 * - className: CSS classes
 * - direction: 'up', 'left', 'right', 'scale' (default: 'up')
 * - stagger: Stagger child animations (default: 0.1)
 * - start: ScrollTrigger start (default: 'top 85%')
 */
export default function SectionTransition({
  children,
  className = '',
  direction = 'up',
  stagger = 0.1,
  start = 'top 85%',
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const getFromVars = () => {
      switch (direction) {
        case 'left':
          return { x: -80, opacity: 0 };
        case 'right':
          return { x: 80, opacity: 0 };
        case 'scale':
          return { scale: 0.9, opacity: 0 };
        case 'up':
        default:
          return { y: 60, opacity: 0 };
      }
    };

    const getToVars = () => {
      switch (direction) {
        case 'left':
        case 'right':
          return { x: 0, opacity: 1 };
        case 'scale':
          return { scale: 1, opacity: 1 };
        case 'up':
        default:
          return { y: 0, opacity: 1 };
      }
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start,
        toggleActions: 'play none none reverse',
      },
    });

    tl.fromTo(
      el,
      getFromVars(),
      {
        ...getToVars(),
        duration: 1,
        ease: 'power3.out',
      }
    );

    return () => {
      tl.kill();
    };
  }, [direction, stagger, start]);

  return (
    <div ref={ref} className={className} style={{ willChange: 'transform, opacity' }}>
      {children}
    </div>
  );
}
