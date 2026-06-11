import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import AOS from 'aos';
import 'aos/dist/aos.css';
import profileImage from '../assets/profile.jpg';

export default function PremiumHero() {
  const topImageRef = useRef(null);
  const containerRef = useRef(null);
  const eyebrowRef = useRef(null);
  const headingRef = useRef(null);
  const subtextRef = useRef(null);
  const buttonsRef = useRef(null);
  
  // Mask state
  const maskObj = useRef({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 500,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 500,
    alpha: 1, // 1 = fully opaque top layer, 0 = transparent hole
    size: 200 // initial size, expands on hover
  }).current;

  // GSAP quickTo for smooth interpolation
  const xTo = useRef(null);
  const yTo = useRef(null);

  useEffect(() => {
    AOS.init({ duration: 1200, once: true, easing: 'ease-out-cubic' });
    
    const tl = gsap.timeline();
    
    tl.fromTo(eyebrowRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    );
    
    tl.fromTo(headingRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
      "-=0.8"
    );

    tl.fromTo(subtextRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
      "-=0.8"
    );
    
    tl.fromTo(buttonsRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
      "-=0.8"
    );
  }, []);

  useEffect(() => {
    // Initialize quickTo functions
    xTo.current = gsap.quickTo(maskObj, 'x', { duration: 0.6, ease: 'power3.out' });
    yTo.current = gsap.quickTo(maskObj, 'y', { duration: 0.6, ease: 'power3.out' });
    
    const updateMask = () => {
      if (topImageRef.current) {
        const { x, y, alpha, size } = maskObj;
        // Calculate mid alpha for smoother feathering
        const midAlpha = alpha + (1 - alpha) * 0.4;
        const outerAlpha = alpha + (1 - alpha) * 0.8;
        
        topImageRef.current.style.webkitMaskImage = `radial-gradient(circle ${size}px at ${x}px ${y}px, rgba(0,0,0,${alpha}) 0%, rgba(0,0,0,${midAlpha}) 30%, rgba(0,0,0,${outerAlpha}) 60%, rgba(0,0,0,1) 100%)`;
        topImageRef.current.style.maskImage = `radial-gradient(circle ${size}px at ${x}px ${y}px, rgba(0,0,0,${alpha}) 0%, rgba(0,0,0,${midAlpha}) 30%, rgba(0,0,0,${outerAlpha}) 60%, rgba(0,0,0,1) 100%)`;
      }
    };

    gsap.ticker.add(updateMask);

    return () => {
      gsap.ticker.remove(updateMask);
    };
  }, []);

  const handleMouseMove = (e) => {
    xTo.current(e.clientX);
    yTo.current(e.clientY);
  };

  const handleMouseEnter = () => {
    // Reveal the hole (shows the bottom-layer holographic scan underneath)
    gsap.to(maskObj, {
      alpha: 0,
      size: 380,
      duration: 0.8,
      ease: 'power2.out',
      overwrite: 'auto'
    });
  };

  const handleMouseLeave = () => {
    // Smooth cinematic dissolve back to original
    gsap.to(maskObj, {
      alpha: 1,
      size: 200,
      duration: 1.5,
      ease: 'power3.inOut',
      overwrite: 'auto'
    });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={containerRef}
      className="relative w-full h-screen bg-slate-50 overflow-hidden flex items-center justify-center cursor-default"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      id="home"
    >
      {/* Background Glows for Holographic Atmosphere */}
      <div data-aos="fade-up" className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <div className="w-[70vw] h-[70vh] rounded-full bg-cyan-200/20 mix-blend-multiply blur-[120px] animate-pulse" style={{ animationDuration: '6s' }}></div>
        <div className="absolute w-[50vw] h-[50vh] rounded-full bg-emerald-200/20 mix-blend-multiply blur-[100px] animate-pulse" style={{ animationDuration: '8s' }}></div>
      </div>

      {/* BOTTOM LAYER: Cybernetic Holographic Scan (Unmasked) */}
      <img 
        data-aos="fade-up"
        data-aos-delay="100"
        src={profileImage} 
        alt="Holographic Identity Scan"
        className="absolute inset-0 w-full h-full object-cover object-center md:object-contain pointer-events-none z-10"
        style={{
          filter: 'invert(0.9) sepia(1) saturate(6) hue-rotate(185deg) brightness(0.8) contrast(1.4)',
        }}
      />

      {/* TOP LAYER: Clean Portrait (Masked) */}
      <img 
        data-aos="fade-up"
        data-aos-delay="200"
        ref={topImageRef}
        src={profileImage} 
        alt="Guru Prasath S"
        className="absolute inset-0 w-full h-full object-cover object-center md:object-contain pointer-events-none z-20"
        style={{
          WebkitMaskImage: `radial-gradient(circle 200px at 50% 50%, black 0%, black 100%)`,
          maskImage: `radial-gradient(circle 200px at 50% 50%, black 0%, black 100%)`,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat'
        }}
      />

      {/* TEXT OVERLAY */}
      <div className="absolute bottom-16 md:bottom-24 left-8 md:left-16 z-30 flex flex-col gap-3 pointer-events-none max-w-2xl">
        <span 
          ref={eyebrowRef}
          className="text-emerald-600 font-bold uppercase tracking-[0.25em] text-xs md:text-sm opacity-0"
        >
          Cybersecurity & Cloud Enthusiast
        </span>
        <h1 
          ref={headingRef}
          className="text-black text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] opacity-0"
        >
          Guru Prasath S
        </h1>
        <p 
          ref={subtextRef}
          className="text-gray-600 text-base md:text-lg lg:text-xl font-normal leading-relaxed mt-1 opacity-0 max-w-lg"
        >
          Securing digital systems while building scalable cloud solutions.
        </p>
        
        <div ref={buttonsRef} className="flex items-center gap-6 mt-4 opacity-0 pointer-events-auto">
          <button 
            onClick={() => scrollToSection('projects')}
            className="bg-[#0f172a] hover:bg-black text-white px-8 py-3 rounded-full font-medium transition-colors cursor-pointer shadow-sm"
          >
            Explore Work
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="flex items-center gap-2 text-gray-500 hover:text-black font-medium transition-colors group cursor-pointer"
          >
            Get in Touch
            <svg className="w-4 h-4 fill-none stroke-current stroke-2 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1 opacity-60 text-xs tracking-widest uppercase text-gray-400 font-medium">
        <span className="animate-bounce">↓</span>
        Scroll
      </div>
    </section>
  );
}

