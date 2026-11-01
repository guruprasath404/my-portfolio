import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';
import TextScramble from './TextScramble';
import ScrollRevealText from './ScrollRevealText';

// Step Card Sub-component
function StepCard({ number, title, text, className, aosDelay, aosType, pathLength, containerRef }) {
  const cardRef = useRef(null);
  const [isActive, setIsActive] = useState(false);

  useMotionValueEvent(pathLength, 'change', (latest) => {
    if (!cardRef.current || !containerRef.current) return;
    const cardRect = cardRef.current.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();
    const relativeTop = cardRect.top - containerRect.top;
    const containerHeight = containerRect.height;
    
    // Trigger scroll-glow state when the line reaches the card's center height
    const cardTriggerPoint = relativeTop + 50;
    const scrollPixelValue = latest * containerHeight;
    
    if (scrollPixelValue >= cardTriggerPoint && !isActive) {
      setIsActive(true);
    } else if (scrollPixelValue < cardTriggerPoint && isActive) {
      setIsActive(false);
    }
  });

  return (
    <div
      ref={cardRef}
      data-aos={aosType || 'fade-up'}
      data-aos-delay={aosDelay}
      className={`w-72 sm:w-80 rounded-[2rem] p-2 relative flex flex-col items-center hover:scale-[1.02] transition-all duration-700 z-10 ${className} ${
        isActive
          ? 'bg-[#ff2a2a] border-[#ff2a2a] shadow-[0_20px_50px_rgba(255,42,42,0.4)]'
          : 'bg-white border border-gray-200 shadow-[0_15px_40px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]'
      }`}
    >
      {/* Small top circular indicator (looks like a clip/screw hole) */}
      <div className="w-5 h-5 bg-gradient-to-br from-gray-300 to-gray-100 rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] absolute top-4 border border-gray-300 z-10 flex items-center justify-center">
        <div className="w-2 h-2 bg-gray-800 rounded-full opacity-20" />
      </div>

      <div
        className={`w-full h-full rounded-[1.5rem] mt-8 p-8 flex flex-col min-h-[220px] transition-colors duration-700 ${
          isActive ? 'bg-red-700/50' : 'bg-[#f4f4f4]'
        }`}
      >
        <span
          className={`text-xl font-bold mb-2 font-serif italic transition-colors duration-700 ${
            isActive ? 'text-red-200' : 'text-gray-400'
          }`}
        >
          {number}
        </span>
        <h3
          className={`text-2xl font-black mb-3 tracking-tight transition-colors duration-700 ${
            isActive ? 'text-white' : 'text-gray-900'
          }`}
        >
          <TextScramble text={title} speed={20} revealDelay={40} />
        </h3>
        <p
          className={`text-sm leading-relaxed font-medium transition-colors duration-700 ${
            isActive ? 'text-red-100' : 'text-gray-500'
          }`}
        >
          {text}
        </p>
      </div>
    </div>
  );
}

