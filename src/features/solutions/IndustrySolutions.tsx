import React from 'react';
import { 
  Building2, 
  Stethoscope, 
  Activity, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  Compass,
  Code2,
  Workflow,
  Award,
  Users
} from 'lucide-react';

interface IndustryProps {
  onOpenAuditModal: () => void;
}

export const IndustrySolutions: React.FC<IndustryProps> = ({ onOpenAuditModal }) => {
  return (
    <section id="expertise-experience" className="py-20 md:py-28 bg-[#FDFBF7] text-[#0A192F] relative border-b border-[#0A192F]/10 overflow-hidden">
      <div className="absolute inset-0 bg-cream-grid pointer-events-none opacity-50" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F2EB] border border-[#C5A059]/40 text-[#8B6B23] text-xs font-bold uppercase tracking-widest shadow-xs">
            <Compass className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>STRATEGY. TECHNOLOGY. EXECUTION.</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#0A192F] tracking-tight leading-[1.12]">
            Strategic thinking. Technical capability. <span className="gold-text-gradient">Responsible execution.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Healthcare digital development requires an understanding of institutional information, digital experiences, technology, operations and professional responsibilities. MK Digitalverse brings together digital strategy, website design and development, digital solutions, SaaS, AI and automation to help healthcare organisations build stronger digital foundations.
          </p>
        </div>

        {/* 5 Expertise Areas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          
          {/* 01. Strategic Understanding */}
          <div className="p-8 rounded-3xl bg-[#0B172A] text-white border border-[#C5A059]/30 shadow-xl space-y-4">
            <span className="text-xs font-mono font-bold text-[#D4AF37] px-2.5 py-1 rounded bg-[#C5A059]/20">
              01
            </span>
            <h3 className="text-xl font-display font-bold text-white">Strategic Understanding</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              We begin by understanding the organisation's digital presence, information requirements, audiences, communication needs and operational environment before recommending solutions.
            </p>
          </div>

          {/* 02. Technical Capabilities */}
          <div className="p-8 rounded-3xl bg-[#0B172A] text-white border border-[#C5A059]/30 shadow-xl space-y-4">
            <span className="text-xs font-mono font-bold text-[#D4AF37] px-2.5 py-1 rounded bg-[#C5A059]/20">
              02
            </span>
            <h3 className="text-xl font-display font-bold text-white">Technical Capabilities</h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-2">
              Our digital capabilities include:
            </p>
            <ul className="text-xs text-slate-300 space-y-1.5">
              <li>• Website design and development.</li>
              <li>• Digital platforms and solutions.</li>
              <li>• SaaS products.</li>
              <li>• AI and automation.</li>
              <li>• Information architecture.</li>
              <li>• Digital workflow development.</li>
            </ul>
          </div>

          {/* 03. Structured Methodology */}
          <div className="p-8 rounded-3xl bg-[#0B172A] text-white border border-[#C5A059]/30 shadow-xl space-y-4">
            <span className="text-xs font-mono font-bold text-[#D4AF37] px-2.5 py-1 rounded bg-[#C5A059]/20">
              03
            </span>
            <h3 className="text-xl font-display font-bold text-white">Structured Methodology</h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-2">
              Our working approach follows a structured process:
            </p>
            <ul className="text-xs text-slate-300 space-y-1.5">
              <li>• Discovery.</li>
              <li>• Assessment.</li>
              <li>• Strategy.</li>
              <li>• Implementation.</li>
              <li>• Validation.</li>
              <li>• Continuous improvement.</li>
            </ul>
          </div>

          {/* 04. Project Experience */}
          <div className="p-8 rounded-3xl bg-[#0B172A] text-white border border-[#C5A059]/30 shadow-xl space-y-4">
            <span className="text-xs font-mono font-bold text-[#D4AF37] px-2.5 py-1 rounded bg-[#C5A059]/20">
              04
            </span>
            <h3 className="text-xl font-display font-bold text-white">Project Experience</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              We bring experience in digital projects, website development and software solutions. We distinguish general digital project experience from healthcare-specific experience without claiming unverified credentials or specialist healthcare endorsements.
            </p>
          </div>

          {/* 05. Leadership and Delivery */}
          <div className="p-8 rounded-3xl bg-[#0B172A] text-white border border-[#C5A059]/30 shadow-xl space-y-4 md:col-span-2 lg:col-span-2">
            <span className="text-xs font-mono font-bold text-[#D4AF37] px-2.5 py-1 rounded bg-[#C5A059]/20">
              05
            </span>
            <h3 className="text-xl font-display font-bold text-white">Leadership and Delivery</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              We combine strategic thinking with technical execution and practical implementation. Our approach values transparent communication, clear responsibilities, realistic recommendations and solutions aligned with actual organisational requirements.
            </p>
          </div>

        </div>

        {/* Closing Statement */}
        <div className="max-w-3xl mx-auto p-8 rounded-3xl bg-[#0B172A] text-white border border-[#C5A059]/35 text-center space-y-4 shadow-xl">
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed italic">
            "We do not present ourselves as clinical or legal experts. We work alongside healthcare organisations and their authorised professionals to support digital strategy, technology and implementation."
          </p>
          <button
            type="button"
            onClick={onOpenAuditModal}
            className="btn-gold-primary px-8 py-3.5 rounded-xl text-xs uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Discuss Your Digital Priorities</span>
            <ArrowRight className="w-4 h-4 text-[#0A192F]" />
          </button>
        </div>

      </div>
    </section>
  );
};
