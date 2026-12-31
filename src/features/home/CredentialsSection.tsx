import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import {
  Sparkles,
  Compass,
  Layout,
  Cpu,
  Globe,
  Workflow,
  ShieldCheck
} from 'lucide-react';

interface CredentialsSectionProps {
  onOpenAuditModal?: () => void;
}

export const CredentialsSection: React.FC<CredentialsSectionProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  // 15+ Years Counter State (general digital marketing experience — founder profile)
  const [count, setCount] = useState<number>(0);
  const [hasCompleted, setHasCompleted] = useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCount(15);
      setHasCompleted(true);
      return;
    }

    if (isInView && !hasCompleted) {
      let start = 0;
      const duration = 1600;
      const steps = 15;
      const stepTime = duration / steps;

      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start >= 15) {
          clearInterval(timer);
          setHasCompleted(true);
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, prefersReducedMotion, hasCompleted]);

  return (
    <section
      ref={containerRef}
      id="credentials"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#050B18] via-[#0A192F] to-[#050B18] text-white overflow-hidden border-b border-[#C5A059]/20"
    >
      {/* Background Ambient Radial Glows */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#1877F2]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 translate-x-1/3 w-[500px] h-[500px] bg-[#C5A059]/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-navy-grid pointer-events-none opacity-40" />

      {/* Connected Gold Line Overlay across section */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-25"
        preserveAspectRatio="none"
        viewBox="0 0 1440 400"
      >
        <defs>
          <linearGradient id="stripGoldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1877F2" stopOpacity="0.1" />
            <stop offset="30%" stopColor="#C5A059" stopOpacity="0.5" />
            <stop offset="70%" stopColor="#D4AF37" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#1877F2" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <motion.path
          d="M 0 200 Q 360 120 720 200 T 1440 200"
          fill="none"
          stroke="url(#stripGoldGrad)"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
        />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-14 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B172A] border border-[#C5A059]/40 text-[#D4AF37] text-xs font-mono font-bold uppercase tracking-widest shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>EXPERIENCE. STRATEGY. TECHNICAL CAPABILITY.</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight max-w-4xl">
            Experience that connects{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C5A059]">
              strategy, technology and digital execution.
            </span>
          </h2>

          <div className="max-w-3xl space-y-3 text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
            <p>
              Digital transformation requires more than individual digital deliverables. It requires an understanding of business objectives, technology requirements, user experiences and practical implementation.
            </p>
            <p>
              MK Digitalverse brings together digital strategy, website development, software solutions, AI and automation to support organisations in building stronger digital foundations.
            </p>
          </div>
        </motion.div>

        {/* Unified Experience & Capability Glass Container */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="rounded-3xl bg-[#081324]/85 border border-[#C5A059]/35 shadow-2xl backdrop-blur-xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#C5A059]/5 via-transparent to-[#1877F2]/5 pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 divide-[#C5A059]/20">

            {/* 01: 15+ Years of Digital Marketing Experience (Founder Background — General) */}
            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-4 relative md:border-r md:border-b border-[#C5A059]/20">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-extrabold text-[#D4AF37] uppercase tracking-widest px-2.5 py-0.5 rounded bg-[#C5A059]/15 border border-[#C5A059]/30">
                  EXPERIENCE 01
                </span>
                <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
              </div>

              <div className="py-1">
                <div className="flex items-baseline">
                  <span className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight tabular-nums drop-shadow-[0_0_20px_rgba(212,175,55,0.35)]">
                    {count}
                  </span>
                  <span className="text-3xl sm:text-4xl font-display font-extrabold text-[#D4AF37] ml-0.5">
                    +
                  </span>
                  <span className="text-sm font-mono font-extrabold text-[#D4AF37] uppercase tracking-wider ml-2">
                    YEARS
                  </span>
                </div>
                <h3 className="text-base font-bold text-white font-display mt-2">
                  15+ Years of Digital Marketing Experience
                </h3>
              </div>

              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                Reflects founder-led digital marketing experience across general digital initiatives and strategy — not 15+ years of healthcare-specific experience.
              </p>
            </div>

            {/* 02: Digital Strategy & Planning */}
            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-4 relative lg:border-r md:border-b border-[#C5A059]/20">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-extrabold text-[#D4AF37] uppercase tracking-widest px-2.5 py-0.5 rounded bg-[#C5A059]/15 border border-[#C5A059]/30">
                  CAPABILITY 02
                </span>
                <Compass className="w-4 h-4 text-[#D4AF37]" />
              </div>

              <div className="py-1 space-y-2">
                <div className="w-9 h-9 rounded-lg bg-[#1877F2]/20 border border-[#1877F2]/40 flex items-center justify-center text-[#1877F2]">
                  <Compass className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-white font-display">
                  Digital Strategy &amp; Planning
                </h3>
              </div>

              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                Aligning organisational objectives, audience information needs, communication responsibilities and technology priorities into structured roadmaps.
              </p>
            </div>

            {/* 03: Website Design & Development */}
            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-4 relative md:border-r lg:border-r-0 md:border-b border-[#C5A059]/20">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-extrabold text-[#D4AF37] uppercase tracking-widest px-2.5 py-0.5 rounded bg-[#C5A059]/15 border border-[#C5A059]/30">
                  CAPABILITY 03
                </span>
                <Layout className="w-4 h-4 text-[#D4AF37]" />
              </div>

              <div className="py-1 space-y-2">
                <div className="w-9 h-9 rounded-lg bg-[#C5A059]/15 border border-[#C5A059]/35 flex items-center justify-center text-[#D4AF37]">
                  <Layout className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-white font-display">
                  Website Design &amp; Development
                </h3>
              </div>

              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                Engineering accessible, responsive websites and clear information architectures that present organisational details accurately across devices.
              </p>
            </div>

            {/* 04: AI & Automation */}
            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-4 relative lg:border-r md:border-b lg:border-b-0 border-[#C5A059]/20">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-extrabold text-[#D4AF37] uppercase tracking-widest px-2.5 py-0.5 rounded bg-[#C5A059]/15 border border-[#C5A059]/30">
                  CAPABILITY 04
                </span>
                <Cpu className="w-4 h-4 text-[#D4AF37]" />
              </div>

              <div className="py-1 space-y-2">
                <div className="w-full h-9 relative flex items-center">
                  <svg className="w-full h-full" viewBox="0 0 160 36">
                    <line x1="15" y1="18" x2="55" y2="10" stroke="#1877F2" strokeWidth="1.5" opacity="0.5" />
                    <line x1="15" y1="18" x2="55" y2="28" stroke="#1877F2" strokeWidth="1.5" opacity="0.5" />
                    <line x1="55" y1="10" x2="105" y2="18" stroke="#D4AF37" strokeWidth="1.5" opacity="0.7" />
                    <line x1="55" y1="28" x2="105" y2="18" stroke="#1877F2" strokeWidth="1.5" opacity="0.5" />
                    <line x1="105" y1="18" x2="145" y2="18" stroke="#D4AF37" strokeWidth="1.5" opacity="0.7" />
                    <circle cx="15" cy="18" r="4" fill="#1877F2" />
                    <circle cx="55" cy="10" r="4" fill="#3B82F6" />
                    <circle cx="55" cy="28" r="4" fill="#1877F2" />
                    <circle cx="105" cy="18" r="6" fill="#D4AF37" />
                    <circle cx="145" cy="18" r="4" fill="#D4AF37" />
                    <motion.circle
                      cx="15"
                      cy="18"
                      r="2.5"
                      fill="#FFFFFF"
                      animate={{
                        cx: [15, 55, 105, 145],
                        cy: [18, 10, 18, 18]
                      }}
                      transition={{
                        duration: 2.8,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-white font-display">
                  AI &amp; Automation
                </h3>
              </div>

              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                Thoughtfully governed AI and automation workflows designed to support suitable administrative processes with appropriate human oversight.
              </p>
            </div>

            {/* 05: Digital Platforms & SaaS */}
            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-4 relative md:border-r border-[#C5A059]/20">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-extrabold text-[#D4AF37] uppercase tracking-widest px-2.5 py-0.5 rounded bg-[#C5A059]/15 border border-[#C5A059]/30">
                  CAPABILITY 05
                </span>
                <Globe className="w-4 h-4 text-[#D4AF37]" />
              </div>

              <div className="py-1 space-y-2">
                <div className="w-9 h-9 rounded-lg bg-[#1877F2]/20 border border-[#1877F2]/40 flex items-center justify-center text-[#1877F2]">
                  <Globe className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-white font-display">
                  Digital Platforms &amp; SaaS
                </h3>
              </div>

              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                Developing structured web platforms, portals and software solutions shaped around actual organisational workflows and operational needs.
              </p>
            </div>

            {/* 06: Performance-Driven Digital Execution */}
            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-4 relative">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-extrabold text-[#D4AF37] uppercase tracking-widest px-2.5 py-0.5 rounded bg-[#C5A059]/15 border border-[#C5A059]/30">
                  CAPABILITY 06
                </span>
                <Workflow className="w-4 h-4 text-[#D4AF37]" />
              </div>

              <div className="py-1 space-y-2">
                <div className="w-9 h-9 rounded-lg bg-[#C5A059]/15 border border-[#C5A059]/35 flex items-center justify-center text-[#D4AF37]">
                  <Workflow className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-white font-display">
                  Performance-Driven Digital Execution
                </h3>
              </div>

              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                Structured implementation, functional validation and ongoing refinement focused on dependable digital systems rather than short-term promises.
              </p>
            </div>

          </div>
        </motion.div>

        {/* Transparency Note */}
        <p className="text-center text-xs text-slate-400 max-w-3xl mx-auto mt-8 leading-relaxed">
          We distinguish general digital experience from healthcare-specific engagements and do not claim unverified institutional partnerships, awards, regulatory certifications or guaranteed outcomes.
        </p>

      </div>
    </section>
  );
};
