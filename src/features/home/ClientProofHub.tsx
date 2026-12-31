import React, { useState } from 'react';
import {
  ShieldCheck,
  Layers,
  Workflow,
  FileCheck,
  Users,
  CheckCircle2,
  ArrowRight,
  Compass,
  Layout,
  Globe,
  Cpu
} from 'lucide-react';

interface ClientProofHubProps {
  onOpenAuditModal: () => void;
}

type EvidenceTab = 'capabilities' | 'evidence-policy' | 'delivery' | 'governance' | 'partnership';

export const ClientProofHub: React.FC<ClientProofHubProps> = ({ onOpenAuditModal }) => {
  const [activeTab, setActiveTab] = useState<EvidenceTab>('capabilities');

  return (
    <section id="proof-evidence" className="py-20 md:py-28 bg-[#FDFBF7] text-[#0A192F] border-b border-[#0A192F]/10 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-cream-grid pointer-events-none opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F2EB] border border-[#C5A059]/40 text-[#8B6B23] text-xs font-bold uppercase tracking-widest shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>TRANSPARENCY &amp; PROJECT EXPERIENCE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#0A192F] tracking-tight leading-[1.12]">
            Our work should speak through{' '}
            <span className="gold-text-gradient">genuine experience and responsible execution.</span>
          </h2>

          <div className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal space-y-2">
            <p>
              Trust is built through transparency, technical capability and the quality of work delivered.
            </p>
            <p>
              We believe project evidence should be authentic, accurately represented and supported by verifiable information.
            </p>
          </div>
        </div>

        {/* Tab Navigation Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 pb-6 border-b border-[#0A192F]/10">
          {(
            [
              { id: 'capabilities', label: 'Core Capabilities', icon: Layers },
              { id: 'evidence-policy', label: 'Evidence Standards', icon: FileCheck },
              { id: 'delivery', label: 'Delivery Process', icon: Workflow },
              { id: 'governance', label: 'Responsible Execution', icon: ShieldCheck },
              { id: 'partnership', label: 'Long-Term Partnership', icon: Users }
            ] as const
          ).map((tab) => {
            const isActive = activeTab === tab.id;
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-2 border ${
                  isActive
                    ? 'bg-gradient-to-br from-[#16437E] via-[#123668] to-[#0A2246] text-white border-[#D4AF37] shadow-lg ring-1 ring-[#D4AF37]/35'
                    : 'bg-[#0B172A] text-slate-200 border-[#C5A059]/20 hover:border-[#C5A059]/60 hover:bg-[#0F203C]'
                }`}
              >
                <TabIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Core Capabilities */}
        {activeTab === 'capabilities' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="mk-card-dark p-6 rounded-2xl bg-[#0B172A] border border-[#C5A059]/30 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-[#050B18] border border-[#C5A059]/35 flex items-center justify-center text-[#D4AF37]">
                <Compass className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-white font-display">Digital Strategy</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Practical roadmaps shaped around organisational priorities, information requirements and realistic implementation sequencing.
              </p>
            </div>

            <div className="mk-card-dark p-6 rounded-2xl bg-[#0B172A] border border-[#C5A059]/30 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-[#050B18] border border-[#C5A059]/35 flex items-center justify-center text-[#D4AF37]">
                <Layout className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-white font-display">Website Engineering</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Accessible, responsive websites and structured information architecture designed for clarity and maintainability.
              </p>
            </div>

            <div className="mk-card-dark p-6 rounded-2xl bg-[#0B172A] border border-[#C5A059]/30 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-[#050B18] border border-[#C5A059]/35 flex items-center justify-center text-[#D4AF37]">
                <Globe className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-white font-display">Platforms &amp; SaaS</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Digital platforms and software solutions built to support defined workflows and evolving institutional requirements.
              </p>
            </div>

            <div className="mk-card-dark p-6 rounded-2xl bg-[#0B172A] border border-[#C5A059]/30 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-[#050B18] border border-[#C5A059]/35 flex items-center justify-center text-[#D4AF37]">
                <Cpu className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-white font-display">AI &amp; Automation</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Suitably governed administrative automation with clear human oversight and documented responsibilities.
              </p>
            </div>
          </div>
        )}

        {/* Tab 2: Evidence Standards */}
        {activeTab === 'evidence-policy' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0B172A] border border-[#C5A059]/30 shadow-2xl space-y-6 text-white">
            <div className="space-y-2 max-w-3xl">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#D4AF37]">
                How We Present Project Evidence
              </span>
              <h3 className="text-2xl font-bold font-display">
                No Placeholder Logos, Fabricated Quotes or Illustrative Claims
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Where verifiable, approved client evidence is not yet published, we communicate our actual capabilities and working approach directly rather than displaying placeholder assets or illustrative benchmark figures as client achievements.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-200">
              <div className="p-4 rounded-xl bg-[#050B18] border border-white/10 flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>Named client case studies, logos and testimonials are published only with verifiable records and written client approval.</span>
              </div>
              <div className="p-4 rounded-xl bg-[#050B18] border border-white/10 flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>General digital project experience is clearly distinguished from healthcare-specific engagements.</span>
              </div>
              <div className="p-4 rounded-xl bg-[#050B18] border border-white/10 flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>Delivered technical capabilities are separated from commercial, clinical or revenue outcomes.</span>
              </div>
              <div className="p-4 rounded-xl bg-[#050B18] border border-white/10 flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>We do not invent awards, keynote appearances, institutional partnerships or unverified performance metrics.</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Delivery Process */}
        {activeTab === 'delivery' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0B172A] border border-[#C5A059]/30 shadow-2xl space-y-6 text-white">
            <div className="space-y-2 max-w-3xl">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#D4AF37]">
                Structured Technical Execution
              </span>
              <h3 className="text-2xl font-bold font-display">
                From Discovery to Ongoing Management
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { num: '01', title: 'Discovery & Assessment', desc: 'Understand organisational goals, audiences, existing platforms and practical constraints.' },
                { num: '02', title: 'Strategy & Architecture', desc: 'Define information structure, scope boundaries and phased implementation priorities.' },
                { num: '03', title: 'Design & Engineering', desc: 'Build websites, platforms and approved workflow systems aligned to documented requirements.' },
                { num: '04', title: 'Validation & Approvals', desc: 'Complete technical testing and incorporate client and authorised professional reviews before launch.' },
                { num: '05', title: 'Handover & Documentation', desc: 'Provide clear operational ownership, access controls and system documentation.' },
                { num: '06', title: 'Maintenance & Improvement', desc: 'Support ongoing updates, stability and measured refinements as requirements evolve.' }
              ].map((step) => (
                <div key={step.num} className="p-5 rounded-2xl bg-[#050B18] border border-white/10 space-y-2">
                  <span className="text-[11px] font-mono font-bold text-[#D4AF37]">{step.num}</span>
                  <h4 className="text-sm font-bold text-white font-display">{step.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Responsible Execution */}
        {activeTab === 'governance' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#0B172A] border border-[#C5A059]/30 space-y-3 shadow-xl text-white">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#D4AF37] uppercase">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>Communication &amp; Technology Safeguards</span>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>Emphasis on accurate, factual and verifiable institutional information.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>Consideration of privacy, confidentiality and data-handling safeguards in digital workflows.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>Human oversight for suitable AI-assisted administrative processes.</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-[#0B172A] border border-[#C5A059]/30 space-y-3 shadow-xl text-white">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#D4AF37] uppercase">
                <FileCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>Clear Role Boundaries</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                MK Digitalverse delivers agreed digital strategy, website engineering, platforms and technical implementation. We are not a clinical consultancy, legal practice or regulatory certifying body, and we do not provide regulatory approval or compliance certification.
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                Client organisations remain responsible for clinical accuracy, institutional authorisation and review of applicable legal or professional requirements with suitably qualified professionals.
              </p>
            </div>
          </div>
        )}

        {/* Tab 5: Long-Term Partnership */}
        {activeTab === 'partnership' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0B172A] border border-[#C5A059]/30 shadow-2xl space-y-5 text-white">
            <div className="max-w-3xl space-y-2">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#D4AF37]">
                Collaborative Working Model
              </span>
              <h3 className="text-2xl font-bold font-display">
                Working Alongside Authorised Organisational Professionals
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Effective digital foundations develop steadily through honest communication, clear documentation and practical prioritisation — not isolated campaigns or exaggerated guarantees.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-200">
              <div className="p-4 rounded-xl bg-[#050B18] border border-white/10 space-y-1.5">
                <div className="font-bold text-white font-display">Transparent Scope</div>
                <p className="text-slate-300 leading-relaxed">Clear definition of deliverables, responsibilities, approvals and timelines before implementation begins.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#050B18] border border-white/10 space-y-1.5">
                <div className="font-bold text-white font-display">Realistic Recommendations</div>
                <p className="text-slate-300 leading-relaxed">Technology and digital channels recommended strictly around actual organisational needs and resources.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#050B18] border border-white/10 space-y-1.5">
                <div className="font-bold text-white font-display">Ongoing Stewardship</div>
                <p className="text-slate-300 leading-relaxed">Structured support to keep websites, platforms and approved workflows maintained and dependable over time.</p>
              </div>
            </div>
          </div>
        )}

        {/* Closing Action Bar */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#0B172A] border border-[#C5A059]/35 flex flex-col sm:flex-row items-center justify-between gap-4 text-white shadow-xl">
          <div className="text-center sm:text-left space-y-1">
            <h3 className="text-base sm:text-lg font-bold font-display text-white">
              Want to discuss how these capabilities fit your organisation?
            </h3>
            <p className="text-xs text-slate-300">
              Start with an objective conversation about your digital foundation and priorities.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAuditModal}
            className="btn-gold-primary px-7 py-3.5 rounded-xl text-xs uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer shrink-0"
          >
            <span>Discuss Your Digital Priorities</span>
            <ArrowRight className="w-4 h-4 text-[#0A192F]" />
          </button>
        </div>

      </div>
    </section>
  );
};
