import React, { useState } from 'react';
import { 
  Workflow, 
  CheckCircle2, 
  ShieldCheck, 
  Compass, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';

interface FrameworkProps {
  onOpenAuditModal: () => void;
}

interface FrameworkStage {
  id: number;
  stageNum: string;
  title: string;
  subtitle: string;
  description: string;
  focusAreas: string[];
  outcome: string;
}

const FRAMEWORK_STAGES: FrameworkStage[] = [
  {
    id: 1,
    stageNum: '01',
    title: 'Understand',
    subtitle: 'Context, objectives & institutional requirements',
    description: 'Understand the healthcare organisation, its specialties, audiences, institutional information, existing digital presence, platforms, workflows and priorities.',
    focusAreas: [
      'Institutional background and objectives.',
      'Specialties, departments and facilities.',
      'Existing digital platforms and website experience.',
      'Information and communication requirements.',
      'Operational and technology priorities.'
    ],
    outcome: "A clear understanding of the organisation's context and digital objectives."
  },
  {
    id: 2,
    stageNum: '02',
    title: 'Assess',
    subtitle: 'Evaluation of existing digital environment & gaps',
    description: 'Evaluate the existing digital environment to identify gaps, practical improvement opportunities and areas that require further review.',
    focusAreas: [
      'Website structure and user experience.',
      'Public-facing institutional information.',
      'Digital content and information organisation.',
      'Existing platforms and technology.',
      'Administrative workflows and operational friction.',
      'Areas requiring professional or regulatory review.'
    ],
    outcome: 'A structured assessment of existing gaps, requirements and opportunities.'
  },
  {
    id: 3,
    stageNum: '03',
    title: 'Strategise',
    subtitle: 'Practical digital roadmap & priority planning',
    description: "Develop a practical digital roadmap based on the organisation's requirements, available resources, technical needs and relevant regulatory considerations.",
    focusAreas: [
      'Digital priorities and objectives.',
      'Website and platform requirements.',
      'Information architecture.',
      'Technology and automation opportunities.',
      'Implementation priorities and dependencies.'
    ],
    outcome: 'A practical and prioritised digital development plan.'
  },
  {
    id: 4,
    stageNum: '04',
    title: 'Design & Engineer',
    subtitle: 'Digital experience architecture & system engineering',
    description: 'Design and develop digital experiences, information structures, websites, platforms and suitable administrative systems aligned with the agreed requirements.',
    focusAreas: [
      'Website design and development.',
      'Digital experience and information architecture.',
      'Digital platforms and SaaS solutions.',
      'Suitable AI and automation systems.',
      'Structured digital workflows.'
    ],
    outcome: "A digital environment designed around the organisation's requirements."
  },
  {
    id: 5,
    stageNum: '05',
    title: 'Validate & Implement',
    subtitle: 'Testing, verification & professional approvals',
    description: 'Test and implement the agreed digital solutions with appropriate validation, client review and safeguards.',
    focusAreas: [
      'Functional and technical testing.',
      'Verification of information against client-approved sources.',
      'Review of agreed privacy and AI safeguards.',
      'Client, medical or legal approvals where applicable.',
      'Implementation and handover.'
    ],
    outcome: 'A tested implementation with the necessary client and professional approvals obtained before publication or use, where applicable.'
  },
  {
    id: 6,
    stageNum: '06',
    title: 'Manage & Improve',
    subtitle: 'Ongoing maintenance, monitoring & evolution',
    description: 'Support the ongoing management and development of digital systems as organisational needs, technology and priorities evolve.',
    focusAreas: [
      'Website and platform maintenance.',
      'Technical monitoring.',
      'Relevant operational indicators.',
      'Identifying further improvement opportunities.',
      'Ongoing digital development.'
    ],
    outcome: 'An evolving and managed digital environment that can adapt to organisational requirements.'
  }
];

export const GrowthFramework: React.FC<FrameworkProps> = ({ onOpenAuditModal }) => {
  const [activeStageId, setActiveStageId] = useState<number>(1);
  const activeStage = FRAMEWORK_STAGES.find(s => s.id === activeStageId) || FRAMEWORK_STAGES[0];

  return (
    <section id="growth-system" className="py-20 md:py-28 bg-[#FDFBF7] text-[#0A192F] relative border-b border-[#0A192F]/10 overflow-hidden">
      
      <div className="absolute inset-0 bg-cream-grid pointer-events-none opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header & Strategic Manifesto */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F2EB] border border-[#C5A059]/40 text-[#8B6B23] text-xs font-bold uppercase tracking-widest shadow-xs">
            <Workflow className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>OUR WORKING METHODOLOGY</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#0A192F] tracking-tight leading-[1.15]">
            A structured approach to healthcare <span className="gold-text-gradient">digital transformation.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Every healthcare organisation has a different environment, set of priorities, operational structure and technology requirements. Our framework provides a structured way to understand those requirements, identify meaningful opportunities and develop digital solutions that are appropriate to the organisation.
          </p>

          <div className="pt-2">
            <span className="text-xs font-mono font-bold text-[#8B6B23] uppercase tracking-wider block">
              The MK Healthcare Digital Transformation Framework
            </span>
          </div>
        </motion.div>

        {/* INTERACTIVE 6-STAGE SELECTOR BAR */}
        <div className="mb-12">
          <div className="text-center mb-6">
            <span className="text-[11px] font-mono font-extrabold uppercase tracking-widest text-[#8B6B23]">
              6-Stage Framework — Select Stage to Inspect Details
            </span>
          </div>

          {/* Desktop Connected 6-Stage Nodes */}
          <div className="hidden lg:grid grid-cols-6 gap-3 p-3 rounded-2xl bg-[#0B172A] border border-[#C5A059]/30 shadow-2xl relative">
            {FRAMEWORK_STAGES.map((stage) => {
              const isActive = stage.id === activeStageId;
              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveStageId(stage.id)}
                  className={`p-4 rounded-xl transition-all duration-200 cursor-pointer text-left relative group border ${
                    isActive
                      ? 'bg-gradient-to-br from-[#16437E] via-[#123668] to-[#0A2246] text-white border-[#D4AF37] shadow-xl ring-1 ring-[#D4AF37]/35 z-10'
                      : 'bg-[#050B18] text-slate-200 hover:bg-[#102240] border-white/10 hover:border-[#C5A059]/35'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`text-[10px] font-mono font-bold uppercase tabular-nums ${isActive ? 'text-[#D4AF37]' : 'text-slate-400'}`}>
                      {stage.stageNum}
                    </span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                    )}
                  </div>

                  <div className="text-xs font-extrabold truncate text-white">
                    {stage.title}
                  </div>
                  <div className={`text-[9px] truncate mt-0.5 ${isActive ? 'text-slate-200' : 'text-slate-400'}`}>
                    {stage.subtitle}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mobile Responsive Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:hidden gap-2">
            {FRAMEWORK_STAGES.map((stage) => {
              const isActive = stage.id === activeStageId;
              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveStageId(stage.id)}
                  className={`p-3 rounded-xl text-left transition-all border ${
                    isActive
                      ? 'bg-gradient-to-br from-[#16437E] via-[#123668] to-[#0A2246] border-[#D4AF37] text-white shadow-md ring-1 ring-[#D4AF37]/30'
                      : 'bg-[#0B172A] border-white/10 text-slate-200'
                  }`}
                >
                  <div className="text-[10px] font-mono text-[#D4AF37] font-bold">{stage.stageNum}</div>
                  <div className="text-xs font-bold truncate mt-0.5">{stage.title}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Details Panel */}
        <motion.div 
          key={activeStage.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl p-6 sm:p-10 border border-[#C5A059]/40 shadow-2xl bg-[#0B172A] text-white relative overflow-hidden mb-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="px-3 py-1 rounded-full bg-[#050B18] text-[#D4AF37] border border-[#C5A059]/40 font-mono text-xs font-bold uppercase tracking-wider">
                    Stage {activeStage.stageNum} // {activeStage.title}
                  </span>
                  <span className="text-xs text-slate-300 font-mono">
                    {activeStage.subtitle}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">
                  {activeStage.title}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                {activeStage.description}
              </p>

              <div className="space-y-3 pt-2">
                <span className="text-xs font-mono font-bold text-[#D4AF37] uppercase tracking-wider block">
                  Focus Areas
                </span>
                <ul className="space-y-2 text-sm text-slate-200">
                  {activeStage.focusAreas.map((area, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10">
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider block">
                  Stage Outcome
                </span>
                <p className="text-sm text-slate-200 font-medium mt-1">
                  {activeStage.outcome}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-[#050B18] border border-[#C5A059]/30 h-full space-y-6">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[#C5A059]/15 border border-[#C5A059]/30 flex items-center justify-center text-[#D4AF37]">
                  <Compass className="w-5 h-5" />
                </div>
                <h4 className="font-display font-bold text-white text-lg">
                  Framework Methodology
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Every stage is executed with rigorous attention to accuracy, transparency, operational feasibility and appropriate institutional review.
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenAuditModal}
                className="btn-gold-primary w-full py-3.5 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Discuss Your Digital Priorities</span>
                <ArrowRight className="w-4 h-4 text-[#0A192F]" />
              </button>
            </div>

          </div>
        </motion.div>

        {/* RESPONSIBLE DIGITAL IMPLEMENTATION (GOVERNANCE SECTION) */}
        <div className="max-w-4xl mx-auto p-8 sm:p-10 rounded-3xl bg-[#0B172A] border border-[#C5A059]/40 shadow-2xl space-y-8 text-white">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#102240] border border-[#C5A059]/30 text-[#D4AF37] text-xs font-mono uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Governance & Accountability</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">
              Responsible Digital Implementation
            </h3>
            <p className="text-slate-300 text-sm max-w-2xl mx-auto">
              Our working methodology is built upon strict governance principles designed to protect organizational integrity, data privacy, and clinical accountability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-200">
            <div className="p-4 rounded-xl bg-[#050B18] border border-white/10 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
              <span>Accurate and verified institutional information.</span>
            </div>
            <div className="p-4 rounded-xl bg-[#050B18] border border-white/10 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
              <span>Appropriate medical review of healthcare educational content.</span>
            </div>
            <div className="p-4 rounded-xl bg-[#050B18] border border-white/10 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
              <span>Professional and institutional accountability.</span>
            </div>
            <div className="p-4 rounded-xl bg-[#050B18] border border-white/10 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
              <span>Patient privacy, confidentiality and applicable data safeguards.</span>
            </div>
            <div className="p-4 rounded-xl bg-[#050B18] border border-white/10 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
              <span>Human oversight in appropriate AI-supported workflows.</span>
            </div>
            <div className="p-4 rounded-xl bg-[#050B18] border border-white/10 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
              <span>Client approvals and clearly documented responsibilities.</span>
            </div>
            <div className="p-4 rounded-xl bg-[#050B18] border border-white/10 flex items-start gap-3 md:col-span-2">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
              <span>No misleading or prohibited promotional communication.</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#050B18] border border-[#C5A059]/30 space-y-3 text-xs text-slate-300 leading-relaxed">
            <p className="font-semibold text-white">
              Responsibility Clarification:
            </p>
            <p>
              MK Digitalverse is responsible for the agreed digital strategy, technology, website development and implementation. Healthcare organisations remain responsible for clinical accuracy, institutional authorisation and appropriate professional approvals. Client-specific legal or regulatory interpretations should be reviewed by suitably qualified professionals.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
