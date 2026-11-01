import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';
import useMagnetic from '../hooks/useMagnetic';
import SectionTransition from './SectionTransition';

export default function Contact() {
  const sectionRef = useRef(null);
  const submitRef = useMagnetic(0.3, 100);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  // Parallax the giant "CONTACT" text upward as you scroll
  const y = useTransform(scrollYProgress, [0, 1], ['-20%', '30%']);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submit logic placeholder
    alert('Message sent! Thank you for reaching out.');
    e.target.reset();
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-[#0a0a0a] w-full min-h-screen relative overflow-hidden flex items-end pt-32 pb-0 border-t border-gray-900"
    >
      {/* Parallax Giant CONTACT Text (Background) */}
      <motion.div
        style={{ y }}
        className="absolute top-0 left-0 w-full h-full flex flex-col justify-start items-center overflow-hidden pointer-events-none z-0 pt-16 md:pt-12"
      >
        <h1
          className="text-[25vw] leading-[0.75] font-black text-white uppercase tracking-tighter select-none scale-y-[1.6] origin-top"
          style={{ fontFamily: "'Impact', 'Arial Black', sans-serif" }}
        >
          Contact
        </h1>
      </motion.div>

      {/* Foreground: Red Sliding Form Panel */}
      <div className="relative z-10 w-full flex justify-end items-end">
        <SectionTransition direction="up" className="w-full md:w-[85%] lg:w-[75%]">
          <div
            className="bg-[#ff2a2a] w-full p-8 md:p-16 text-white flex flex-col justify-between"
          >
            {/* Top Label */}
            <div className="text-xs font-bold tracking-[0.2em] mb-12 md:mb-20 uppercase opacity-90">
              Reach Us
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-12 md:gap-16 w-full">
              {/* Row 1: Name + Message */}
              <div className="flex flex-col md:flex-row gap-12 md:gap-20 w-full">
                {/* Left: Name Fields */}
                <div className="flex-1 flex flex-col gap-10">
                  <div className="relative group">
                    <input
                      type="text"
                      id="firstName"
                      placeholder="First Name"
                      className="w-full bg-transparent border-b border-white/40 pb-3 text-lg focus:outline-none focus:border-white transition-colors placeholder-white/70 font-medium rounded-none group-hover:border-white/70"
                      required
                    />
                    <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-white group-focus-within:w-full transition-all duration-500" />
                  </div>
                  <div className="relative group">
                    <input
                      type="text"
                      id="lastName"
                      placeholder="Last Name"
                      className="w-full bg-transparent border-b border-white/40 pb-3 text-lg focus:outline-none focus:border-white transition-colors placeholder-white/70 font-medium rounded-none group-hover:border-white/70"
                      required
                    />
                    <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-white group-focus-within:w-full transition-all duration-500" />
                  </div>
                  <div className="relative group">
                    <input
                      type="email"
                      id="email"
                      placeholder="Email"
                      className="w-full bg-transparent border-b border-white/40 pb-3 text-lg focus:outline-none focus:border-white transition-colors placeholder-white/70 font-medium rounded-none group-hover:border-white/70"
                      required
                    />
                    <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-white group-focus-within:w-full transition-all duration-500" />
                  </div>
                </div>

                {/* Right: Message */}
                <div className="flex-1 flex flex-col">
                  <div className="relative h-full flex flex-col group">
                    <textarea
                      id="message"
                      placeholder="Type your message here"
                      className="w-full h-full min-h-[180px] bg-transparent border-b border-white/40 pb-3 text-lg focus:outline-none focus:border-white transition-colors placeholder-white/70 font-medium resize-none rounded-none group-hover:border-white/70"
                      required
                    />
                    <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-white group-focus-within:w-full transition-all duration-500" />
                  </div>
                </div>
              </div>

              {/* Row 2: Consent + Submit */}
              <div className="flex flex-col md:flex-row gap-12 mt-4">
                {/* Checkbox Consent */}
                <div className="flex-1 flex items-start gap-4 text-sm font-medium text-white/90">
                  <input
                    type="checkbox"
                    id="permission"
                    className="mt-1 w-4 h-4 rounded-sm border-white/40 bg-transparent text-white focus:ring-white focus:ring-offset-0 cursor-pointer accent-white"
                    required
                  />
                  <label htmlFor="permission" className="cursor-pointer max-w-[280px] leading-snug">
                    I give permission to contact me at this email address.
                  </label>
                </div>

                {/* Right Side: Privacy note + CTA */}
                <div className="flex-1 flex flex-col gap-8 text-xs text-white/70 font-medium">
                  <p className="leading-relaxed max-w-[400px]">
                    Your details will only be used to respond to your inquiry and will never be shared with third parties.
                  </p>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-6">
                    <div className="flex flex-col gap-2 text-white/60 text-[10px]">
                      <a
                        href="mailto:guruprasath.s269@gmail.com"
                        className="underline hover:text-white transition-colors underline-offset-4 decoration-1 lowercase"
                      >
                        guruprasath.s269@gmail.com
                      </a>
                      <a
                        href="https://github.com/guruprasath404"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-white transition-colors underline-offset-4 decoration-1 lowercase"
                      >
                        github.com/guruprasath404
                      </a>
                      <a
                        href="https://www.linkedin.com/in/guru-prasath-s-a4176a380"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-white transition-colors underline-offset-4 decoration-1 lowercase"
                      >
                        linkedin.com/in/guru-prasath-s
                      </a>
                    </div>

                    <button
                      ref={submitRef}
                      type="submit"
                      className="px-8 py-3 rounded-full border border-white/40 text-white font-bold flex items-center justify-center gap-3 hover:bg-white hover:text-[#ff2a2a] transition-all duration-300 group whitespace-nowrap self-start sm:self-auto cursor-pointer relative overflow-hidden"
                    >
                      <span className="relative z-10 flex items-center gap-3">
                        Send
                        <svg
                          className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </SectionTransition>
      </div>
    </section>
  );
}
