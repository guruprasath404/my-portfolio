import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import profileImage from '../assets/WhatsApp Image 2026-11-01 at 10.50.54 PM.jpeg';
import ParticleBackground from './ParticleBackground';
import TextScramble from './TextScramble';
import useMagnetic from '../hooks/useMagnetic';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const subRef = useRef(null);

  // Magnetic button refs
  const viewWorkRef = useMagnetic(0.3, 120);
  const contactRef = useMagnetic(0.3, 120);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: 'ease-out' });

    // GSAP entrance timeline for hero text
    const tl = gsap.timeline({ delay: 2.4 }); // after preloader

    tl.fromTo(
      headingRef.current,
      { y: 80, opacity: 0, clipPath: 'inset(100% 0 0 0)' },
      { y: 0, opacity: 1, clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'power4.out' }
    );

    tl.fromTo(
      subRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.6'
    );
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const socialLinks = [
    {
      label: 'GitHub',
      href: 'https://github.com/guruprasath404',
      icon: faGithub,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/guru-prasath-s-a4176a380',
      icon: faLinkedinIn,
    },
  ];

  return (
    <section id="home" ref={sectionRef} className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background Photo */}
      <img
        src={profileImage}
        alt="Guru Prasad portrait"
        className="absolute inset-0 w-full h-full object-cover object-center z-0 opacity-90"
      />

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/30 z-[1] pointer-events-none" />

      {/* Interactive Particle Network */}
      <ParticleBackground />

      {/* Main Content Layout */}
      <div className="absolute inset-0 z-20 px-6 pb-20 md:pb-[8%] md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row justify-end md:justify-between items-start md:items-end text-left w-full">
        {/* Left Side: Biography Texts */}
        <div className="flex flex-col items-start text-left max-w-2xl w-full">
          <div ref={headingRef} style={{ opacity: 0 }}>
            <h1 className="text-white text-4xl md:text-6xl font-black mb-4 tracking-tight leading-[1.1]">
              Hi, I'm <br />
              <TextScramble
                text="Guru Prasath S"
                className="text-transparent [-webkit-text-stroke:1.5px_white] hover:[-webkit-text-stroke:1.5px_#ff2a2a] transition-all duration-500"
                as="span"
                speed={25}
                revealDelay={50}
              />
            </h1>
          </div>
          <div ref={subRef} style={{ opacity: 0 }}>
            <p className="text-white text-base md:text-xl font-bold mb-8 max-w-md drop-shadow-md opacity-90 leading-relaxed">
              Securing digital systems while building scalable cloud solutions.
            </p>

            <div className="flex flex-row flex-wrap items-center gap-3 w-full">
              <button
                ref={viewWorkRef}
                onClick={() => scrollToSection('services')}
                className="px-6 py-3 text-sm md:text-base rounded-full bg-white text-black font-black hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 shadow-md cursor-pointer relative overflow-hidden group"
              >
                <span className="relative z-10">View My Work</span>
                <div className="absolute inset-0 bg-[#ff2a2a] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-0" />
                <span className="absolute inset-0 flex items-center justify-center text-white font-black opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10">
                  View My Work
                </span>
              </button>
              <button
                ref={contactRef}
                onClick={() => scrollToSection('contact')}
                className="px-6 py-3 text-sm md:text-base rounded-full bg-black/40 border border-white text-white font-black hover:bg-[#ff2a2a] hover:border-[#ff2a2a] transition-all duration-300 backdrop-blur-md cursor-pointer"
              >
                Contact Me
              </button>
            </div>

            <div className="mt-5 flex items-center gap-3">
              {socialLinks.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/10 hover:shadow-[0_12px_30px_rgba(255,42,42,0.22)]"
                >
                  <FontAwesomeIcon icon={icon} className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Down Bouncing Arrow */}
      <div
        data-aos="fade-up"
        data-aos-delay="800"
        className="hidden md:block absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 pointer-events-none"
      >
        <div className="animate-bounce">
          <svg
            className="w-6 h-6 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
