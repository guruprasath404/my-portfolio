import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import TiltCard from './TiltCard';
import TextScramble from './TextScramble';
import SectionTransition from './SectionTransition';
import useMagnetic from '../hooks/useMagnetic';

export default function Projects() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const projectList = [
    {
      title: "Cybersecurity Threat Detection Project",
      category: "Security & Vulnerability",
      description: "A security monitoring system that parses network packets and alert logs to identify threat signatures, brute-force patterns, and network anomalies.",
      technologies: ["Python", "Linux", "Nmap", "Wireshark"],
      icon: (
        <svg className="w-8 h-8 text-[#ff2a2a]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      ),
      link: "https://github.com/guruprasath404"
    },
    {
      title: "AWS Cloud Project",
      category: "Cloud Architecture",
      description: "Deployed scalable hosting setups on AWS featuring secure virtual private networks (VPCs), strict identity access control (IAM), and static S3 asset pipelines.",
      technologies: ["AWS Services", "IAM", "EC2", "S3", "VPC"],
      icon: (
        <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.333-7.243 5.902 5.902 0 01-2.24-2.766 5.502 5.502 0 00-10.782.525A4.5 4.5 0 002.25 15z" />
        </svg>
      ),
      link: "https://github.com/guruprasath404"
    },
    {
      title: "Firebase Web Application",
      category: "Real-time Application",
      description: "Developed a secure full-stack web dashboard that implements user authentication and a real-time synchronized database with custom security rule checks.",
      technologies: ["Firebase", "JavaScript", "HTML5", "CSS3", "Security Rules"],
      icon: (
        <svg className="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.2 1.907 1.05 2.03 2.15l1.274 11.464c.123 1.1-.656 2.064-1.756 2.15l-14.28.006c-1.1-.006-1.879-.97-1.756-2.15L4.377 5.471c.123-1.1.93-1.95 2.03-2.15l5.593-.91a1.5 1.5 0 01.38 0l5.593.91zM9 10.5v3.75m6-3.75v3.75m-3-5.25v6.75" />
        </svg>
      ),
      link: "https://github.com/guruprasath404"
    }
  ];

  return (
    <section id="projects" className="py-28 px-6 md:px-12 lg:px-24 bg-black border-t border-white/10 relative overflow-hidden font-sans">
      {/* Subtle floating vector shapes in background */}
      <div className="absolute top-1/3 left-1/4 w-32 h-32 rounded-full bg-red-950/20 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-40 h-40 rounded-full bg-cyan-950/20 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionTransition direction="up">
          <div className="flex flex-col items-start gap-4 mb-20 animate-fadeIn">
            <div className="inline-block border border-white/20 rounded-full px-5 py-1.5 text-xs text-white/60 font-bold uppercase tracking-widest bg-white/5">
              Portfolio
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-none">
              <TextScramble text="Featured Projects" as="span" speed={25} revealDelay={50} />
            </h2>
            <div className="w-16 h-1 bg-[#ff2a2a] rounded-full mt-2" />
          </div>
        </SectionTransition>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectList.map((project, idx) => (
            <TiltCard
              key={idx}
              intensity={12}
              scale={1.03}
              className="group relative rounded-3xl bg-[#111] border border-white/10 p-8 flex flex-col justify-between h-full transition-all duration-500 hover:shadow-[0_20px_55px_rgba(255,42,42,0.15)] hover:border-[#ff2a2a]/30 cursor-default"
              data-aos="fade-up"
              data-aos-delay={100 * (idx + 1)}
            >
              <div>
                {/* Icon & Category Pill */}
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-[#ff2a2a]/10 transition-colors duration-300 group-hover:rotate-12 transform">
                    {project.icon}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-white/70 group-hover:bg-[#ff2a2a]/20 group-hover:text-white transition-colors duration-300 border border-white/5">
                    {project.category}
                  </span>
                </div>

                {/* Project Info */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#ff2a2a] transition-colors duration-300">
                  <TextScramble text={project.title} speed={20} revealDelay={30} />
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-6 font-normal">
                  {project.description}
                </p>
              </div>

              {/* Stack & Code Link */}
              <div>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-white/5 text-white/80 border border-white/5 hover:bg-[#ff2a2a]/20 hover:border-[#ff2a2a]/30 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <ProjectLink href={project.link} />
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectLink({ href }) {
  const linkRef = useMagnetic(0.2, 80);

  return (
    <a
      ref={linkRef}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-[#ff2a2a] group/link transition-colors cursor-pointer"
    >
      View on GitHub
      <svg className="w-4 h-4 transform transition-transform group-hover/link:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </a>
  );
}
