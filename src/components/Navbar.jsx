import React, { useEffect, useState } from 'react';
import useMagnetic from '../hooks/useMagnetic';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const connectRef = useMagnetic(0.25, 80);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

  // Observer to update active nav state based on section visibility
  useEffect(() => {
    const sections = ['home', 'about', 'services', 'projects', 'contact'];
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false);
    
    let actualId = targetId.toLowerCase();
    if (actualId === 'skills') actualId = 'services';
    
    const element = document.getElementById(actualId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isOpen
          ? 'bg-[#ff2a2a] py-4'
          : isScrolled
          ? 'bg-black/90 backdrop-blur-md py-4 border-b border-white/10'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="text-white text-2xl font-black tracking-tight group"
          >
            <span className="inline-block transition-transform duration-300 group-hover:scale-110">Guru</span>
            <span className="text-[#ff2a2a] font-serif inline-block transition-transform duration-300 group-hover:rotate-180 group-hover:scale-150">.</span>
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex space-x-8">
          {navItems.map((item) => {
            const id = item.toLowerCase();
            const actualId = id === 'skills' ? 'services' : id;
            const isActive = activeSection === actualId;
            return (
              <a
                key={item}
                href={`#${actualId}`}
                onClick={(e) => handleLinkClick(e, actualId)}
                className={`text-sm font-medium relative group transition-colors duration-300 ${
                  isActive ? 'text-white font-bold' : 'text-white/80 hover:text-white'
                }`}
              >
                <span className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5">
                  {item}
                </span>
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-[#ff2a2a] transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </a>
            );
          })}
        </div>

        {/* Desktop Hire Me CTA */}
        <div className="hidden md:block">
          <a
            ref={connectRef}
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="px-6 py-2.5 rounded-full bg-white/10 border border-white/20 text-white font-semibold hover:bg-white/20 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all duration-300 backdrop-blur-md cursor-pointer inline-block"
          >
            Connect
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none p-2"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#ff2a2a] border-t border-white/10 py-6 flex flex-col items-center gap-6 shadow-xl animate-fadeIn">
          {navItems.map((item, idx) => {
            const id = item.toLowerCase();
            const actualId = id === 'skills' ? 'services' : id;
            return (
              <a
                key={item}
                href={`#${actualId}`}
                onClick={(e) => handleLinkClick(e, actualId)}
                className="text-white text-lg font-bold hover:text-black/80 transition-colors"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                {item}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="px-6 py-2 rounded-full bg-white text-black font-bold hover:bg-gray-100 transition-colors"
          >
            Connect
          </a>
        </div>
      )}
    </nav>
  );
}