export default function Services() {
  const containerRef = useRef(null);

  // Measure scroll progress relative to this section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center']
  });

  // Smooth the scroll line drawing using a spring
  const pathLengthSpring = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.001
  });

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section
      id="services"
      ref={containerRef}
      className="bg-white pt-28 pb-36 px-6 md:px-12 w-full relative overflow-hidden font-sans bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px]"
    >
      <div className="max-w-6xl mx-auto relative md:h-[1350px]">
        
        {/* Left Floating Info Header */}
        <div
          data-aos="fade-up"
          className="md:absolute top-10 left-0 md:w-[450px] z-20 mb-16 md:mb-0"
        >
          <div className="inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-8 shadow-sm bg-white">
            Workflow & Method
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-[1.1] mb-6 tracking-tight relative">
            <TextScramble
              text="How I secure systems & build cloud networks"
              as="span"
              speed={15}
              revealDelay={30}
            />
            <svg
              className="absolute -bottom-10 right-10 w-12 h-12 text-gray-800"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M4 4 Q 10 10 15 15 M 15 15 L 10 15 M 15 15 L 15 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </h2>
          <ScrollRevealText
            text="I follow a structured, defensive, and highly technical approach to audit, design, and protect cloud infrastructure and backend systems."
            className="text-gray-500 text-base md:text-lg max-w-sm font-medium leading-relaxed mt-12"
            stagger={0.04}
            start="top 80%"
            end="top 50%"
          />
        </div>

        {/* Desktop Custom Bezier Drawing Line */}
        <svg
          className="hidden md:block absolute top-0 left-0 w-full h-[1350px] pointer-events-none z-0"
          viewBox="0 0 1000 1350"
          preserveAspectRatio="none"
        >
          {/* Background Grey Path */}
          <path
            d="M 650,200 C 400,300 200,400 300,600 C 400,800 750,750 700,950 C 650,1150 400,1150 300,1200"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="2"
            strokeDasharray="8 10"
          />
          
          {/* Mask for Scroll Line Drawing */}
          <mask id="path-mask">
            <motion.path
              d="M 650,200 C 400,300 200,400 300,600 C 400,800 750,750 700,950 C 650,1150 400,1150 300,1200"
              fill="none"
              stroke="white"
              strokeWidth="20"
              style={{ pathLength: pathLengthSpring }}
            />
          </mask>
          
          {/* Animated Active Red Path */}
          <path
            d="M 650,200 C 400,300 200,400 300,600 C 400,800 750,750 700,950 C 650,1150 400,1150 300,1200"
            fill="none"
            stroke="#ff2a2a"
            strokeWidth="2"
            strokeDasharray="8 10"
            mask="url(#path-mask)"
            className="drop-shadow-sm"
          />
        </svg>

        {/* Mobile Vertical Dotted Drawing Line */}
        <svg
          className="md:hidden absolute top-0 left-[50%] -translate-x-1/2 w-4 h-[100%] pointer-events-none z-0"
          viewBox="0 0 4 100"
          preserveAspectRatio="none"
        >
          <path
            d="M 2,0 L 2,100"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="4"
            strokeDasharray="4 6"
            vectorEffect="non-scaling-stroke"
          />
          <mask id="path-mask-mobile">
            <motion.path
              d="M 2,0 L 2,100"
              fill="none"
              stroke="white"
              strokeWidth="4"
              style={{ pathLength: pathLengthSpring }}
              vectorEffect="non-scaling-stroke"
            />
          </mask>
          <path
            d="M 2,0 L 2,100"
            fill="none"
            stroke="#ff2a2a"
            strokeWidth="4"
            strokeDasharray="4 6"
            mask="url(#path-mask-mobile)"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Absolute Floating Step Cards Grid */}
        <div className="flex flex-col gap-8 md:gap-12 items-center md:block relative z-10 w-full pt-4 md:pt-0 pb-12 md:pb-0">
          <StepCard
            number="01"
            title="Assess"
            text="Performing vulnerability assessments, inspecting cloud setups, threat modeling, and identifying risk patterns or open network ports."
            className="md:absolute md:top-[10px] md:right-[5%] lg:right-[10%] rotate-2 md:rotate-6"
            aosType="fade-left"
            aosDelay="100"
            pathLength={pathLengthSpring}
            containerRef={containerRef}
          />
          
          <StepCard
            number="02"
            title="Design"
            text="Designing secure backend topologies, formulating AWS IAM roles & VPC network separations, and deploying strict Firebase security policies."
            className="md:absolute md:top-[450px] md:left-[5%] lg:left-[10%] -rotate-2 md:-rotate-6"
            aosType="fade-right"
            aosDelay="200"
            pathLength={pathLengthSpring}
            containerRef={containerRef}
          />
          
          <StepCard
            number="03"
            title="Defend"
            text="Automating security tests using Python, deploying threat alerts, securing endpoints, and monitoring application logs for continuous defense."
            className="md:absolute md:top-[880px] md:right-[5%] lg:right-[10%] rotate-2 md:rotate-6"
            aosType="fade-left"
            aosDelay="300"
            pathLength={pathLengthSpring}
            containerRef={containerRef}
          />
        </div>

      </div>
    </section>
  );
}
