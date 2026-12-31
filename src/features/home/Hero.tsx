import React, { useState } from 'react';
import { IndustryType } from '../../types';
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  TrendingUp, 
  Play,
  X,
  Activity,
  Building2,
  Lock
} from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  activeIndustry?: IndustryType;
  onSelectIndustry?: (ind: IndustryType) => void;
  onOpenAuditModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenAuditModal
}) => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  return (
    <section id="hero" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-[#050B18] text-white border-b border-[#C5A059]/20">
      
      {/* Background Radial Glow Effects & Gold Ribbon SVG */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] bg-gradient-to-tr from-[#1877F2]/15 via-[#C5A059]/10 to-transparent rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-navy-grid pointer-events-none opacity-40" />

      {/* Signature Animated Gold Connection Ribbon / Path */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-30" 
        preserveAspectRatio="none"
        viewBox="0 0 1440 800"
      >
        <defs>
          <linearGradient id="goldRibbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C5A059" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#1877F2" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <motion.path
          d="M -100 250 Q 350 100 720 380 T 1540 200"
          fill="none"
          stroke="url(#goldRibbonGrad)"
          strokeWidth="2.5"
          strokeDasharray="8 8"
          initial={{ strokeDashoffset: 100 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.path
          d="M -50 450 Q 500 650 900 300 T 1500 550"
          fill="none"
          stroke="url(#goldRibbonGrad)"
          strokeWidth="1.5"
          initial={{ strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: -100 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Eyebrow Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-start mb-8"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0B172A]/90 border border-[#C5A059]/35 shadow-lg">
            <span className="flex h-2 w-2 rounded-full bg-[#D4AF37]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              HEALTHCARE DIGITAL GROWTH & TECHNOLOGY PARTNER
            </span>
          </div>
        </motion.div>

        {/* Two-Column Desktop Hero Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center mb-16">
          
          {/* Left Column: Headline, Narrative & Primary CTAs */}
          <motion.div 
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            
            {/* Primary H1 Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.12]">
              Healthcare is changing.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C5A059] underline decoration-[#C5A059]/40 underline-offset-8">
                Your digital approach should evolve with it.
              </span>
            </h1>

            {/* Strategic Supporting Copy */}
            <div className="space-y-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl font-normal">
              <p>
                Healthcare organisations need more than an online presence. They need digital experiences that communicate institutional information clearly, support patient understanding and strengthen the way their organisation operates.
              </p>
              <p>
                MK Digitalverse helps healthcare organisations build a stronger digital foundation through strategic digital experiences, responsible communication, website engineering, intelligent technology and AI-powered operational systems.
              </p>
              <p className="text-sm text-slate-300">
                We bring together strategy, technology and digital execution to help healthcare organisations become more informative, accessible, efficient and digitally mature.
              </p>
            </div>

            {/* Core Outcome Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-w-xl">
              <div className="mk-card-dark flex items-center gap-2.5 text-xs font-semibold text-slate-200 p-3.5 rounded-xl bg-[#0B172A]/85 border border-[#C5A059]/25">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Responsible Healthcare Communication</span>
              </div>
              <div className="mk-card-dark flex items-center gap-2.5 text-xs font-semibold text-slate-200 p-3.5 rounded-xl bg-[#0B172A]/85 border border-[#C5A059]/25">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Digital Presence & Institutional Credibility</span>
              </div>
              <div className="mk-card-dark flex items-center gap-2.5 text-xs font-semibold text-slate-200 p-3.5 rounded-xl bg-[#0B172A]/85 border border-[#C5A059]/25">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Patient Education & Information Experiences</span>
              </div>
              <div className="mk-card-dark flex items-center gap-2.5 text-xs font-semibold text-slate-200 p-3.5 rounded-xl bg-[#0B172A]/85 border border-[#C5A059]/25">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>AI-Powered Digital Operations</span>
              </div>
            </div>

            {/* Primary Action CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onOpenAuditModal}
                className="btn-gold-primary px-8 py-4 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-3 cursor-pointer group"
              >
                <Sparkles className="w-4 h-4 text-[#0A192F]" />
                <span>Discuss Your Digital Priorities</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <a
                href="#growth-system"
                className="px-8 py-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 bg-[#0B172A]/90 text-white border border-[#C5A059]/35 hover:bg-[#102240] hover:border-[#D4AF37]/70 transition-all duration-250"
              >
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>Explore Our Approach</span>
              </a>
            </div>

            {/* Video Preview Trigger / Executive Note */}
            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => setIsVideoModalOpen(true)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer group"
              >
                <span className="w-8 h-8 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#D4AF37] group-hover:scale-110 transition-transform flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
                <span className="underline decoration-slate-400 underline-offset-4 group-hover:decoration-white">
                  Watch 15s Executive Overview
                </span>
              </button>
              <span className="text-slate-500">•</span>
              <span className="text-xs text-slate-400 font-medium">Confidential Discovery Process</span>
            </div>

          </motion.div>

          {/* Right Column: Premium Healthcare Visual with Animated Floating Growth Indicator */}
          <motion.div 
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            
            {/* Primary Healthcare Environment Visual */}
            <div className="relative rounded-2xl overflow-hidden border border-[#C5A059]/40 shadow-2xl group bg-[#0B172A]">
              <motion.img
                src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1000&q=80"
                alt="Executive Healthcare Leadership & Clinical Excellence Environment"
                referrerPolicy="no-referrer"
                className="w-full h-[420px] sm:h-[480px] object-cover object-center"
                initial={{ scale: 1.04 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.1, ease: "easeOut" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-transparent to-transparent" />

              {/* Top Video Preview Badge Overlay */}
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => setIsVideoModalOpen(true)}
                  className="px-3 py-1.5 rounded-full bg-[#050B18]/90 backdrop-blur-md border border-[#C5A059]/40 text-white text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 hover:bg-[#0B172A] transition-all cursor-pointer shadow-lg"
                >
                  <Play className="w-3 h-3 text-[#D4AF37] fill-current" />
                  <span>Executive Briefing</span>
                </button>
              </div>

              {/* Bottom Image Caption */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0A192F]/90 border border-white/10 backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs font-bold text-white mb-0.5">
                  <Building2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Healthcare Digital &amp; Technology Partner</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Supporting digital presence, institutional information, responsible communication, and technology-enabled operations.
                </p>
              </div>
            </div>

            {/* Floating Digital Capability Focus Card */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: [0, -8, 0], opacity: 1 }}
              transition={{ 
                y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                opacity: { duration: 0.8, delay: 0.4 }
              }}
              className="absolute -bottom-6 -left-4 sm:-left-6 p-5 rounded-2xl bg-[#0A192F]/95 border border-[#C5A059]/40 shadow-2xl backdrop-blur-xl w-[280px] sm:w-[320px] space-y-3 z-20"
            >
              
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-[#D4AF37]" />
                    <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                      Capability Focus
                    </span>
                  </div>
                  <span className="text-[9px] text-amber-300/80 font-mono ml-6">Digital Foundation Areas</span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-[#C5A059]/15 border border-[#C5A059]/30 text-amber-300 font-mono text-[10px] font-bold uppercase">
                  <span>Overview</span>
                </div>
              </div>

              {/* Neutral Connected Foundation Motif SVG (no trend/performance claim) */}
              <div className="h-8 w-full relative pt-1">
                <svg className="w-full h-full" viewBox="0 0 280 28" aria-hidden="true">
                  <defs>
                    <linearGradient id="capabilityLineGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#C5A059" stopOpacity="0.4" />
                      <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#1877F2" stopOpacity="0.6" />
                    </linearGradient>
                  </defs>
                  <motion.line
                    x1="18"
                    y1="14"
                    x2="262"
                    y2="14"
                    stroke="url(#capabilityLineGrad)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.4, ease: "easeOut" }}
                  />
                  {[18, 66.8, 115.6, 164.4, 213.2, 262].map((cx, i) => (
                    <circle
                      key={i}
                      cx={cx}
                      cy="14"
                      r="4"
                      fill="#0A192F"
                      stroke={i % 2 === 0 ? '#D4AF37' : '#3B82F6'}
                      strokeWidth="2"
                    />
                  ))}
                </svg>
              </div>

              <div className="grid grid-cols-1 gap-1.5 text-xs font-medium">
                {[
                  'Digital Presence',
                  'Institutional Information',
                  'Responsible Communication',
                  'Patient Education',
                  'Technology & Automation',
                  'Digital Experience'
                ].map((label) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-900/80 border border-white/5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    <span className="text-slate-200">{label}</span>
                  </div>
                ))}
              </div>

            </motion.div>

          </motion.div>

        </div>

      </div>

      {/* Video Modal Placeholder */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#0A192F] border border-[#C5A059]/40 rounded-2xl max-w-2xl w-full p-6 text-white relative shadow-2xl space-y-4">
            <button
              onClick={() => setIsVideoModalOpen(false)}
              aria-label="Close Video Modal"
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4AF37] font-mono">
              <Play className="w-4 h-4 fill-current" />
              <span>Executive Overview Preview</span>
            </div>

            <h3 className="text-xl font-bold text-white">
              Healthcare Digital Strategy &amp; Technology
            </h3>

            <div className="relative rounded-xl overflow-hidden bg-slate-900 aspect-video border border-white/10 flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80"
                alt="Healthcare Digital Strategy Overview"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-black/40">
                <div className="w-16 h-16 rounded-full bg-[#C5A059] text-[#0A192F] flex items-center justify-center shadow-2xl mb-3 font-bold">
                  <Play className="w-7 h-7 fill-current ml-1" />
                </div>
                <div className="text-sm font-bold text-white">Overview Briefing Coming Soon</div>
                <p className="text-xs text-slate-300 max-w-md mt-1">
                  An overview of how digital presence, responsible communication, patient education, and technology-enabled operations support healthcare organisations.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-slate-400">Confidential Overview • Strategy &amp; Technology</span>
              <button
                onClick={() => {
                  setIsVideoModalOpen(false);
                  onOpenAuditModal();
                }}
                className="btn-gold-primary px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Discuss Your Digital Priorities
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
