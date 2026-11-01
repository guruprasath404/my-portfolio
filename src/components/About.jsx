import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AOS from 'aos';
import 'aos/dist/aos.css';
import profileImage from '../assets/profile.jpg';
import TextScramble from './TextScramble';
import ScrollRevealText from './ScrollRevealText';
import SectionTransition from './SectionTransition';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const polaroidRef = useRef(null);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    // Parallax polaroid on scroll
    if (polaroidRef.current && sectionRef.current) {
      gsap.to(polaroidRef.current, {
        y: -40,
        rotation: 3,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }
  }, []);

  return (
    <section id="about" ref={sectionRef} className="bg-[#ff2a2a] pt-28 pb-44 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">
        {/* Left Side: Hanging Polaroid Photo */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0">
          <div ref={polaroidRef} data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* The string/wire */}
            <div className="absolute -top-32 left-1/2 w-0.5 h-40 bg-black transform -translate-x-1/2 shadow-inner z-0" />

            {/* The clip/clamp */}
            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)] flex flex-col items-center pt-1">
              <div className="w-4 h-1 bg-gray-500 rounded-full mb-1" />
              <div className="w-3.5 h-3.5 bg-black/80 rounded-full border border-gray-400" />
            </div>

            {/* The Polaroid frame */}
            <div className="bg-gray-950 w-full max-w-[280px] rounded-2xl p-4 shadow-[0_20px_40px_rgba(0,0,0,0.5)] relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500 border border-white/10 group">
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-950 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-white/20 rounded-full shadow-inner" />
              </div>
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-900 border-2 border-transparent">
                <img
                  src={profileImage}
                  alt="Guru Prasath S"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              {/* Polaroid signature caption */}
              <div className="mt-4 text-center text-white/50 font-mono text-xs tracking-wider">
                <TextScramble text="GURU PRASATH S" speed={20} revealDelay={30} />
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Biography and Tech Stack */}
        <SectionTransition direction="right" className="flex-1 text-white mt-8 md:mt-0 relative z-20">
          <h2 className="text-5xl md:text-7xl font-black text-black mb-6 tracking-tighter">
            <TextScramble text="Hello!" as="span" speed={20} revealDelay={60} className="hover:text-white transition-colors duration-300" />
          </h2>

          <ScrollRevealText
            text="Hi, my name is Guru Prasath S, a Cybersecurity student at EASA COLLEGE OF ENGINEERING AND TECHNOLOGY. I am a cloud enthusiast with a strong interest in ethical hacking, secure application development, and cloud networks. I continuously explore threat detection, penetration testing, and security best practices to safeguard digital environments."
            className="text-lg md:text-xl font-bold mb-12 leading-relaxed max-w-3xl text-red-50"
            stagger={0.03}
            start="top 80%"
            end="top 40%"
          />

          {/* SVG Tech Stack Logos */}
          <div className="flex items-center flex-wrap gap-8 md:gap-12 mt-8">
            {/* AWS Logo */}
            <div
              data-aos="zoom-in"
              data-aos-delay="300"
              className="w-20 h-20 md:w-24 md:h-24 bg-black/20 hover:bg-black/40 rounded-2xl p-4 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-2 cursor-pointer shadow-xl border border-white/5 group"
              title="AWS Cloud Services"
            >
              <svg className="w-full h-full text-white fill-current group-hover:text-amber-500 transition-colors" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.69 13.93c-.63.48-1.57.72-2.82.72-1.39 0-2.45-.33-3.17-1a4.29 4.29 0 01-1.07-3.17c0-1.42.36-2.5 1.09-3.24.73-.74 1.76-1.12 3.09-1.12.83 0 1.51.12 2.04.35.53.24.96.6 1.28 1.07l-1.39 1.15c-.46-.57-1.11-.86-1.92-.86-.68 0-1.22.21-1.61.64s-.59 1.09-.59 1.99c0 1.83.7 2.75 2.11 2.75.92 0 1.63-.35 2.11-1.05v-1.17h-2.11v-1.63h3.96v4.61h-1.02z" />
              </svg>
            </div>

            {/* Firebase Logo */}
            <div
              data-aos="zoom-in"
              data-aos-delay="450"
              className="w-20 h-20 md:w-24 md:h-24 bg-black/20 hover:bg-black/40 rounded-2xl p-4 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-2 cursor-pointer shadow-xl border border-white/5 group"
              title="Firebase Backend Services"
            >
              <svg className="w-full h-full text-white fill-current group-hover:text-orange-500 transition-colors" viewBox="0 0 24 24">
                <path d="M16 2.012a.75.75 0 00-1.233-.538l-8.625 7.645a.75.75 0 00.32 1.272l4.896 1.049-5.183 9.071a.75.75 0 001.233.829l10.236-17.915a.75.75 0 00-.32-1.272L12.35 1.137l3.65.875z" />
              </svg>
            </div>

            {/* Python / Linux Code Logo */}
            <div
              data-aos="zoom-in"
              data-aos-delay="600"
              className="w-20 h-20 md:w-24 md:h-24 bg-black/20 hover:bg-black/40 rounded-2xl p-4 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-2 cursor-pointer shadow-xl border border-white/5 group"
              title="Python & Linux Shell Automation"
            >
              <svg className="w-full h-full text-white fill-current group-hover:text-cyan-400 transition-colors" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5h-2v-2h2v2zm0-4h-2V7h2v5.5z" />
              </svg>
            </div>
          </div>
        </SectionTransition>
      </div>

      {/* Decorative Wave Wave SVG at the bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>

      {/* Pulsing Star SVG Background Icons */}
      <div className="absolute top-10 right-10 md:right-20 text-black opacity-15 animate-pulse-slow">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
        </svg>
      </div>
      <div className="absolute bottom-32 left-4 md:left-20 text-black opacity-15 animate-pulse-slow" style={{ animationDelay: '1s' }}>
        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
        </svg>
      </div>
    </section>
  );
}
