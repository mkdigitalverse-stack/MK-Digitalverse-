import React from 'react';
import { 
  AlertTriangle, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  Activity, 
  Sparkles,
  ShieldCheck,
  Building2,
  FileText,
  Compass,
  Layers,
  Cpu
} from 'lucide-react';
import { motion } from 'motion/react';

interface ProblemSectionProps {
  onOpenAuditModal: () => void;
  variant?: 'environment' | 'challenges';
}

export const HealthcareProblemSection: React.FC<ProblemSectionProps> = ({ 
  onOpenAuditModal,
  variant = 'environment'
}) => {
  if (variant === 'challenges') {
    return (
      <section id="healthcare-challenges" className="py-20 md:py-28 bg-[#FFFFFF] text-[#0A192F] relative border-b border-[#0A192F]/10 overflow-hidden">
        <div className="absolute inset-0 bg-cream-grid pointer-events-none opacity-40" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F2EB] border border-[#C5A059]/40 text-[#8B6B23] text-xs font-bold uppercase tracking-widest shadow-xs">
              <AlertTriangle className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>UNDERSTANDING THE DIGITAL GAPS</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#0A192F] tracking-tight leading-[1.12]">
              Your clinical capabilities deserve a digital environment that{' '}
              <span className="gold-text-gradient">reflects their quality.</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-2xl mx-auto">
              Many healthcare organisations have established clinical capabilities, experienced teams and important institutional services. However, their digital environment may not always communicate this information clearly or support the processes surrounding their organisation. We help identify opportunities across four areas.
            </p>
          </div>

          {/* 4 Challenge Areas Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            
            {/* 01. Digital Presence Challenges */}
            <div className="p-8 rounded-3xl bg-[#FDFBF7] border border-[#0A192F]/10 shadow-lg space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#8B6B23] px-3 py-1 rounded bg-[#C5A059]/15">
                  01
                </span>
                <Compass className="w-5 h-5 text-[#8B6B23]" />
              </div>
              <h3 className="text-xl font-display font-bold text-[#0A192F]">
                Digital Presence Challenges
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>Outdated or difficult-to-navigate websites.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>Fragmented institutional information.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>Poor mobile website experiences.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>Difficult-to-find department and facility information.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>Digital platforms that do not reflect the organisation's current identity.</span>
                </li>
              </ul>
            </div>

            {/* 02. Credibility & Communication Challenges */}
            <div className="p-8 rounded-3xl bg-[#FDFBF7] border border-[#0A192F]/10 shadow-lg space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#8B6B23] px-3 py-1 rounded bg-[#C5A059]/15">
                  02
                </span>
                <ShieldCheck className="w-5 h-5 text-[#8B6B23]" />
              </div>
              <h3 className="text-xl font-display font-bold text-[#0A192F]">
                Credibility & Communication Challenges
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>Inconsistent institutional or professional information.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>Unclear presentation of departments and facilities.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>Unstructured digital communication.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>Educational information that lacks clarity or appropriate review.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>Digital experiences that do not communicate the organisation's identity effectively.</span>
                </li>
              </ul>
            </div>

            {/* 03. Patient Information Experience Challenges */}
            <div className="p-8 rounded-3xl bg-[#FDFBF7] border border-[#0A192F]/10 shadow-lg space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#8B6B23] px-3 py-1 rounded bg-[#C5A059]/15">
                  03
                </span>
                <FileText className="w-5 h-5 text-[#8B6B23]" />
              </div>
              <h3 className="text-xl font-display font-bold text-[#0A192F]">
                Patient Information Experience Challenges
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>Complex healthcare information.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>Poorly organised educational resources.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>Difficulty accessing administrative information.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>Disconnected website journeys.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>Information that is difficult to understand or navigate.</span>
                </li>
              </ul>
            </div>

            {/* 04. Operations & Technology Challenges */}
            <div className="p-8 rounded-3xl bg-[#FDFBF7] border border-[#0A192F]/10 shadow-lg space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#8B6B23] px-3 py-1 rounded bg-[#C5A059]/15">
                  04
                </span>
                <Cpu className="w-5 h-5 text-[#8B6B23]" />
              </div>
              <h3 className="text-xl font-display font-bold text-[#0A192F]">
                Operations & Technology Challenges
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>Manual administrative coordination.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>Repetitive information enquiries.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>Disconnected digital workflows.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>Limited visibility into selected operational processes.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>Technology that is not effectively integrated into day-to-day work.</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Closing Statement */}
          <div className="max-w-3xl mx-auto p-8 rounded-3xl bg-[#050B18] text-white border border-[#C5A059]/30 text-center space-y-4 shadow-xl">
            <p className="text-base text-slate-200 leading-relaxed">
              Every organisation has different requirements. Understanding the existing digital environment is the first step towards identifying meaningful improvements and prioritising the right solutions.
            </p>
            <button
              type="button"
              onClick={onOpenAuditModal}
              className="btn-gold-primary px-8 py-3.5 rounded-xl text-xs uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Discuss Your Digital Priorities</span>
              <ArrowRight className="w-4 h-4 text-[#050B18]" />
            </button>
          </div>

        </div>
      </section>
    );
  }

  // Default variant: 'environment' (Section 02 — The Changing Healthcare Digital Environment)
  return (
    <section id="healthcare-environment" className="py-20 md:py-28 bg-[#FDFBF7] text-[#0A192F] relative border-b border-[#0A192F]/10 overflow-hidden">
      <div className="absolute inset-0 bg-cream-grid pointer-events-none opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F2EB] border border-[#C5A059]/40 text-[#8B6B23] text-xs font-bold uppercase tracking-widest shadow-xs">
            <Activity className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>THE EVOLVING HEALTHCARE LANDSCAPE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#0A192F] tracking-tight leading-[1.12]">
            Healthcare digital communication is <span className="gold-text-gradient">entering a new phase.</span>
          </h2>
        </div>

        {/* Narrative Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          <div className="lg:col-span-6 space-y-6 text-slate-700 text-base leading-relaxed">
            <h3 className="text-xl font-display font-bold text-[#0A192F]">
              The role of digital platforms in healthcare is evolving.
            </h3>
            <p>
              Healthcare organisations have traditionally used websites and digital channels to improve visibility, communicate services and connect with their audiences. However, healthcare communication carries responsibilities that extend beyond conventional marketing.
            </p>
            <p>
              Accuracy, transparency, patient privacy, professional accountability and appropriate health information are essential considerations when developing a healthcare organisation's digital presence.
            </p>
            <p>
              As the regulatory and professional environment evolves, healthcare organisations need to think more carefully about how information is presented, how digital experiences are designed and how technology is used.
            </p>
            <p className="font-semibold text-[#0A192F]">
              This creates an opportunity to move beyond disconnected digital activities towards a more considered, responsible and technology-enabled approach.
            </p>
          </div>

          <div className="lg:col-span-6 p-8 rounded-3xl bg-[#0A192F] text-white border border-[#C5A059]/40 shadow-2xl space-y-6">
            <h3 className="text-xl font-display font-bold text-white">
              The shift in healthcare's digital approach
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="space-y-3 p-5 rounded-2xl bg-rose-950/20 border border-rose-500/30">
                <span className="text-xs font-mono font-bold uppercase text-rose-300 block">
                  Earlier digital mindset
                </span>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-center gap-2"><span>•</span> Visibility and promotional activity</li>
                  <li className="flex items-center gap-2"><span>•</span> Engagement and campaign volume</li>
                  <li className="flex items-center gap-2"><span>•</span> Lead-focused thinking</li>
                  <li className="flex items-center gap-2"><span>•</span> Disconnected digital platforms</li>
                  <li className="flex items-center gap-2"><span>•</span> Short-term digital activities</li>
                </ul>
              </div>

              <div className="space-y-3 p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30">
                <span className="text-xs font-mono font-bold uppercase text-emerald-300 block">
                  A more considered digital approach
                </span>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-center gap-2"><span>•</span> Credible and accessible information</li>
                  <li className="flex items-center gap-2"><span>•</span> Responsible healthcare communication</li>
                  <li className="flex items-center gap-2"><span>•</span> Patient education and understanding</li>
                  <li className="flex items-center gap-2"><span>•</span> Connected digital experiences</li>
                  <li className="flex items-center gap-2"><span>•</span> Intelligent operational systems</li>
                  <li className="flex items-center gap-2"><span>•</span> Long-term digital development</li>
                </ul>
              </div>
            </div>

            <div className="pt-2 text-xs text-slate-300 italic border-t border-white/10 mt-4 pt-4">
              "This is not about assuming that every previous digital activity is inappropriate. It is about understanding the responsibilities of healthcare communication and building digital systems around accuracy, relevance, trust and organisational needs."
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
