import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { analytics } from '../../services/analytics';
import { WEBSITE_DESIGN_SERVICE_ROUTE_PATH, type AppRoute } from '../../routes/router';
import {
  MULTI_INDUSTRIES,
  PROCESS_STEPS,
  WHY_CHOOSE_PILLARS
} from '../home/multiIndustryData';
import {
  ORDERED_FULL_SERVICES,
  BUSINESS_CHALLENGES,
  INTEGRATED_SYSTEM_LAYERS,
  SERVICES_FAQS
} from './servicesData';
import { ServiceDetailSection } from './ServiceDetailSection';

import servicesHeroImg from '../../assets/images/mk_services_hero_1798536841530.jpg';
import boardroomImg from '../../assets/images/mk_growth_ecosystem_1798535885561.jpg';

interface ServicesPageProps {
  onOpenAuditModal: () => void;
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onOpenAuditModal,
  onNavigate
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    anchor?: string
  ) => {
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
      {/* 1. PREMIUM HERO                                                   */}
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
                <span>Services</span>
              </div>

              <h1 className="font-display font-extrabold text-[#0A192F] tracking-tight leading-[1.08] text-[clamp(2.2rem,4.1vw,3.6rem)]">
                Integrated digital capabilities built around real business goals.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[58ch]">
                MK Digitalverse does not sell disconnected digital tasks. We help businesses select, prioritize, and implement the right mix of strategy, marketing, websites, funnels, AI automation, personal branding, and software solutions for their stage.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleBookCall('ServicesHero')}
                  className="btn-gold-primary px-7 py-3.5 rounded-xl text-sm inline-flex items-center gap-2 cursor-pointer min-h-[48px] whitespace-nowrap"
                >
                  <span>Book Discovery Call</span>
                  <ArrowRight className="w-4 h-4 text-[#0A192F]" />
                </button>

                <a
                  href="/services#services-overview"
                  onClick={(e) => handleNav(e, 'services', 'services-overview')}
                  className="px-6 py-3.5 rounded-xl bg-white border border-[#0A192F]/15 text-[#0A192F] text-sm font-semibold hover:border-[#C5A059] hover:bg-[#F9F6F0] transition-colors inline-flex items-center gap-2 min-h-[48px] whitespace-nowrap"
                >
                  <span>Browse 7 Services</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-2xl overflow-hidden border border-[#0A192F]/10 bg-[#F5F2EB] mk-card-light min-h-[280px] sm:min-h-[380px] lg:min-h-full">
                {!failedImages.hero ? (
                  <img
                    src={servicesHeroImg}
                    alt="MK Digitalverse strategy and systems design studio"
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((p) => ({ ...p, hero: true }))}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#F5F2EB]">
                    <ShieldCheck className="w-10 h-10 text-[#C5A059] mb-3" />
                    <p className="font-display font-bold text-[#0A192F] text-lg">MK Digitalverse</p>
                    <p className="text-sm text-slate-600 mt-1">Integrated Growth Capabilities</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. BUSINESS CHALLENGES OUR SERVICES ADDRESS                       */}
      {/* ================================================================= */}
      <section id="challenges" className="py-20 sm:py-24 bg-[#FFFFFF] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Common Bottlenecks
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              The business challenges our services are designed to address.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BUSINESS_CHALLENGES.map((item) => (
              <div
                key={item.number}
                className="p-6 rounded-2xl bg-[#FDFBF7] border border-[#0A192F]/10 space-y-2.5"
              >
                <span className="text-xs font-mono font-semibold text-[#C5A059] tabular-nums block">
                  {item.number}
                </span>
                <h3 className="font-display font-bold text-base sm:text-lg text-[#0A192F]">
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
      {/* 3. OVERVIEW OF ALL SEVEN CORE SERVICES                            */}
      {/* ================================================================= */}
      <section id="services-overview" className="scroll-mt-24 py-20 sm:py-24 bg-[#F5F2EB] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Service Overview
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              Seven core capabilities. Select any to inspect the details.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every service plays a specific role. Click any card below to jump directly to what it includes, who it suits, and how we collaborate.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ORDERED_FULL_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <a
                  key={service.id}
                  href={`/services#${service.id}`}
                  onClick={(e) => handleNav(e, 'services', service.id)}
                  className={`p-6 rounded-2xl bg-white border border-[#0A192F]/10 mk-card-light flex flex-col justify-between gap-4 group ${
                    service.id === 'saas-solutions' ? 'sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-center' : ''
                  }`}
                >
                  <div className="space-y-2.5 max-w-2xl">
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#FDFBF7] border border-[#C5A059]/35 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-[#8B6B23]" />
                      </div>
                      <span className="text-xs font-mono font-semibold text-slate-400 tabular-nums">
                        {service.number} · {service.shortTag}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#0A192F] group-hover:text-[#8B6B23] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B6B23] whitespace-nowrap shrink-0">
                    <span>Read details</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4, 5 & 6. DEDICATED DETAILED SECTION FOR EACH SERVICE             */}
      {/* ================================================================= */}
      <section aria-label="Detailed service breakdown">
        {ORDERED_FULL_SERVICES.map((service, idx) => (
          <ServiceDetailSection
            key={service.id}
            service={service}
            isAlternate={idx % 2 === 1}
            onDiscuss={(serviceId) => handleBookCall(`ServicesDetail:${serviceId}`)}
            dedicatedRoute={service.id === 'web-development' ? 'service-web-design' : undefined}
            dedicatedHref={service.id === 'web-development' ? WEBSITE_DESIGN_SERVICE_ROUTE_PATH : undefined}
            dedicatedLabel={service.id === 'web-development' ? 'View full service page' : undefined}
            onNavigate={onNavigate}
          />
        ))}
      </section>

      {/* ================================================================= */}
      {/* 7. HOW SERVICES WORK TOGETHER AS AN INTEGRATED GROWTH SYSTEM      */}
      {/* ================================================================= */}
      <section id="integrated-system" className="py-20 sm:py-24 bg-[#0A192F] text-white border-b border-[#C5A059]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#D4AF37] tracking-wide">
                  Connected Architecture
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-[1.15]">
                  How these capabilities reinforce one another.
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  You do not need every layer on day one—but knowing how they connect ensures each investment builds on the last instead of creating rework.
                </p>
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 bg-[#122645]">
                {!failedImages.boardroom ? (
                  <img
                    src={boardroomImg}
                    alt="Executive boardroom symbolizing connected digital growth capabilities"
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((p) => ({ ...p, boardroom: true }))}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-sm font-semibold text-white">
                    Integrated Growth System
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
              {INTEGRATED_SYSTEM_LAYERS.map((layer) => (
                <div key={layer.stage} className="py-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                  <span className="text-xs font-mono font-semibold text-[#D4AF37] tabular-nums sm:w-44 shrink-0">
                    {layer.stage}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-lg text-white">
                      {layer.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {layer.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 8. STRATEGY & DELIVERY PROCESS                                    */}
      {/* ================================================================= */}
      <section id="process" className="py-20 sm:py-24 bg-[#FDFBF7] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Strategy &amp; Delivery Process
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              A disciplined five-stage path from discovery to review.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="p-6 rounded-2xl bg-white border border-[#0A192F]/10 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <span className="font-mono text-xs font-semibold text-[#C5A059] tabular-nums block">
                    {step.number}
                  </span>
                  <h3 className="font-display font-bold text-base text-[#0A192F] leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <p className="text-xs font-medium text-[#8B6B23] pt-3 border-t border-[#0A192F]/8">
                  {step.deliverable}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 9. INDUSTRIES WE SERVE                                            */}
      {/* ================================================================= */}
      <section id="industries" className="py-20 sm:py-24 bg-[#FFFFFF] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Industries We Serve
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                Capabilities tailored across 15 business sectors.
              </h2>
            </div>
            <div className="max-w-md space-y-2.5">
              <p className="text-sm text-slate-600 leading-relaxed">
                The right mix of strategy, websites, funnels, ads, and automation depends on how buyers make decisions in your industry.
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
              const card = (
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

              if (industry.route) {
                return (
                  <a
                    key={industry.id}
                    href="/Industries/Healthcare"
                    onClick={(e) => handleNav(e, industry.route!)}
                    className="block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                  >
                    {card}
                  </a>
                );
              }
              return <div key={industry.id}>{card}</div>;
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 10. WHY BUSINESSES CHOOSE MK DIGITALVERSE                         */}
      {/* ================================================================= */}
      <section id="why-choose" className="py-20 sm:py-24 bg-[#F9F6F0] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Why Choose MK Digitalverse
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                Practical execution with honest accountability.
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_CHOOSE_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="p-6 rounded-2xl bg-white border border-[#0A192F]/10 space-y-2.5"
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
              Questions about choosing the right services.
            </h2>
          </div>

          <div className="divide-y divide-[#0A192F]/10 border-y border-[#0A192F]/10 bg-white rounded-2xl px-5 sm:px-8">
            {SERVICES_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`services-faq-answer-${idx}`}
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
                      id={`services-faq-answer-${idx}`}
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
      {/* 12. FINAL DISCOVERY-CALL CTA                                      */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-24 bg-[#0A192F] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-xs font-semibold text-[#D4AF37] tracking-wide">
            Not Sure Where to Start?
          </p>

          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.12] max-w-3xl mx-auto">
            Let’s identify the capabilities that matter most for your business right now.
          </h2>

          <p className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Book a focused discovery call. We will review your current setup, share honest recommendations on sequencing, and outline sensible next steps with no obligation.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <button
              type="button"
              onClick={() => handleBookCall('ServicesFinalCTA')}
              className="btn-gold-primary px-8 py-4 rounded-xl text-sm inline-flex items-center gap-2 cursor-pointer min-h-[50px]"
            >
              <span>Book Discovery Call</span>
              <ArrowRight className="w-4 h-4 text-[#0A192F]" />
            </button>

            <a
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => analytics.trackWhatsAppClick('ServicesFinalCTA')}
              className="px-7 py-4 rounded-xl bg-white/8 border border-white/20 text-white text-sm font-semibold hover:border-[#D4AF37] hover:bg-white/12 transition-colors inline-flex items-center gap-2 min-h-[50px]"
            >
              <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="pt-8 mt-4 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm text-slate-300">
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              onClick={() => analytics.trackEmailClick('ServicesFinalCTA')}
              className="inline-flex items-center gap-2 hover:text-[#D4AF37] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#D4AF37]" />
              <span>{SITE_CONFIG.contact.email}</span>
            </a>
            <a
              href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, '')}`}
              onClick={() => analytics.trackPhoneClick('ServicesFinalCTA')}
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
