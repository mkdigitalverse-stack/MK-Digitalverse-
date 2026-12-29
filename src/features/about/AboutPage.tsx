import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Compass,
  Eye,
  HeartHandshake,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Target,
  Layers,
  XCircle
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { analytics } from '../../services/analytics';
import type { AppRoute } from '../../routes/router';
import {
  MULTI_SERVICES,
  MULTI_INDUSTRIES,
  PROCESS_STEPS,
  WHY_CHOOSE_PILLARS
} from '../home/multiIndustryData';
import { ABOUT_FAQS } from './aboutFaqs';

import aboutStudioImg from '../../assets/images/mk_about_studio_1798536486932.jpg';
import boardroomImg from '../../assets/images/mk_growth_ecosystem_1798535885561.jpg';

interface AboutPageProps {
  onOpenAuditModal: () => void;
  onNavigate?: (route: AppRoute, anchor?: string) => void;
  onNavigateToSolutions?: () => void;
}

const PRINCIPLES = [
  {
    number: '01',
    title: 'Growth Over Deliverable Volume',
    description:
      'We do not judge work by how many pages, ads, or posts are shipped—we judge it by how clearly it supports enquiries, trust, and business progress.'
  },
  {
    number: '02',
    title: 'Strategy Before Execution',
    description:
      'Before designing layouts or launching campaigns, we clarify positioning, audience intent, conversion paths, and measurement goals.'
  },
  {
    number: '03',
    title: 'Honest Claims & Transparent Proof',
    description:
      'We never invent awards, ratings, fake reviews, or inflated revenue figures. Clarity and credibility come before hype.'
  },
  {
    number: '04',
    title: 'Clear Ownership & Communication',
    description:
      'Partners always know what is being built, why each step matters, and how enquiries and leads are tracked.'
  },
  {
    number: '05',
    title: 'Practical Technology & AI Ethics',
    description:
      'We use automation and AI to shorten response times and remove manual friction—while keeping human judgement and data respect at the center.'
  },
  {
    number: '06',
    title: 'Built for Long-Term Momentum',
    description:
      'Instead of chasing short-term tricks, we design durable digital assets and systems that continue working as your business expands.'
  }
];

const FRAGMENTED_POINTS = [
  'Separate vendors for website design, paid ads, content, and follow-up',
  'Attractive pages with no clear enquiry capture or qualification flow',
  'Slow manual lead responses that waste marketing budgets',
  'Reporting focused on clicks and impressions instead of business enquiries'
];

const INTEGRATED_POINTS = [
  'One cohesive strategy connecting positioning, web, funnels, ads, and AI',
  'Conversion-focused websites built around buyer questions and trust',
  'Automated CRM routing and fast follow-up via WhatsApp and email',
  'Honest measurement tied directly to lead quality and conversion steps'
];

