import React from 'react';
import { ShieldCheck, ArrowRight, CheckCircle2, Layers, Layout, Globe, Cpu } from 'lucide-react';

interface CaseStudyProps {
  onOpenAuditModal: () => void;
}

export interface CaseStudyItem {
  id: string;
  category: string;
  headline: string;
  contextLabel: string;
  problem: string;
  deliveredCapabilities: string[];
  scopeNote: {
    label: string;
    description: string;
    transparencyTag: string;
  };
  icon: React.ComponentType<{ className?: string }>;
}

const CAPABILITY_IMPLEMENTATIONS: CaseStudyItem[] = [
  {
    id: 'website-architecture',
    category: 'Website Design & Information Architecture',
    headline: 'Structuring Clear, Accessible and Maintainable Digital Foundations',
    contextLabel: 'Typical Organisational Requirement',
    problem: 'Organisations frequently operate with fragmented pages, inconsistent service descriptions or websites that make key institutional information difficult to find across mobile and desktop devices.',
    deliveredCapabilities: [
      'Responsive website engineering built for clarity and ease of navigation.',
      'Structured information architecture for departments, services and factual documentation.',
      'Content workflows prepared for client review and authorised institutional approvals.'
    ],
    scopeNote: {
      label: 'Capability Scope',
      description: 'Focuses on usability, structural clarity and dependable technical delivery rather than commercial promises.',
      transparencyTag: 'General Digital Capability'
    },
    icon: Layout
  },
  {
    id: 'digital-platforms-saas',
    category: 'Digital Platforms & SaaS Solutions',
    headline: 'Connecting Information and Internal Processes Through Purpose-Built Software',
    contextLabel: 'Typical Organisational Requirement',
    problem: 'Teams managing enquiries, records or service coordination across disconnected spreadsheets and isolated tools often experience unnecessary manual effort and limited process visibility.',
    deliveredCapabilities: [
      'Custom web platform and portal architecture aligned with agreed requirements.',
      'Structured data organisation, role-appropriate access and documented system handover.',
      'Scalable foundations designed for ongoing maintenance and phased future development.'
    ],
    scopeNote: {
      label: 'Capability Scope',
      description: 'Delivered as software engineering and workflow solutions tailored to documented operational needs.',
      transparencyTag: 'Software & Platform Experience'
    },
    icon: Globe
  },
  {
    id: 'ai-workflow-automation',
    category: 'AI & Administrative Workflow Automation',
    headline: 'Supporting Suitable Operational Tasks With Governed Automation',
    contextLabel: 'Typical Organisational Requirement',
    problem: 'Repetitive administrative questions, manual follow-up routing and inconsistent intake documentation can strain staff time when no structured digital workflow is in place.',
    deliveredCapabilities: [
      'Workflow mapping to identify suitable administrative tasks for structured automation.',
      'AI-assisted informational and routing tools configured with explicit human oversight.',
      'Ongoing review practices aligned with privacy, confidentiality and client-approved boundaries.'
    ],
    scopeNote: {
      label: 'Capability Scope',
      description: 'Supports administrative efficiency only; does not replace qualified professionals or clinical judgement.',
      transparencyTag: 'Governed Technical Capability'
    },
    icon: Cpu
  }
];

export const CaseStudyProof: React.FC<CaseStudyProps> = ({ onOpenAuditModal }) => {
  return (
    <section id="case-studies" className="py-20 md:py-28 bg-[#FDFBF7] text-[#0A192F] relative border-b border-[#0A192F]/10 overflow-hidden">

      {/* Ambient Grid Accent */}
      <div className="absolute inset-0 bg-cream-grid pointer-events-none opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F2EB] border border-[#C5A059]/40 text-[#8B6B23] text-xs font-bold uppercase tracking-widest shadow-xs">
            <Layers className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>DIGITAL PROJECT EXPERIENCE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#0A192F] tracking-tight leading-[1.12]">
            Digital solutions should demonstrate their value through{' '}
            <span className="gold-text-gradient">real implementation.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Our experience spans digital projects, website development and software solutions. Each project provides an opportunity to understand requirements, solve practical problems and create useful digital experiences.
          </p>

          <p className="text-xs text-slate-500 max-w-2xl mx-auto pt-1 leading-relaxed">
            Below are representative areas of delivered digital capability — not fabricated client case studies or guaranteed outcomes. General digital project experience is distinguished from healthcare-specific engagements, and named client stories are shared only where verifiable and approved in writing.
          </p>
        </div>

        {/* Capability-Focused Implementation Cards */}
        <div className="space-y-8 mb-14">
          {CAPABILITY_IMPLEMENTATIONS.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.id}
                className="mk-card-dark p-6 sm:p-8 rounded-3xl bg-[#0B172A] border border-[#C5A059]/35 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >

                {/* Left Column: Context & Requirement */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#D4AF37]">
                    <IconComponent className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>{item.category}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug font-display">
                    {item.headline}
                  </h3>

                  <div className="p-4 rounded-xl bg-[#050B18] border border-white/10 space-y-2">
                    <div className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
                      {item.contextLabel}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-normal">
                      {item.problem}
                    </p>
                  </div>
                </div>

                {/* Center Column: Delivered Capabilities */}
                <div className="lg:col-span-4 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Capabilities Applied:
                  </h4>
                  <div className="space-y-2.5">
                    {item.deliveredCapabilities.map((cap, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#050B18] border border-white/10">
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span className="text-xs font-medium text-slate-200 leading-relaxed">{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column: Scope & Transparency Box */}
                <div className="lg:col-span-3 space-y-4">
                  <div className="p-5 rounded-xl bg-[#050B18] border border-[#C5A059]/40 text-center space-y-2 shadow-inner text-white">
                    <span className="text-[10px] font-mono uppercase font-bold text-[#D4AF37] block">
                      {item.scopeNote.label}
                    </span>
                    <div className="text-sm font-bold text-white font-display leading-snug">
                      {item.scopeNote.transparencyTag}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {item.scopeNote.description}
                    </p>
                  </div>

                  <div className="text-[10px] text-slate-400 font-mono flex items-center justify-center gap-1.5 text-center">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    <span>Capability description — not a client metric</span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#0B172A] text-white border border-[#C5A059]/40 text-center space-y-4 shadow-2xl">
          <h3 className="text-xl sm:text-2xl font-bold text-white font-display">
            Exploring Practical Digital Improvements for Your Organisation?
          </h3>
          <p className="text-xs sm:text-sm text-slate-200 max-w-xl mx-auto font-normal">
            We begin by reviewing your existing website, information architecture and operational priorities to identify appropriate, realistic next steps.
          </p>
          <button
            type="button"
            onClick={onOpenAuditModal}
            className="btn-gold-primary inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl text-xs uppercase tracking-wider cursor-pointer shadow-md"
          >
            <span>Discuss Your Digital Priorities</span>
            <ArrowRight className="w-4 h-4 text-[#0A192F]" />
          </button>
        </div>

      </div>
    </section>
  );
};
