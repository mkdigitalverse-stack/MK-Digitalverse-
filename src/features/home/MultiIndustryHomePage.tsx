import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Pause,
  Play,
  Mail,
  Phone,
  MessageCircle,
  ShieldCheck,
  Linkedin,
  Instagram,
  Facebook,
  Youtube,
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { analytics } from '../../services/analytics';
import type { AppRoute } from '../../routes/router';
import {
  MULTI_SERVICES,
  MARQUEE_SERVICES,
  INDUSTRY_FILTER_TABS,
  MULTI_INDUSTRIES,
  PROCESS_STEPS,
  WHY_CHOOSE_PILLARS,
  TRUSTED_ORG_GROUPS,
  GROWTH_GUIDES,
  MULTI_FAQS,
  type IndustryFilterCategory
} from './multiIndustryData';

import heroStudioImg from '../../assets/images/mk_multi_hero_1798535885254.jpg';
import strategyDeskImg from '../../assets/images/mk_approach_strategy_1798535885263.jpg';
import boardroomImg from '../../assets/images/mk_growth_ecosystem_1798535885561.jpg';
import healthcareLoungeImg from '../../assets/images/mk_healthcare_flagship_1798535886246.jpg';

interface MultiIndustryHomePageProps {
  onOpenAuditModal: () => void;
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export const MultiIndustryHomePage: React.FC<MultiIndustryHomePageProps> = ({
  onOpenAuditModal,
  onNavigate
}) => {
  const [activeFilter, setActiveFilter] = useState<IndustryFilterCategory>('all');
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredIndustries =
    activeFilter === 'all'
      ? MULTI_INDUSTRIES
      : MULTI_INDUSTRIES.filter((ind) => ind.category === activeFilter);

  const handleImageError = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    anchor?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(route, anchor);
  };

  const handleBookCall = (source: string) => {
    analytics.trackCTAClick('Book Strategy Call', source);
    onOpenAuditModal();
  };

  const officialChannels = [
    { name: 'LinkedIn', href: SITE_CONFIG.socials.linkedin, icon: Linkedin, note: 'Company updates & insights' },
    { name: 'Instagram', href: SITE_CONFIG.socials.instagram, icon: Instagram, note: 'Brand & project stories' },
    { name: 'Facebook', href: SITE_CONFIG.socials.facebook, icon: Facebook, note: 'Official page & updates' },
    { name: 'YouTube', href: SITE_CONFIG.socials.youtube, icon: Youtube, note: 'Briefings & walkthroughs' }
  ];