export const AboutPage: React.FC<AboutPageProps> = ({
  onOpenAuditModal,
  onNavigate,
  onNavigateToSolutions
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    anchor?: string
  ) => {
    if (!onNavigate) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(route, anchor);
  };

  const handleBookCall = (source: string) => {
    analytics.trackCTAClick('Book Discovery Call', source);
    onOpenAuditModal();
  };

  return (
    <div className="bg-[#FDFBF7] text-[#0A192F] font-sans">
      {/* ================================================================= */}
      {/* 1. HERO                                                           */}
      {/* ================================================================= */}
      <section className="relative pt-32 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 bg-[#FDFBF7] border-b border-[#0A192F]/10 overflow-hidden">
        <div className="absolute inset-0 bg-cream-grid opacity-55 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="text-xs sm:text-sm font-semibold text-[#8B6B23] tracking-wide flex flex-wrap items-center gap-2">
                <a
                  href="/"
                  onClick={(e) => handleNav(e, 'home')}
                  className="hover:text-[#0A192F] transition-colors"
                >
                  Home
                </a>
                <span aria-hidden="true" className="text-[#C5A059]">·</span>
                <span>About MK Digitalverse</span>
              </div>

              <h1 className="font-display font-extrabold text-[#0A192F] tracking-tight leading-[1.08] text-[clamp(2.2rem,4.1vw,3.6rem)]">
                We are a Digital Growth Partner—not just another agency.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[58ch]">
                MK Digitalverse helps businesses grow through strategy, branding, AI-powered systems, high-converting websites, sales funnels, personal branding, SaaS solutions, and performance marketing working as one connected system.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleBookCall('AboutHero')}
                  className="btn-gold-primary px-7 py-3.5 rounded-xl text-sm inline-flex items-center gap-2 cursor-pointer min-h-[48px] whitespace-nowrap"
                >
                  <span>Book Discovery Call</span>
                  <ArrowRight className="w-4 h-4 text-[#0A192F]" />
                </button>

                {onNavigate ? (
                  <a
                    href="/services"
                    onClick={(e) => handleNav(e, 'services')}
                    className="px-6 py-3.5 rounded-xl bg-white border border-[#0A192F]/15 text-[#0A192F] text-sm font-semibold hover:border-[#C5A059] hover:bg-[#F9F6F0] transition-colors inline-flex items-center gap-2 min-h-[48px] whitespace-nowrap"
                  >
                    <span>Explore Capabilities</span>
                  </a>
                ) : onNavigateToSolutions ? (
                  <button
                    type="button"
                    onClick={onNavigateToSolutions}
                    className="px-6 py-3.5 rounded-xl bg-white border border-[#0A192F]/15 text-[#0A192F] text-sm font-semibold hover:border-[#C5A059] hover:bg-[#F9F6F0] transition-colors inline-flex items-center gap-2 min-h-[48px] cursor-pointer whitespace-nowrap"
                  >
                    <span>Explore Solutions</span>
                  </button>
                ) : null}
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-2xl overflow-hidden border border-[#0A192F]/10 bg-[#F5F2EB] mk-card-light min-h-[280px] sm:min-h-[380px] lg:min-h-full">
                {!failedImages.hero ? (
                  <img
                    src={aboutStudioImg}
                    alt="MK Digitalverse modern advisory lounge in warm ivory and deep navy"
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((p) => ({ ...p, hero: true }))}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#F5F2EB]">
                    <ShieldCheck className="w-10 h-10 text-[#C5A059] mb-3" />
                    <p className="font-display font-bold text-[#0A192F] text-lg">MK Digitalverse</p>
                    <p className="text-sm text-slate-600 mt-1">Digital Growth Partner</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. OUR STORY & PHILOSOPHY                                         */}
      {/* ================================================================= */}
      <section id="story" className="py-20 sm:py-24 bg-[#FFFFFF] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Our Story &amp; What We Stand For
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                Built to move businesses beyond disconnected digital tasks.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Too many organizations invest in a website from one freelancer, ads from another agency, and social content from a third—then wonder why enquiries remain inconsistent and hard to track.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                MK Digitalverse was created to offer a clearer alternative: a Digital Growth Partner focused on how strategy, brand clarity, web experience, automation, and performance acquisition reinforce one another to support real business progress.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="p-8 sm:p-10 rounded-2xl bg-[#0A192F] text-white border border-[#C5A059]/35 space-y-6 mk-card-dark">
                <p className="text-xs font-semibold text-[#D4AF37] tracking-wide">
                  Our Core Philosophy
                </p>
                <blockquote className="font-display font-semibold text-lg sm:text-2xl text-white leading-relaxed">
                  “We don’t measure success by the number of websites we build, campaigns we launch, or posts we publish. We measure success by the business growth our clients achieve because they partnered with MK Digitalverse.”
                </blockquote>
                <div className="pt-4 border-t border-white/10 text-sm text-slate-300">
                  <span className="font-semibold text-white">Digital Muid</span>
                  <span aria-hidden="true" className="mx-2 text-[#C5A059]">·</span>
                  <span>Founder &amp; Growth Strategist</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. WHY INTEGRATED DIGITAL GROWTH SYSTEMS                          */}
      {/* ================================================================= */}
      <section id="integrated-systems" className="py-20 sm:py-24 bg-[#F9F6F0] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Why Integrated Systems Matter
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              Growth slows down when digital channels work in silos.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Running ads to an unclear website or collecting leads without timely follow-up leaks opportunity. Connecting the whole journey keeps every rupee and hour working harder.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-7 sm:p-8 rounded-2xl bg-white border border-[#0A192F]/10 space-y-5">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-slate-500">Conventional Setup</span>
                <h3 className="font-display font-bold text-xl text-[#0A192F]">
                  Fragmented Tactics &amp; Isolated Vendors
                </h3>
              </div>
              <ul className="space-y-3.5 text-sm text-slate-600">
                {FRAGMENTED_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <XCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 sm:p-8 rounded-2xl bg-[#0A192F] text-white border border-[#C5A059]/35 space-y-5">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-[#D4AF37]">MK Digitalverse Model</span>
                <h3 className="font-display font-bold text-xl text-white">
                  Integrated Digital Growth Systems
                </h3>
              </div>
              <ul className="space-y-3.5 text-sm text-slate-200">
                {INTEGRATED_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. OUR FOUNDER: DIGITAL MUID                                      */}
      {/* ================================================================= */}
      <section id="founder" className="py-20 sm:py-24 bg-[#FFFFFF] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Clean Editorial Founder Monogram Card (No Fake Stock Portrait) */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#0A192F] border border-[#C5A059]/40 p-10 sm:p-12 text-center space-y-6 mk-card-dark">
                <div className="w-28 h-28 mx-auto rounded-2xl border border-[#D4AF37]/50 bg-[#122645] flex items-center justify-center">
                  <span className="font-display font-extrabold text-4xl tracking-tight text-[#D4AF37]">
                    DM
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display font-extrabold text-2xl text-white">
                    Digital Muid
                  </h3>
                  <p className="text-sm font-semibold text-[#D4AF37]">
                    Founder &amp; Growth Strategist
                  </p>
                  <p className="text-xs text-slate-300 pt-1">
                    MK Digitalverse · India &amp; Global
                  </p>
                </div>
                <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-300">
                  <span>Strategy</span>
                  <span aria-hidden="true" className="text-[#C5A059]">·</span>
                  <span>Systems</span>
                  <span aria-hidden="true" className="text-[#C5A059]">·</span>
                  <span>AI &amp; Funnels</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Meet the Founder
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                Digital Muid — Founder and Growth Strategist.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Digital Muid leads MK Digitalverse with a practical, systems-first view of digital growth. Rather than treating marketing, websites, branding, and automation as separate tasks, his approach brings them together around how real buyers discover, evaluate, and trust a business online.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Through direct strategy sessions and hands-on system architecture, he works with founders, clinic leaders, educators, and business owners to replace guesswork with clear positioning, conversion-ready digital platforms, and structured enquiry workflows.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                {[
                  {
                    icon: Compass,
                    title: 'Strategy-First Thinking',
                    desc: 'Every build begins with business goals, buyer clarity, and realistic priorities.'
                  },
                  {
                    icon: Layers,
                    title: 'Connected Execution',
                    desc: 'Aligning websites, sales funnels, AI follow-up, and paid acquisition together.'
                  }
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="p-5 rounded-2xl bg-[#FDFBF7] border border-[#0A192F]/10 space-y-2"
                    >
                      <Icon className="w-5 h-5 text-[#8B6B23]" />
                      <h3 className="font-display font-bold text-base text-[#0A192F]">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. OUR CORE CAPABILITIES (REUSING MULTI_SERVICES)                 */}
      {/* ================================================================= */}
      <section id="capabilities" className="py-20 sm:py-24 bg-[#FDFBF7] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Core Capabilities
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              Seven connected capabilities under one roof.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every service is structured to connect directly to enquiry generation, customer trust, and smoother business operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MULTI_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  className={`p-6 rounded-2xl bg-white border border-[#0A192F]/10 mk-card-light space-y-3 ${
                    service.id === 'saas-solutions' ? 'md:col-span-2 lg:col-span-3' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#FDFBF7] border border-[#C5A059]/30 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#8B6B23]" />
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-400 tabular-nums">
                      {service.number} · {service.shortTag}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#0A192F]">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
                    {service.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. INDUSTRIES WE SERVE (REUSING MULTI_INDUSTRIES)                 */}
      {/* ================================================================= */}
      <section id="industries" className="py-20 sm:py-24 bg-[#FFFFFF] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Industries We Serve
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                Growth systems across 15 diverse business sectors.
              </h2>
            </div>
            <div className="max-w-md space-y-2.5">
              <p className="text-sm text-slate-600 leading-relaxed">
                We adapt strategy, messaging, and conversion funnels to how customers evaluate offers in each sector—including our dedicated healthcare page.
              </p>
              <a
                href="/industries"
                onClick={(e) => handleNav(e, 'industries')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B6B23] hover:text-[#0A192F] transition-colors"
              >
                <span>Explore all 15 industries</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {MULTI_INDUSTRIES.map((industry) => {
              const Icon = industry.icon;
              const isHealthcare = Boolean(industry.route);
              const content = (
                <div
                  className={`p-5 rounded-2xl border h-full flex flex-col justify-between gap-3 mk-card-light ${
                    isHealthcare
                      ? 'bg-[#FDFBF7] border-[#C5A059]/60'
                      : 'bg-[#FDFBF7] border-[#0A192F]/10'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-white border border-[#C5A059]/30 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#8B6B23]" />
                    </div>
                    <h3 className="font-display font-bold text-sm sm:text-base text-[#0A192F]">
                      {industry.name}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {industry.focusAreas}
                  </p>
                  {isHealthcare && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#8B6B23]">
                      <span>Open Healthcare page</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
              );

              if (industry.route && onNavigate) {
                return (
                  <a
                    key={industry.id}
                    href="/Industries/Healthcare"
                    onClick={(e) => handleNav(e, industry.route!)}
                    className="block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                  >
                    {content}
                  </a>
                );
              }
              return <div key={industry.id}>{content}</div>;
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 7. OUR APPROACH & WORKING METHODOLOGY (REUSING PROCESS_STEPS)     */}
      {/* ================================================================= */}
      <section id="methodology" className="py-20 sm:py-24 bg-[#F5F2EB] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                  Our Approach &amp; Working Methodology
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                  How we move from discovery to measurable growth.
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Every partnership follows a clear five-step cadence so priorities stay grounded, measurable, and easy for leadership teams to track.
                </p>
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#0A192F]/10 bg-white">
                {!failedImages.boardroom ? (
                  <img
                    src={boardroomImg}
                    alt="Executive boardroom symbolizing structured methodology and collaboration"
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((p) => ({ ...p, boardroom: true }))}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-white text-sm font-semibold text-[#0A192F]">
                    5-Step Working Methodology
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#0A192F]/10 border-y border-[#0A192F]/10 bg-white rounded-2xl px-6 sm:px-8">
              {PROCESS_STEPS.map((step) => (
                <div key={step.number} className="py-6 sm:py-7 flex flex-col sm:flex-row gap-3 sm:gap-6">
                  <span className="font-mono text-sm font-semibold text-[#C5A059] tabular-nums shrink-0 sm:w-10">
                    {step.number}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-display font-bold text-lg text-[#0A192F]">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                    <p className="text-xs font-medium text-[#8B6B23] pt-1">
                      Deliverable: {step.deliverable}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 8. MISSION & VISION                                               */}
      {/* ================================================================= */}
      <section id="mission-vision" className="py-20 sm:py-24 bg-[#FFFFFF] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 sm:p-10 rounded-2xl bg-[#FDFBF7] border border-[#0A192F]/10 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-white border border-[#C5A059]/35 flex items-center justify-center">
                <Target className="w-5 h-5 text-[#8B6B23]" />
              </div>
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">Our Mission</p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0A192F] leading-tight">
                Help ambitious businesses grow through clear, connected digital systems.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We exist to replace fragmented marketing efforts with practical strategy, high-trust digital platforms, intelligent automation, and accountable acquisition tied to real business progress.
              </p>
            </div>

            <div className="p-8 sm:p-10 rounded-2xl bg-[#0A192F] text-white border border-[#C5A059]/35 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-white/8 border border-[#D4AF37]/40 flex items-center justify-center">
                <Eye className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <p className="text-xs font-semibold text-[#D4AF37] tracking-wide">Our Vision</p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white leading-tight">
                Become a trusted long-term Digital Growth Partner across modern industries.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                We aim to be known not for noisy marketing promises, but for clarity, ethical standards, well-engineered digital assets, and partnerships built around sustainable growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 9. BUSINESS PRINCIPLES & ETHICS                                   */}
      {/* ================================================================= */}
      <section id="principles" className="py-20 sm:py-24 bg-[#F9F6F0] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Principles &amp; Ethics
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              How we conduct every partnership.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="p-6 sm:p-7 rounded-2xl bg-white border border-[#0A192F]/10 space-y-2.5 mk-card-light"
              >
                <span className="text-xs font-mono font-semibold text-[#C5A059] tabular-nums block">
                  {item.number}
                </span>
                <h3 className="font-display font-bold text-lg text-[#0A192F]">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 10. WHY BUSINESSES CHOOSE MK DIGITALVERSE                         */}
      {/* ================================================================= */}
      <section id="why-choose" className="py-20 sm:py-24 bg-[#FFFFFF] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#FDFBF7] border border-[#C5A059]/35 flex items-center justify-center">
                <HeartHandshake className="w-5 h-5 text-[#8B6B23]" />
              </div>
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Why Businesses Choose Us
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                Clarity, accountability, and one aligned partner.
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_CHOOSE_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="p-6 rounded-2xl bg-[#FDFBF7] border border-[#0A192F]/10 space-y-2.5"
                >
                  <span className="text-xs font-mono font-semibold text-[#C5A059] tabular-nums block">
                    {pillar.number}
                  </span>
                  <h3 className="font-display font-bold text-lg text-[#0A192F]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 11. FAQs                                                          */}
      {/* ================================================================= */}
      <section id="faq" className="py-20 sm:py-24 bg-[#FDFBF7] border-b border-[#0A192F]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Frequently Asked Questions
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              Common questions about working with MK Digitalverse.
            </h2>
          </div>

          <div className="divide-y divide-[#0A192F]/10 border-y border-[#0A192F]/10 bg-white rounded-2xl px-5 sm:px-8">
            {ABOUT_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`about-faq-answer-${idx}`}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <div className="space-y-1">
                      <span className="text-xs text-[#8B6B23] font-medium block">
                        {faq.category}
                      </span>
                      <span className="font-display font-bold text-base sm:text-lg text-[#0A192F] group-hover:text-[#8B6B23] transition-colors block">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C5A059] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`about-faq-answer-${idx}`}
                      className="pt-3 pr-8 text-sm sm:text-base text-slate-600 leading-relaxed"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 12. FINAL CTA                                                     */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-24 bg-[#0A192F] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-xs font-semibold text-[#D4AF37] tracking-wide">
            Ready When You Are
          </p>

          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.12] max-w-3xl mx-auto">
            Let’s discuss what connected digital growth looks like for your business.
          </h2>

          <p className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Book a focused discovery call to review your current website, lead flow, and priorities—no obligation and no generic sales script.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <button
              type="button"
              onClick={() => handleBookCall('AboutFinalCTA')}
              className="btn-gold-primary px-8 py-4 rounded-xl text-sm inline-flex items-center gap-2 cursor-pointer min-h-[50px]"
            >
              <span>Book Discovery Call</span>
              <ArrowRight className="w-4 h-4 text-[#0A192F]" />
            </button>

            <a
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => analytics.trackWhatsAppClick('AboutFinalCTA')}
              className="px-7 py-4 rounded-xl bg-white/8 border border-white/20 text-white text-sm font-semibold hover:border-[#D4AF37] hover:bg-white/12 transition-colors inline-flex items-center gap-2 min-h-[50px]"
            >
              <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="pt-8 mt-4 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm text-slate-300">
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              onClick={() => analytics.trackEmailClick('AboutFinalCTA')}
              className="inline-flex items-center gap-2 hover:text-[#D4AF37] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#D4AF37]" />
              <span>{SITE_CONFIG.contact.email}</span>
            </a>
            <a
              href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, '')}`}
              onClick={() => analytics.trackPhoneClick('AboutFinalCTA')}
              className="inline-flex items-center gap-2 hover:text-[#D4AF37] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              <span>{SITE_CONFIG.contact.phone}</span>
            </a>
            <span>{SITE_CONFIG.contact.executiveHours}</span>
          </div>
        </div>
      </section>
    </div>
  );
};
