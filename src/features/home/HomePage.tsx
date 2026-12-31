import React from 'react';
import { IndustryType } from '../../types';
import { Hero } from './Hero';
import { HealthcareProblemSection } from './HealthcareProblemSection';
import { GrowthFramework } from '../frameworks/GrowthFramework';
import { CredentialsSection } from './CredentialsSection';
import { IndustrySolutions } from '../solutions/IndustrySolutions';
import { CapabilitiesSuite } from '../solutions/CapabilitiesSuite';
import { CaseStudyProof } from './CaseStudyProof';
import { ClientProofHub } from './ClientProofHub';
import { DifferentiationMatrix } from './DifferentiationMatrix';
import { RightFitEvaluation } from './RightFitEvaluation';
import { HealthcareReadinessAssessmentTool } from '../calculator/HealthcareReadinessAssessmentTool';
import { FaqSection } from './FaqSection';
import { ShieldCheck, Building2, Stethoscope, Cpu, FileText, CheckCircle2, Award, ArrowRight } from 'lucide-react';

interface HomePageProps {
  activeIndustry: IndustryType;
  onSelectIndustry: (ind: IndustryType) => void;
  onOpenAuditModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  activeIndustry,
  onOpenAuditModal
}) => {
  return (
    <div className="bg-[#050B18] text-white font-sans">
      
      {/* SECTION 1 — HERO: Healthcare Digital Growth & Technology Partner */}
      <Hero onOpenAuditModal={onOpenAuditModal} />

      {/* SECTION 2 — THE CHANGING HEALTHCARE DIGITAL ENVIRONMENT */}
      <HealthcareProblemSection variant="environment" onOpenAuditModal={onOpenAuditModal} />

      {/* SECTION 3 — UNDERSTANDING HEALTHCARE RESPONSIBILITIES */}
      <section className="py-20 bg-[#0B172A] border-b border-[#C5A059]/20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#102240] border border-[#C5A059]/30 text-[#D4AF37] text-xs font-mono uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>RESPONSIBILITY BEFORE EXECUTION</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
              In healthcare, digital communication comes with responsibility.
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Healthcare information can influence how patients and families understand medical services, facilities and health-related subjects. That makes accuracy, transparency, confidentiality and responsible communication fundamental to the digital environment of a healthcare organisation. Our approach recognises the importance of applicable professional standards, including relevant National Medical Commission guidance for Registered Medical Practitioners, alongside institutional responsibilities and applicable laws.
            </p>
          </div>

          {/* 5 Principles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            <div className="p-6 rounded-2xl bg-[#050B18] border border-white/10 space-y-3">
              <span className="text-xs font-mono text-[#D4AF37] font-bold">01</span>
              <h3 className="text-lg font-display font-bold text-white">Factual Communication</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Professional qualifications, registration details, institutional facilities and service information should be accurate, verifiable and presented appropriately.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#050B18] border border-white/10 space-y-3">
              <span className="text-xs font-mono text-[#D4AF37] font-bold">02</span>
              <h3 className="text-lg font-display font-bold text-white">Responsible Patient Education</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Healthcare educational resources should help people understand relevant health information. Educational content must not be used to disguise inappropriate promotion or make unsupported medical claims.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#050B18] border border-white/10 space-y-3">
              <span className="text-xs font-mono text-[#D4AF37] font-bold">03</span>
              <h3 className="text-lg font-display font-bold text-white">Patient Privacy & Confidentiality</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Patient information, photographs, records and personal experiences require appropriate privacy, confidentiality and data protection safeguards. Digital platforms must be designed with these responsibilities in mind.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#050B18] border border-white/10 space-y-3">
              <span className="text-xs font-mono text-[#D4AF37] font-bold">04</span>
              <h3 className="text-lg font-display font-bold text-white">Responsible Use of AI</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                AI can support suitable administrative, informational and operational workflows. Its use must be appropriately governed, transparent where necessary and subject to human oversight. AI does not replace qualified medical professionals or clinical judgement.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#050B18] border border-white/10 space-y-3 md:col-span-2 lg:col-span-2">
              <span className="text-xs font-mono text-[#D4AF37] font-bold">05</span>
              <h3 className="text-lg font-display font-bold text-white">Regulatory Awareness</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Healthcare websites, content, digital platforms and communication activities should be considered in the context of applicable professional guidance and legal requirements.
              </p>
            </div>
          </div>

          {/* Responsibility Clarification Box */}
          <div className="max-w-4xl mx-auto p-8 rounded-3xl bg-[#050B18] border border-[#C5A059]/30 space-y-4 shadow-xl">
            <h3 className="text-xl font-display font-bold text-white text-center">
              Our responsibility and your responsibility
            </h3>
            <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
              <p>
                MK Digitalverse provides digital strategy, technology, website development and implementation.
              </p>
              <p>
                We do not provide legal opinions, regulatory approval or legal compliance certification.
              </p>
              <p>
                Healthcare organisations remain responsible for the accuracy of clinical information, institutional authorisation and appropriate professional approvals. Client-specific legal or regulatory interpretations should be reviewed by suitably qualified legal or regulatory professionals.
              </p>
            </div>
            <p className="text-xs text-[#D4AF37] text-center italic pt-2">
              "Our objective is to help healthcare organisations develop digital environments that are useful, responsible, credible and aligned with their actual operational requirements."
            </p>
          </div>

        </div>
      </section>

      {/* SECTION 4 — FOUR STRATEGIC PILLARS */}
      <section className="py-24 bg-[#050B18] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-14">
            <span className="text-xs font-mono font-bold text-[#D4AF37] uppercase tracking-wider block">
              OUR STRATEGIC APPROACH
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
              A stronger healthcare digital foundation begins with four connected priorities.
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              A healthcare organisation's digital presence should do more than display information. It should make important information accessible, support understanding and create a more organised digital experience. Our approach focuses on four connected priorities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            
            {/* Pillar 01 */}
            <div className="p-8 rounded-3xl bg-[#0B172A] border border-[#C5A059]/30 space-y-4">
              <span className="text-xs font-mono text-[#D4AF37] font-bold">PILLAR 01</span>
              <h3 className="text-xl font-display font-bold text-white">Digital Presence</h3>
              <p className="text-xs font-mono text-[#D4AF37]">Make reliable institutional information easier to discover and understand.</p>
              <p className="text-sm text-slate-300 leading-relaxed">
                We develop structured digital platforms and website experiences that help healthcare organisations present their identity, facilities, departments and relevant information clearly.
              </p>
              <div className="pt-2 border-t border-white/10 space-y-1.5">
                <span className="text-[11px] font-mono uppercase text-slate-400 block font-bold">What this supports:</span>
                <ul className="text-xs text-slate-300 space-y-1">
                  <li>• Better digital accessibility.</li>
                  <li>• Organised institutional information.</li>
                  <li>• Consistent digital presence.</li>
                  <li>• Improved website experience.</li>
                  <li>• Clearer presentation of facilities and services.</li>
                </ul>
              </div>
            </div>

            {/* Pillar 02 */}
            <div className="p-8 rounded-3xl bg-[#0B172A] border border-[#C5A059]/30 space-y-4">
              <span className="text-xs font-mono text-[#D4AF37] font-bold">PILLAR 02</span>
              <h3 className="text-xl font-display font-bold text-white">Institutional Credibility</h3>
              <p className="text-xs font-mono text-[#D4AF37]">Build a clearer and more consistent digital identity.</p>
              <p className="text-sm text-slate-300 leading-relaxed">
                A healthcare organisation's digital identity should accurately reflect its institutional information, professional expertise, facilities and areas of operation. We help structure and present verified information through thoughtful digital experiences and appropriate communication.
              </p>
              <div className="pt-2 border-t border-white/10 space-y-1.5">
                <span className="text-[11px] font-mono uppercase text-slate-400 block font-bold">What this supports:</span>
                <ul className="text-xs text-slate-300 space-y-1">
                  <li>• Consistent institutional information.</li>
                  <li>• Clear presentation of departments and facilities.</li>
                  <li>• A more organised digital identity.</li>
                  <li>• Accurate professional information.</li>
                  <li>• Responsible expertise-led communication.</li>
                </ul>
              </div>
              <p className="text-[11px] text-amber-300/90 italic pt-1">
                For individual Registered Medical Practitioners, our scope is limited to appropriate factual professional information and permitted educational or academic communication, not promotional personal branding or patient solicitation.
              </p>
            </div>

            {/* Pillar 03 */}
            <div className="p-8 rounded-3xl bg-[#0B172A] border border-[#C5A059]/30 space-y-4">
              <span className="text-xs font-mono text-[#D4AF37] font-bold">PILLAR 03</span>
              <h3 className="text-xl font-display font-bold text-white">Patient Education & Trust</h3>
              <p className="text-xs font-mono text-[#D4AF37]">Make appropriate healthcare information easier to access and understand.</p>
              <p className="text-sm text-slate-300 leading-relaxed">
                Patients and families often need clear, understandable information when navigating healthcare services. We help healthcare organisations structure educational resources and information experiences that can support better understanding, subject to appropriate medical review and institutional approval.
              </p>
              <div className="pt-2 border-t border-white/10 space-y-1.5">
                <span className="text-[11px] font-mono uppercase text-slate-400 block font-bold">What this supports:</span>
                <ul className="text-xs text-slate-300 space-y-1">
                  <li>• Accessible health information.</li>
                  <li>• Better organisation of educational resources.</li>
                  <li>• Clearer information experiences.</li>
                  <li>• Improved digital accessibility.</li>
                  <li>• More understandable institutional communication.</li>
                </ul>
              </div>
            </div>

            {/* Pillar 04 */}
            <div className="p-8 rounded-3xl bg-[#0B172A] border border-[#C5A059]/30 space-y-4">
              <span className="text-xs font-mono text-[#D4AF37] font-bold">PILLAR 04</span>
              <h3 className="text-xl font-display font-bold text-white">Digital Experience & Intelligent Operations</h3>
              <p className="text-xs font-mono text-[#D4AF37]">Use technology to improve digital experiences and suitable operational processes.</p>
              <p className="text-sm text-slate-300 leading-relaxed">
                From website engineering to digital platforms, SaaS solutions, AI and automation, technology can help healthcare organisations improve selected administrative and information workflows.
              </p>
              <div className="pt-2 border-t border-white/10 space-y-1.5">
                <span className="text-[11px] font-mono uppercase text-slate-400 block font-bold">What this supports:</span>
                <ul className="text-xs text-slate-300 space-y-1">
                  <li>• More efficient administrative workflows.</li>
                  <li>• Reduced repetitive manual work where appropriate.</li>
                  <li>• Better information coordination.</li>
                  <li>• Improved visibility into selected operational processes.</li>
                  <li>• More structured digital systems.</li>
                </ul>
              </div>
            </div>

          </div>

          <div className="text-center max-w-2xl mx-auto text-slate-300 text-sm italic">
            "These four priorities work together. A credible digital presence, useful information, thoughtful experiences and appropriate technology create a stronger foundation for long-term digital development."
          </div>
        </div>
      </section>

      {/* SECTION 5 — HEALTHCARE CHALLENGES WE UNDERSTAND */}
      <HealthcareProblemSection variant="challenges" onOpenAuditModal={onOpenAuditModal} />

      {/* SECTION 6 — HOW WE CREATE VALUE */}
      <section className="py-20 bg-[#0B172A] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 mb-14">
            <span className="text-xs font-mono font-bold text-[#D4AF37] uppercase tracking-wider block">
              PURPOSEFUL DIGITAL INVESTMENT
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
              Every digital investment should solve a meaningful problem.
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Technology should not be introduced simply because it is available. Every website, digital platform, automation or communication initiative should have a clear purpose and address an actual organisational requirement.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            
            <div className="p-6 rounded-2xl bg-[#050B18] border border-white/10 space-y-2">
              <h3 className="text-base font-display font-bold text-white">Organised Digital Information</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Helps make institutional information easier to find, navigate and understand.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#050B18] border border-white/10 space-y-2">
              <h3 className="text-base font-display font-bold text-white">Better Website Experiences</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Creates a clearer and more accessible digital destination for patients, families, professionals and other relevant audiences.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#050B18] border border-white/10 space-y-2">
              <h3 className="text-base font-display font-bold text-white">Educational Resources</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Helps healthcare organisations organise appropriate educational information so patients and families can better understand relevant health subjects.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#050B18] border border-white/10 space-y-2">
              <h3 className="text-base font-display font-bold text-white">Verified Information Architecture</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Supports consistency in the presentation of institutional, departmental, facility and professional information.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#050B18] border border-white/10 space-y-2">
              <h3 className="text-base font-display font-bold text-white">Administrative Automation</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Can reduce repetitive manual tasks in suitable administrative and informational workflows.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#050B18] border border-white/10 space-y-2">
              <h3 className="text-base font-display font-bold text-white">Workflow Visibility</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Can give management teams better visibility into selected operational processes and information flows.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#050B18] border border-white/10 space-y-2 md:col-span-2 lg:col-span-1">
              <h3 className="text-base font-display font-bold text-white">Ongoing Digital Management</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Helps digital platforms remain maintained, updated and dependable as organisational needs evolve.
              </p>
            </div>

          </div>

          <div className="max-w-3xl mx-auto text-center p-6 rounded-2xl bg-[#050B18] border border-[#C5A059]/30 text-xs text-slate-300 italic">
            "We do not recommend technology merely because it is new or available. Our recommendations are based on the organisation's requirements, available resources, appropriate safeguards and the practical value of implementation."
          </div>
        </div>
      </section>

      {/* SECTION 7 — OUR EXPERTISE & EXPERIENCE */}
      <div id="capabilities">
        <IndustrySolutions onOpenAuditModal={onOpenAuditModal} />
        <CapabilitiesSuite onOpenAuditModal={onOpenAuditModal} />
      </div>

      {/* SECTION 8 — THE MK HEALTHCARE DIGITAL TRANSFORMATION FRAMEWORK */}
      <div id="growth-system">
        <GrowthFramework onOpenAuditModal={onOpenAuditModal} />
      </div>

      {/* SECTION 9 — WHO WE WORK WITH */}
      <div id="right-fit">
        <DifferentiationMatrix onOpenAuditModal={onOpenAuditModal} />
        <RightFitEvaluation onOpenAuditModal={onOpenAuditModal} />
      </div>

      {/* SECTION 10 — WHY MK DIGITALVERSE */}
      <div id="credentials">
        <CredentialsSection onOpenAuditModal={onOpenAuditModal} />
        <CaseStudyProof onOpenAuditModal={onOpenAuditModal} />
        <ClientProofHub onOpenAuditModal={onOpenAuditModal} />
      </div>

      {/* SECTION 11 — FINAL CTA: Request a Strategic Digital Assessment */}
      <div id="readiness-assessment">
        <HealthcareReadinessAssessmentTool onOpenAuditModal={onOpenAuditModal} />
      </div>

      <div id="faq">
        <FaqSection onOpenAuditModal={onOpenAuditModal} />
      </div>

    </div>
  );
};