  return (
    <div id="home" className="bg-[#FDFBF7] text-[#0A192F] font-sans">
      {/* ================================================================= */}
      {/* 3. HERO SECTION                                                   */}
      {/* ================================================================= */}
      <section className="relative pt-32 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 bg-[#FDFBF7] border-b border-[#0A192F]/10 overflow-hidden">
        <div className="absolute inset-0 bg-cream-grid opacity-55 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Hero Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="text-xs sm:text-sm font-semibold text-[#8B6B23] tracking-wide flex flex-wrap items-center gap-2">
                <span>Digital Growth Partner</span>
                <span aria-hidden="true" className="text-[#C5A059]">·</span>
                <span>India &amp; Global</span>
              </div>

              <h1 className="font-display font-extrabold text-[#0A192F] tracking-tight leading-[1.08] text-[clamp(2.2rem,4.2vw,3.75rem)]">
                Connected systems built to grow modern businesses.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[58ch]">
                MK Digitalverse partners with ambitious organizations across industries to turn digital presence into consistent enquiries—combining growth strategy, performance marketing, conversion websites, AI automation, sales funnels, personal branding, and SaaS solutions.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleBookCall('MultiIndustryHero')}
                  className="btn-gold-primary px-7 py-3.5 rounded-xl text-sm inline-flex items-center gap-2 cursor-pointer min-h-[48px] whitespace-nowrap"
                >
                  <span>Book Strategy Call</span>
                  <ArrowRight className="w-4 h-4 text-[#0A192F]" />
                </button>

                <a
                  href="/Industries/Healthcare"
                  onClick={(e) => handleNavClick(e, 'healthcare')}
                  className="px-6 py-3.5 rounded-xl bg-white border border-[#0A192F]/15 text-[#0A192F] text-sm font-semibold hover:border-[#C5A059] hover:bg-[#F9F6F0] transition-colors inline-flex items-center gap-2 min-h-[48px] whitespace-nowrap"
                >
                  <span>Healthcare Vertical</span>
                  <ExternalLink className="w-4 h-4 text-[#8B6B23]" />
                </a>
              </div>

              <div className="pt-4 border-t border-[#0A192F]/10 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 text-xs sm:text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>7 Core Capabilities</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>15 Industries Served</span>
                </div>
                <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>Strategy-First Execution</span>
                </div>
              </div>
            </div>

            {/* Hero Architectural Media */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full rounded-2xl overflow-hidden border border-[#0A192F]/10 bg-[#F5F2EB] mk-card-light min-h-[280px] sm:min-h-[380px] lg:min-h-full">
                {!failedImages.hero ? (
                  <img
                    src={heroStudioImg}
                    alt="MK Digitalverse modern executive growth strategy studio"
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError('hero')}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#F5F2EB] to-[#E9E2D2] flex flex-col items-center justify-center p-8 text-center">
                    <ShieldCheck className="w-10 h-10 text-[#C5A059] mb-3" />
                    <p className="font-display font-bold text-[#0A192F] text-lg">
                      MK Digitalverse
                    </p>
                    <p className="text-sm text-slate-600 mt-1">
                      Digital Growth Partner
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. WHY BUSINESSES CHOOSE MK DIGITALVERSE                          */}
      {/* ================================================================= */}
      <section id="why-choose" className="py-20 sm:py-24 bg-[#FFFFFF] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Why Choose MK Digitalverse
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                Strategy, design, and systems aligned under one partner.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Most businesses lose momentum managing separate vendors for ads, websites, content, and follow-up. We build those layers to work together from day one.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_CHOOSE_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="p-6 sm:p-7 rounded-2xl bg-[#FDFBF7] border border-[#0A192F]/10 space-y-3 mk-card-light"
                >
                  <span className="text-xs font-mono font-semibold text-[#C5A059] tabular-nums block">
                    {pillar.number}
                  </span>
                  <h3 className="font-display font-bold text-lg text-[#0A192F] leading-snug">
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
      {/* 5. TRUSTED BY BUSINESSES & ORGANISATIONS                          */}
      {/* ================================================================= */}
      <section id="trusted-by" className="py-20 sm:py-24 bg-[#F9F6F0] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Trusted Across Sectors
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              Built for businesses and organisations that value steady growth.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We partner with founder-led companies, multi-location service brands, educators, and digital teams across India and global markets—never displaying invented client logos or unverified claims.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#0A192F]/10 border border-[#0A192F]/10 rounded-2xl overflow-hidden">
            {TRUSTED_ORG_GROUPS.map((group) => (
              <div key={group.title} className="bg-white p-6 sm:p-7 space-y-2">
                <h3 className="font-display font-bold text-base text-[#0A192F]">
                  {group.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {group.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. PROJECT PROOF & AUTHENTIC WORK                                 */}
      {/* ================================================================= */}
      <section id="proof-work" className="py-20 sm:py-24 bg-[#FFFFFF] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Authentic Work &amp; Proof
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                Explore live growth architecture built by our team.
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              Client-attributed testimonials and project metrics are published strictly with written client permission. Below is live work you can inspect directly today.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Flagship Live Vertical Proof */}
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#0A192F]/10 bg-[#FDFBF7] flex flex-col mk-card-light">
              <div className="aspect-[16/9] bg-[#F5F2EB] overflow-hidden">
                {!failedImages.healthcare ? (
                  <img
                    src={healthcareLoungeImg}
                    alt="Modern specialty healthcare reception representing MK Digitalverse Healthcare vertical"
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError('healthcare')}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#F5F2EB] text-[#0A192F] font-display font-bold">
                    Healthcare Growth System
                  </div>
                )}
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="text-xs text-[#8B6B23] font-semibold">
                    Live Industry Vertical · Dedicated Platform
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0A192F]">
                    Healthcare Growth System™
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Inspect our full specialist platform engineered for hospitals, specialty clinics, IVF institutes, dental chains, and diagnostic networks—complete with interactive growth readiness quiz, ROI opportunity calculator, and capability suite.
                  </p>
                </div>
                <div className="pt-2">
                  <a
                    href="/Industries/Healthcare"
                    onClick={(e) => handleNavClick(e, 'healthcare')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A192F] hover:text-[#8B6B23] transition-colors"
                  >
                    <span>Explore /Industries/Healthcare</span>
                    <ArrowRight className="w-4 h-4 text-[#C5A059]" />
                  </a>
                </div>
              </div>
            </div>

            {/* Verified Capability Proof Column */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              {[
                {
                  title: 'Integrated Enquiry & CRM Workflow',
                  meta: 'Production System · Live',
                  desc: 'Our own platform connects multi-step growth audit intake directly to structured lead capture, attribution tracking, and CRM pipeline management.'
                },
                {
                  title: 'Transparent Benchmark Framework',
                  meta: 'No Fabricated Claims',
                  desc: 'We separate illustrative modeling from verified client outcomes—so every decision rests on honest expectations and real tracking data.'
                },
                {
                  title: 'Verified Client Testimonials Policy',
                  meta: 'Published After Approval',
                  desc: 'Named client stories and video feedback are added here only once signed off by the partner organization. References can be requested on your discovery call.'
                }
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-[#FDFBF7] border border-[#0A192F]/10 space-y-2 flex-1 flex flex-col justify-center"
                >
                  <div className="text-xs font-medium text-[#8B6B23]">{item.meta}</div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#0A192F]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 7. ANIMATED SERVICES SLIDER (RIGHT TO LEFT)                       */}
      {/* ================================================================= */}
      <section
        id="services-slider"
        aria-label="Services overview marquee"
        className="py-10 bg-[#0A192F] border-b border-[#C5A059]/30 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 mb-5">
          <p className="text-xs font-semibold text-[#D4AF37] tracking-wide">
            Capabilities Moving Your Business Forward
          </p>
          <button
            type="button"
            onClick={() => setMarqueePaused((p) => !p)}
            aria-label={marqueePaused ? 'Play services slider' : 'Pause services slider'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 text-xs font-medium text-slate-200 hover:border-[#C5A059] hover:text-[#D4AF37] transition-colors cursor-pointer whitespace-nowrap"
          >
            {marqueePaused ? (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>

        <div className="mk-marquee-wrapper overflow-hidden select-none">
          <div
            className="mk-marquee-track"
            data-paused={marqueePaused ? 'true' : 'false'}
          >
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex items-center gap-4 pr-4 shrink-0"
              >
                {MARQUEE_SERVICES.map((service) => (
                  <a
                    key={`${dupIndex}-${service}`}
                    href="/services"
                    onClick={(e) => handleNavClick(e, 'services')}
                    tabIndex={dupIndex === 1 ? -1 : undefined}
                    className="px-6 py-3.5 rounded-xl bg-white/6 border border-[#C5A059]/25 text-white text-sm sm:text-base font-display font-semibold whitespace-nowrap hover:border-[#D4AF37] hover:bg-white/10 transition-colors shrink-0"
                  >
                    {service}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 8. CLIENT REVIEWS & VERIFIED FEEDBACK                             */}
      {/* ================================================================= */}
      <section id="reviews" className="py-20 sm:py-24 bg-[#F5F2EB] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Reviews &amp; Reputation Transparency
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                Verified feedback only—never fabricated ratings.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We do not display placeholder star counts or anonymous quotes. Prospective partners can review our work directly on our official channels, explore our live builds, or ask for relevant references during a strategy call.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleBookCall('ReviewsReferences')}
                  className="btn-navy-secondary px-6 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer min-h-[44px]"
                >
                  <span>Request References</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                </button>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}?subject=Verified%20Client%20Feedback%20%E2%80%94%20MK%20Digitalverse`}
                  className="px-5 py-3 rounded-xl bg-white border border-[#0A192F]/15 text-sm font-semibold text-[#0A192F] hover:border-[#C5A059] transition-colors min-h-[44px] inline-flex items-center"
                >
                  Share Feedback
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {officialChannels.map(({ name, href, icon: Icon, note }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-6 rounded-2xl bg-white border border-[#0A192F]/10 mk-card-light flex items-start justify-between gap-4 group"
                >
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-xl bg-[#FDFBF7] border border-[#C5A059]/30 flex items-center justify-center text-[#0A192F]">
                      <Icon className="w-4 h-4 text-[#8B6B23]" />
                    </div>
                    <h3 className="font-display font-bold text-base text-[#0A192F] group-hover:text-[#8B6B23] transition-colors">
                      {name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600">{note}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#C5A059] shrink-0 mt-1 transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 9. EVERYTHING YOUR BUSINESS NEEDS TO GROW UNDER ONE ROOF          */}
      {/* ================================================================= */}
      <section id="services" className="py-20 sm:py-28 bg-[#FDFBF7] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-14">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Core Services
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] text-[#0A192F] tracking-tight leading-[1.12]">
                Everything your business needs to grow under one roof.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Seven connected disciplines engineered so marketing, web experience, sales funnels, automation, and software work in step instead of competing silos.
              </p>
              <div className="pt-1">
                <a
                  href="/services"
                  onClick={(e) => handleNavClick(e, 'services')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#8B6B23] hover:text-[#0A192F] transition-colors"
                >
                  <span>Explore full Services overview</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#0A192F]/10 bg-[#F5F2EB]">
                {!failedImages.boardroom ? (
                  <img
                    src={boardroomImg}
                    alt="Executive boardroom symbolizing unified digital growth strategy"
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError('boardroom')}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-[#F5F2EB] flex items-center justify-center text-sm font-semibold text-[#0A192F]">
                    Connected Growth Ecosystem
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MULTI_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.id}
                  className={`p-6 sm:p-7 rounded-2xl border mk-card-light flex flex-col justify-between gap-5 ${
                    service.featured
                      ? 'bg-[#FFFFFF] border-[#C5A059]/45'
                      : 'bg-[#FFFFFF] border-[#0A192F]/10'
                  } ${service.id === 'saas-solutions' ? 'md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-10' : ''}`}
                >
                  <div className="space-y-3.5 max-w-2xl">
                    <div className="flex items-center justify-between gap-4">
                      <div className="w-11 h-11 rounded-xl bg-[#FDFBF7] border border-[#C5A059]/35 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-[#8B6B23]" />
                      </div>
                      <span className="text-xs font-mono font-semibold text-slate-400 tabular-nums">
                        {service.number} · {service.shortTag}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-lg sm:text-xl text-[#0A192F]">
                      {service.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <div
                    className={`space-y-3 pt-4 border-t border-[#0A192F]/8 ${
                      service.id === 'saas-solutions'
                        ? 'lg:border-t-0 lg:border-l lg:border-[#0A192F]/10 lg:pl-10 lg:pt-0 lg:min-w-[290px] shrink-0'
                        : ''
                    }`}
                  >
                    <p className="text-xs font-medium text-[#0A192F]/80">
                      {service.outcome}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleBookCall(`ServiceCard:${service.id}`)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B6B23] hover:text-[#0A192F] transition-colors cursor-pointer"
                    >
                      <span>Discuss this service</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 10. INDUSTRIES WE SERVE (ALL 14)                                  */}
      {/* ================================================================= */}
      <section id="industries" className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Industries We Serve
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                Tailored growth systems across 15 industries.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Every sector converts differently. We adapt messaging, funnels, web UX, and follow-up automation to how customers in your industry evaluate and decide.
              </p>
              <div className="pt-1">
                <a
                  href="/industries"
                  onClick={(e) => handleNavClick(e, 'industries')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#8B6B23] hover:text-[#0A192F] transition-colors"
                >
                  <span>Explore full Industries directory</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter industries"
            className="flex flex-wrap items-center gap-2 mb-10 p-1.5 bg-[#F5F2EB] border border-[#0A192F]/8 rounded-xl w-fit max-w-full"
          >
            {INDUSTRY_FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer min-h-[38px] ${
                    isActive
                      ? 'bg-[#0A192F] text-white shadow-xs'
                      : 'text-[#0A192F]/75 hover:text-[#0A192F] hover:bg-white/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredIndustries.map((industry) => {
              const Icon = industry.icon;
              const isLivePage = Boolean(industry.route);
              return (
                <div
                  key={industry.id}
                  className={`p-6 rounded-2xl border flex flex-col justify-between gap-4 mk-card-light ${
                    isLivePage
                      ? 'bg-[#FDFBF7] border-[#C5A059]/60'
                      : 'bg-[#FDFBF7] border-[#0A192F]/10'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#C5A059]/30 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-[#8B6B23]" />
                      </div>
                      {isLivePage && (
                        <span className="text-[11px] font-semibold text-[#8B6B23]">
                          Dedicated page
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-bold text-base sm:text-lg text-[#0A192F] leading-snug">
                      {industry.name}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {industry.summary}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-[#0A192F]/8">
                    <p className="text-xs text-slate-500">{industry.focusAreas}</p>

                    {industry.route ? (
                      <a
                        href="/Industries/Healthcare"
                        onClick={(e) => handleNavClick(e, industry.route!)}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0A192F] hover:text-[#8B6B23] transition-colors"
                      >
                        <span>{industry.ctaLabel ?? 'Explore vertical'}</span>
                        <ArrowRight className="w-4 h-4 text-[#C5A059]" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleBookCall(`Industry:${industry.id}`)}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#8B6B23] hover:text-[#0A192F] transition-colors cursor-pointer"
                      >
                        <span>Plan your growth</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 11. OUR APPROACH & GROWTH PROCESS                                 */}
      {/* ================================================================= */}
      <section id="approach" className="py-20 sm:py-28 bg-[#F9F6F0] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sticky Editorial Anchor */}
            <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                  Our Approach &amp; Growth Process
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                  A structured five-step path from audit to scale.
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Clear milestones replace guesswork so your team knows what is being built, why it matters, and how performance will be reviewed.
                </p>
              </div>

              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#0A192F]/10 bg-[#F5F2EB]">
                {!failedImages.desk ? (
                  <img
                    src={strategyDeskImg}
                    alt="Minimalist executive strategy desk representing structured planning"
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError('desk')}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-[#F5F2EB] flex items-center justify-center text-sm font-semibold text-[#0A192F]">
                    5-Step Growth Process
                  </div>
                )}
              </div>
            </div>

            {/* Process Steps List */}
            <div className="lg:col-span-7 divide-y divide-[#0A192F]/10 border-y border-[#0A192F]/10 bg-white rounded-2xl px-6 sm:px-8">
              {PROCESS_STEPS.map((step) => (
                <div key={step.number} className="py-7 sm:py-8 flex flex-col sm:flex-row gap-4 sm:gap-6">
                  <span className="font-mono text-sm font-semibold text-[#C5A059] tabular-nums shrink-0 sm:w-10">
                    {step.number}
                  </span>
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-display font-bold text-lg sm:text-xl text-[#0A192F]">
                        {step.title}
                      </h3>
                      <span className="text-xs text-slate-500">{step.subtitle}</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                    <p className="text-xs font-medium text-[#8B6B23] pt-1">
                      Output: {step.deliverable}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 12. GROWTH GUIDES PREVIEW (#blogs) & FAQ (#faq)                   */}
      {/* ================================================================= */}
      <section id="blogs" className="py-20 sm:py-24 bg-[#FFFFFF] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Insights &amp; Guides
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              Practical briefings on strategy, funnels, and automation.
            </h2>
            <div className="pt-1">
              <a
                href="/blogs"
                onClick={(e) => handleNavClick(e, 'blogs')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#8B6B23] hover:text-[#0A192F] transition-colors"
              >
                <span>Explore Blogs &amp; Insights</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GROWTH_GUIDES.map((guide) => (
              <article
                key={guide.id}
                className="p-6 sm:p-7 rounded-2xl bg-[#FDFBF7] border border-[#0A192F]/10 mk-card-light flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#8B6B23] font-medium">
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>{guide.category}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#0A192F] leading-snug">
                    {guide.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {guide.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#0A192F]/8 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">{guide.readScope}</span>
                  {guide.targetRoute ? (
                    <a
                      href="/Industries/Healthcare"
                      onClick={(e) => handleNavClick(e, guide.targetRoute!)}
                      className="text-xs sm:text-sm font-semibold text-[#0A192F] hover:text-[#8B6B23] inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                    >
                      <span>{guide.actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
                    </a>
                  ) : (
                    <a
                      href="/#contact"
                      onClick={(e) => handleNavClick(e, 'home', guide.targetAnchor ?? 'contact')}
                      className="text-xs sm:text-sm font-semibold text-[#8B6B23] hover:text-[#0A192F] inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                    >
                      <span>{guide.actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-20 sm:py-24 bg-[#FDFBF7] border-b border-[#0A192F]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Frequently Asked Questions
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              Straight answers before we start working together.
            </h2>
          </div>

          <div className="divide-y divide-[#0A192F]/10 border-y border-[#0A192F]/10 bg-white rounded-2xl px-5 sm:px-8">
            {MULTI_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`mi-faq-answer-${idx}`}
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
                      id={`mi-faq-answer-${idx}`}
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
      {/* 13. STRONG FINAL CTA                                              */}
      {/* ================================================================= */}
      <section id="contact" className="py-20 sm:py-24 bg-[#0A192F] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-xs font-semibold text-[#D4AF37] tracking-wide">
            Start a Conversation
          </p>

          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.12] max-w-3xl mx-auto">
            Ready to build a clearer, stronger digital growth system?
          </h2>

          <p className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Tell us about your business, industry, and priorities. We will review where your biggest opportunities are and outline practical next steps on a no-obligation discovery call.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <button
              type="button"
              onClick={() => handleBookCall('MultiIndustryFinalCTA')}
              className="btn-gold-primary px-8 py-4 rounded-xl text-sm inline-flex items-center gap-2 cursor-pointer min-h-[50px]"
            >
              <span>Book Your Discovery Call</span>
              <ArrowRight className="w-4 h-4 text-[#0A192F]" />
            </button>

            <a
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => analytics.trackWhatsAppClick('MultiIndustryFinalCTA')}
              className="px-7 py-4 rounded-xl bg-white/8 border border-white/20 text-white text-sm font-semibold hover:border-[#D4AF37] hover:bg-white/12 transition-colors inline-flex items-center gap-2 min-h-[50px]"
            >
              <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href="/contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="px-6 py-4 rounded-xl text-sm font-semibold text-[#D4AF37] hover:text-white underline decoration-[#D4AF37]/45 underline-offset-4 transition-colors inline-flex items-center gap-1.5 min-h-[50px]"
            >
              <span>Go to Contact Page</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="pt-8 mt-4 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm text-slate-300">
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              onClick={() => analytics.trackEmailClick('MultiIndustryFinalCTA')}
              className="inline-flex items-center gap-2 hover:text-[#D4AF37] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#D4AF37]" />
              <span>{SITE_CONFIG.contact.email}</span>
            </a>
            <a
              href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, '')}`}
              onClick={() => analytics.trackPhoneClick('MultiIndustryFinalCTA')}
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
