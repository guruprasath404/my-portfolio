import React from 'react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#111111] text-[#d4d4d4] py-16 px-6 md:px-12 w-full font-mono text-[10px] md:text-xs tracking-widest flex flex-col justify-between min-h-[50vh]">
      {/* Top Row: 3-column grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 w-full font-medium">
        {/* Left */}
        <div className="flex flex-col gap-1">
          <p>Cybersecurity &amp; Cloud Engineering</p>
          <p>Ethical Hacking, AWS, Firebase</p>
          <p>Secure Application Development</p>
        </div>
        {/* Center */}
        <div className="flex flex-col gap-1 md:items-center">
          <p>Currently pursuing B.E. — Cybersecurity</p>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="underline hover:text-white transition-colors mt-1 underline-offset-4 decoration-1"
          >
            View Work
          </a>
        </div>
        {/* Right */}
        <div className="flex flex-col gap-1 md:items-end">
          <p>Coimbatore, India</p>
          <p>{year}</p>
        </div>
      </div>

      {/* Giant Name (center watermark) */}
      <div className="w-full flex justify-center items-center py-20 md:py-24 overflow-hidden">
        <h2 className="text-[14vw] md:text-[12vw] leading-none font-sans font-black tracking-tighter lowercase select-none text-[#f4f4f4] w-full text-center">
          guru prasath
        </h2>
      </div>

      {/* Bottom Row: 3-column grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 w-full items-end font-medium">
        {/* Left */}
        <div className="flex flex-col gap-6">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="underline hover:text-white transition-colors underline-offset-4 decoration-1 font-bold"
          >
            Contact
          </a>
          <p className="text-white/60 font-mono text-[9px] md:text-[10px]">
            © {year} Guru Prasath S | Built with React &amp; Vite
          </p>
        </div>

        {/* Center */}
        <div className="flex flex-col gap-1 md:items-center">
          <a
            href="mailto:guruprasath.s269@gmail.com"
            className="underline hover:text-white transition-colors underline-offset-4 decoration-1 lowercase"
          >
            guruprasath.s269@gmail.com
          </a>
        </div>

        {/* Right */}
        <div className="flex flex-col gap-1 md:items-end">
          <a
            href="https://www.linkedin.com/in/guru-prasath-s-a4176a380"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white transition-colors underline-offset-4 decoration-1"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/guruprasath404"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white transition-colors underline-offset-4 decoration-1 mt-1"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
