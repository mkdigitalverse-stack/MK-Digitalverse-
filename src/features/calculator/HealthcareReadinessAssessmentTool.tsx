import React, { useState } from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Activity, 
  Building2, 
  Stethoscope, 
  Cpu, 
  HelpCircle,
  RotateCcw,
  BarChart3,
  CheckSquare
} from 'lucide-react';

interface AssessmentToolProps {
  onOpenAuditModal: () => void;
}

interface Dimension {
  id: string;
  title: string;
  description: string;
  options: { label: string; score: number }[];
}

const ASSESSMENT_DIMENSIONS: Dimension[] = [
  {
    id: 'presence',
    title: '1. Digital Presence',
    description: 'How accessible, fast, mobile-friendly and clearly structured is your healthcare organisation’s website and discoverability?',
    options: [
      { label: 'Basic or outdated website with slow mobile loading', score: 1 },
      { label: 'Modern website with limited discoverability of key institutional information', score: 2 },
      { label: 'Responsive, accessible web presence with clear institutional information and discoverability', score: 3 }
    ]
  },
  {
    id: 'credibility',
    title: '2. Institutional Credibility & Responsible Communication',
    description: 'How clearly do your digital touchpoints communicate verified institutional information, accreditations and responsible professional communication?',
    options: [
      { label: 'Generic agency content with limited institutional credentials', score: 1 },
      { label: 'Basic doctor bios and hospital overview without structured trust signals', score: 2 },
      { label: 'Comprehensive clinical accreditations, verified credentials, and responsible professional communication', score: 3 }
    ]
  },
  {
    id: 'education',
    title: '3. Patient Education & Information Accessibility',
    description: 'How effectively do you provide reviewed, understandable health information and clear preparation details for patients and families?',
    options: [
      { label: 'Scattered or minimal patient guidance online', score: 1 },
      { label: 'Standard FAQ section with general procedure descriptions', score: 2 },
      { label: 'Structured patient education repositories, specialist directories, and pre-visit care instructions', score: 3 }
    ]
  },
  {
    id: 'enquiry',
    title: '4. Digital Enquiry Experience',
    description: 'How clear and accessible is the experience when someone submits a general enquiry or requests institutional information?',
    options: [
      { label: 'Static contact form with delayed or unclear follow-up', score: 1 },
      { label: 'Standard phone number and email with manual administrative tracking', score: 2 },
      { label: 'Clear digital enquiry and information-request experiences with structured administrative routing', score: 3 }
    ]
  },
  {
    id: 'operations',
    title: '5. Operational Digital Systems',
    description: 'How organised are your administrative coordination, enquiry tracking and operational workflow visibility?',
    options: [
      { label: 'Disjointed spreadsheets and fragmented enquiry records', score: 1 },
      { label: 'Basic management software with limited operational information visibility', score: 2 },
      { label: 'Organised enquiry handling, administrative coordination and workflow visibility', score: 3 }
    ]
  },
  {
    id: 'automation',
    title: '6. AI & Automation Readiness',
    description: 'How thoughtfully do you use automation for repetitive administrative and informational tasks, with appropriate human oversight?',
    options: [
      { label: 'Manual follow-ups subject to staff availability', score: 1 },
      { label: 'Basic email acknowledgements on form submissions', score: 2 },
      { label: 'Suitable administrative information handling and workflow automation with appropriate human oversight', score: 3 }
    ]
  }
];

const PRIORITY_RECOMMENDATIONS: Record<string, string> = {
  presence: 'Improve website accessibility, mobile usability and discoverability of key institutional information.',
  credibility: 'Elevate institutional trust signals, verified information and responsible professional transparency.',
  education: 'Organise reviewed patient education resources and clear informational guides for patients and families.',
  enquiry: 'Build clearer digital enquiry and information-request experiences with better-organised administrative communication workflows.',
  operations: 'Strengthen organised enquiry handling, administrative coordination and workflow visibility.',
  automation: 'Adopt suitable automation for repetitive informational and administrative tasks, with appropriate human oversight — never autonomous clinical advice.'
};

