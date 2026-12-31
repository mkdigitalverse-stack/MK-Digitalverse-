import React from 'react';
import { ShieldCheck, Building2, Stethoscope, Activity, UserCheck, ArrowRight } from 'lucide-react';

interface MatrixProps {
  onOpenAuditModal: () => void;
}

export const DifferentiationMatrix: React.FC<MatrixProps> = ({ onOpenAuditModal }) => {
  return (
    <section id="healthcare-audiences" className="py-20 md:py-28 bg-[#FDFBF7] text-[#0A192F] relative border-b border-[#0A192F]/10 overflow-hidden">
      <div className="absolute inset-0 bg-cream-grid pointer-events-none opacity-50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F2EB] border border-[#C5A059]/40 text-[#8B6B23] text-xs font-bold uppercase tracking-widest shadow-xs">
            <Building2 className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>HEALTHCARE ORGANISATIONS WE SUPPORT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#0A192F] tracking-tight leading-[1.12]">
            Digital solutions shaped around the <span className="gold-text-gradient">realities of healthcare organisations.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Different healthcare organisations have different information requirements, audiences, operational structures and technology needs. Our approach is to understand the organisation and develop appropriate digital solutions rather than apply a one-size-fits-all model.
          </p>
        </div>

        {/* 4 Audience Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          {/* Audience 01 — Hospitals and Healthcare Groups */}
          <div className="p-8 rounded-3xl bg-[#0B172A] text-white border border-[#C5A059]/35 shadow-xl space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#D4AF37] px-3 py-1 rounded bg-[#C5A059]/20 uppercase">
                Audience 01
              </span>
              <Building2 className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <h3 className="text-xl font-display font-bold text-white">
              Hospitals and Healthcare Groups
            </h3>
            <div className="space-y-2 pt-1 border-t border-white/10">
              <span className="text-xs font-mono uppercase text-slate-400 block font-bold">Support areas:</span>
              <ul className="text-xs text-slate-300 space-y-1.5">
                <li>• Institutional website design and development.</li>
                <li>• Department and facility information organisation.</li>
                <li>• Structured digital communication.</li>
                <li>• Digital platform development.</li>
                <li>• Suitable administrative technology and workflow improvements.</li>
              </ul>
            </div>
          </div>

          {/* Audience 02 — Clinics and Specialty Practices */}
          <div className="p-8 rounded-3xl bg-[#0B172A] text-white border border-[#C5A059]/35 shadow-xl space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#D4AF37] px-3 py-1 rounded bg-[#C5A059]/20 uppercase">
                Audience 02
              </span>
              <Stethoscope className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <h3 className="text-xl font-display font-bold text-white">
              Clinics and Specialty Practices
            </h3>
            <div className="space-y-2 pt-1 border-t border-white/10">
              <span className="text-xs font-mono uppercase text-slate-400 block font-bold">Support areas:</span>
              <ul className="text-xs text-slate-300 space-y-1.5">
                <li>• Clinic website design and development.</li>
                <li>• Clear institutional and service information.</li>
                <li>• Appropriate patient education resources.</li>
                <li>• Digital information experiences.</li>
                <li>• Administrative communication systems.</li>
              </ul>
            </div>
          </div>

          {/* Audience 03 — Diagnostic and Healthcare Networks */}
          <div className="p-8 rounded-3xl bg-[#0B172A] text-white border border-[#C5A059]/35 shadow-xl space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#D4AF37] px-3 py-1 rounded bg-[#C5A059]/20 uppercase">
                Audience 03
              </span>
              <Activity className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <h3 className="text-xl font-display font-bold text-white">
              Diagnostic and Healthcare Networks
            </h3>
            <div className="space-y-2 pt-1 border-t border-white/10">
              <span className="text-xs font-mono uppercase text-slate-400 block font-bold">Support areas:</span>
              <ul className="text-xs text-slate-300 space-y-1.5">
                <li>• Accurate facility and service information.</li>
                <li>• Structured digital platforms.</li>
                <li>• Information management experiences.</li>
                <li>• Website and digital experience development.</li>
                <li>• Suitable workflow improvements.</li>
              </ul>
            </div>
          </div>

          {/* Audience 04 — Individual Registered Medical Practitioners */}
          <div className="p-8 rounded-3xl bg-[#0B172A] text-white border border-[#C5A059]/35 shadow-xl space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#D4AF37] px-3 py-1 rounded bg-[#C5A059]/20 uppercase">
                Audience 04
              </span>
              <UserCheck className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <h3 className="text-xl font-display font-bold text-white">
              Individual Registered Medical Practitioners
            </h3>
            <div className="space-y-2 pt-1 border-t border-white/10">
              <span className="text-xs font-mono uppercase text-slate-400 block font-bold">Support areas:</span>
              <ul className="text-xs text-slate-300 space-y-1.5">
                <li>• Factual professional information.</li>
                <li>• Permitted educational and academic resources.</li>
                <li>• Relevant administrative technology and digital systems.</li>
              </ul>
            </div>
            <p className="text-[11px] text-amber-300/90 italic pt-2 border-t border-white/10">
              Important professional boundary: We do not provide prohibited promotional personal branding or patient solicitation for individual Registered Medical Practitioners (RMPs). Our work in this area is limited to factual professional information and permitted educational or academic communication.
            </p>
          </div>

        </div>

        {/* Closing Statement & CTA */}
        <div className="max-w-3xl mx-auto p-8 rounded-3xl bg-[#0B172A] text-white border border-[#C5A059]/35 text-center space-y-4 shadow-xl">
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed italic">
            "We begin by understanding the organisation, identifying meaningful digital priorities and developing solutions aligned with its requirements and responsibilities."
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
