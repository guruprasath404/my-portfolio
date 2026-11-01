import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * ScrollRevealText component
 * Reveals text word-by-word or letter-by-letter as you scroll
 * 
 * Props:
 * - text: The text to reveal
 * - className: CSS classes
 * - as: Wrapper element (default: 'div')
 * - mode: 'word' or 'letter' (default: 'word')
 * - stagger: Delay between each element (default: 0.05)
 * - scrub: Whether to link animation to scroll position (default: true)
 * - start: ScrollTrigger start position (default: 'top 85%')
 * - end: ScrollTrigger end position (default: 'top 30%')
 */
export default function ScrollRevealText({
  text,
  className = '',
  as: Tag = 'div',
  mode = 'word',
  stagger = 0.05,
  scrub = true,
  start = 'top 85%',
  end = 'top 30%',
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const elements = container.querySelectorAll('.scroll-reveal-item');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start,
        end,
        scrub: scrub ? 1 : false,
        toggleActions: scrub ? undefined : 'play none none reverse',
      },
    });

    tl.fromTo(
      elements,
      {
        opacity: 0.15,
        y: mode === 'letter' ? 10 : 0,
        filter: 'blur(4px)',
      },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        stagger,
        duration: 0.5,
        ease: 'power2.out',
      }
    );

    return () => {
      tl.kill();
    };
  }, [text, mode, stagger, scrub, start, end]);

  const items = mode === 'word' ? text.split(' ') : text.split('');

  return (
    <Tag ref={containerRef} className={className} style={{ display: 'flex', flexWrap: 'wrap' }}>
      {items.map((item, i) => (
        <span
          key={i}
          className="scroll-reveal-item"
          style={{
            display: 'inline-block',
            marginRight: mode === 'word' ? '0.3em' : '0',
            whiteSpace: 'pre',
          }}
        >
          {item}
        </span>
      ))}
    </Tag>
  );
}