export const HealthcareReadinessAssessmentTool: React.FC<AssessmentToolProps> = ({
  onOpenAuditModal
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>({
    presence: 2,
    credibility: 2,
    education: 2,
    enquiry: 2,
    operations: 2,
    automation: 1
  });

  const handleSelect = (dimId: string, score: number) => {
    setAnswers(prev => ({ ...prev, [dimId]: score }));
  };

  const handleReset = () => {
    setAnswers({
      presence: 2,
      credibility: 2,
      education: 2,
      enquiry: 2,
      operations: 2,
      automation: 1
    });
  };

  const totalScore = (Object.values(answers) as number[]).reduce((a, b) => a + b, 0);
  const maxScore = ASSESSMENT_DIMENSIONS.length * 3;
  const readinessPercentage = Math.round((totalScore / maxScore) * 100);

  const getReadinessTier = (pct: number) => {
    if (pct >= 85) return { label: 'Advanced Digital Maturity', color: 'text-emerald-400', desc: 'Your healthcare organisation reflects a strong digital foundation and readiness for ongoing, thoughtfully governed digital development.' };
    if (pct >= 60) return { label: 'Developing Digital Foundation', color: 'text-[#D4AF37]', desc: 'Solid baseline presence with opportunities to strengthen reviewed patient education resources, digital enquiry experiences and suitably governed administrative workflows.' };
    return { label: 'Emerging Digital Presence', color: 'text-amber-400', desc: 'Clear opportunity to modernise digital touchpoints, improve information accessibility, clarify institutional credibility and organise administrative workflows.' };
  };

  const tier = getReadinessTier(readinessPercentage);

  // Select top 3 focus areas matching the lowest-scored dimensions (preserves dimension order on ties)
  const topPriorities = [...ASSESSMENT_DIMENSIONS]
    .sort((a, b) => (answers[a.id] ?? 0) - (answers[b.id] ?? 0))
    .slice(0, 3)
    .map(dim => PRIORITY_RECOMMENDATIONS[dim.id]);

  return (
    <section id="readiness-assessment-tool" className="py-20 md:py-28 bg-[#FDFBF7] text-[#0A192F] relative border-b border-[#0A192F]/15 overflow-hidden">
      <div className="absolute inset-0 bg-cream-grid pointer-events-none opacity-55" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F2EB] border border-[#C5A059]/40 text-[#8B6B23] text-xs font-bold uppercase tracking-widest shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Healthcare Leadership Self-Assessment</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#0A192F] tracking-tight">
            Healthcare Digital <span className="gold-text-gradient">Readiness Assessment</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Evaluate your organisation across six core digital dimensions — from institutional credibility and patient education to administrative workflows and suitably governed automation.
          </p>
        </div>

        {/* Assessment Grid Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Questions Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#0A192F]/10 shadow-xl space-y-8">
              
              <div className="flex items-center justify-between pb-4 border-b border-[#0A192F]/10">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#0A192F] flex items-center gap-2 font-display">
                  <CheckSquare className="w-4 h-4 text-[#8B6B23]" />
                  <span>Evaluate Your Digital Dimensions</span>
                </h3>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-semibold text-slate-500 hover:text-[#8B6B23] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="space-y-8">
                {ASSESSMENT_DIMENSIONS.map((dim) => {
                  const currentScore = answers[dim.id];
                  return (
                    <div key={dim.id} className="space-y-3 pb-6 border-b border-slate-100 last:border-0 last:pb-0">
                      <div>
                        <h4 className="font-display font-bold text-base text-[#0A192F]">{dim.title}</h4>
                        <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{dim.description}</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                        {dim.options.map((opt, idx) => {
                          const isSelected = currentScore === opt.score;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => handleSelect(dim.id, opt.score)}
                              className={`p-3 rounded-xl text-left text-xs font-medium transition-all cursor-pointer flex flex-col justify-between border ${
                                isSelected
                                  ? 'bg-[#0A192F] text-white border-[#0A192F] shadow-md'
                                  : 'bg-[#FDFBF7] text-slate-700 border-[#0A192F]/10 hover:border-[#C5A059] hover:bg-[#F9F6F0]'
                              }`}
                            >
                              <span>{opt.label}</span>
                              <span className={`mt-2 font-mono text-[10px] uppercase font-bold ${isSelected ? 'text-[#D4AF37]' : 'text-slate-400'}`}>
                                Level {opt.score}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

          {/* Right Results Column */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0A192F] text-white border border-[#C5A059]/40 shadow-2xl space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="text-xs font-mono font-bold text-[#D4AF37] uppercase tracking-wider">
                  Assessment Results
                </span>
                <span className="text-xs text-slate-300 font-mono">
                  {totalScore} / {maxScore} Points
                </span>
              </div>

              {/* Score Display */}
              <div className="text-center py-4 bg-[#050B18] rounded-2xl border border-[#C5A059]/30 space-y-2">
                <span className="text-xs uppercase tracking-widest text-slate-400 font-mono block">
                  Overall Digital Readiness Score
                </span>
                <div className="text-5xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C5A059]">
                  {readinessPercentage}%
                </div>
                <p className={`text-xs font-bold uppercase tracking-wider pt-1 ${tier.color}`}>
                  {tier.label}
                </p>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {tier.desc}
              </p>

              {/* Strategic Priorities */}
              <div className="space-y-3 pt-2 border-t border-white/10">
                <span className="text-xs font-mono font-bold text-[#D4AF37] uppercase tracking-wider block">
                  Recommended Strategic Priorities
                </span>
                <ul className="space-y-2 text-xs text-slate-300">
                  {topPriorities.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenAuditModal}
                  className="btn-gold-primary w-full py-4 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <Sparkles className="w-4 h-4 text-[#0A192F]" />
                  <span>Request a Strategic Digital Assessment</span>
                  <ArrowRight className="w-4 h-4 text-[#0A192F]" />
                </button>
              </div>

              {/* Regulatory Disclaimer */}
              <p className="text-[10px] text-slate-400 text-center leading-relaxed pt-2 border-t border-white/10">
                Note: This assessment is an indicative strategic self-assessment for healthcare leadership planning. It is not a clinical evaluation, regulatory audit, legal compliance certification, or guarantee of patient enquiries, appointments, revenue or business results. AI considerations apply to suitable administrative workflows with human oversight only — AI does not replace clinical judgement or provide clinical advice.
              </p>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
