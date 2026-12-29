import React, { useMemo, useState } from 'react';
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
import { HEALTHCARE_ROUTE_PATH, type AppRoute } from '../../routes/router';
import {
  INDUSTRY_FILTER_TABS,
  PROCESS_STEPS,
  WHY_CHOOSE_PILLARS,
  type IndustryFilterCategory
} from '../home/multiIndustryData';
import { FULL_INDUSTRIES, INDUSTRIES_FAQS } from './industriesData';
import { IndustryCard } from './IndustryCard';

import industriesHeroImg from '../../assets/images/mk_industries_hero_1798537319624.jpg';

interface IndustriesPageProps {
  onOpenAuditModal: () => void;
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

const SECTOR_APPROACH_MODELS = [
  {
    number: '01',
    title: 'Trust-First & Local Care',
    sectors: 'Healthcare, Wellness',
    focus: 'Clear information, local search visibility, reassuring web design, and responsive appointment follow-up.'
  },
  {
    number: '02',
    title: 'High-Consideration Projects',
    sectors: 'Real Estate, Interior Design, Construction',
    focus: 'Portfolio credibility, qualification intake forms, geo-targeted demand, and prompt site-visit or quote scheduling.'
  },
  {
    number: '03',
    title: 'Knowledge, Enrollment & Advisory',
    sectors: 'Education, Coaching, LMS, MLM, Professional Services',
    focus: 'Authority positioning, structured onboarding or admissions funnels, personal branding, and connected portals.'
  },
  {
    number: '04',
    title: 'Commerce, Bookings & Local Visits',
    sectors: 'Fashion, E-Commerce, Events, Hotels, Restaurants',
    focus: 'Fast mobile browsing, direct booking or ordering flows, seasonal campaigns, and automated retention.'
  }
];

export const IndustriesPage: React.FC<IndustriesPageProps> = ({
  onOpenAuditModal,
  onNavigate
}) => {
  const [activeFilter, setActiveFilter] = useState<IndustryFilterCategory>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  const filteredIndustries = useMemo(() => {
    if (activeFilter === 'all') return FULL_INDUSTRIES;
    return FULL_INDUSTRIES.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const filterCounts = useMemo(() => {
    const counts: Record<IndustryFilterCategory, number> = {
      all: FULL_INDUSTRIES.length,
      'healthcare-lifestyle': 0,
      'real-estate-spaces': 0,
      'education-digital': 0,
      'hospitality-retail': 0
    };
    for (const item of FULL_INDUSTRIES) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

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

  const handleFilterChange = (category: IndustryFilterCategory) => {
    setActiveFilter(category);
    analytics.trackCustomEvent('industries_page_filter', { category });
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
                <span>Industries</span>
              </div>

              <h1 className="font-display font-extrabold text-[#0A192F] tracking-tight leading-[1.08] text-[clamp(2.2rem,4.1vw,3.6rem)]">
                Digital growth shaped around how your buyers actually decide.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[58ch]">
                No two industries convert the same way. MK Digitalverse adapts strategy, branding, websites, funnels, AI automation, and performance marketing to the questions, timelines, and operational realities of 15 distinct business sectors—including our dedicated Healthcare page.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleBookCall('IndustriesHero')}
                  className="btn-gold-primary px-7 py-3.5 rounded-xl text-sm inline-flex items-center gap-2 cursor-pointer min-h-[48px] whitespace-nowrap"
                >
                  <span>Book Discovery Call</span>
                  <ArrowRight className="w-4 h-4 text-[#0A192F]" />
                </button>

                <a
                  href="/industries#industry-directory"
                  onClick={(e) => handleNav(e, 'industries', 'industry-directory')}
                  className="px-6 py-3.5 rounded-xl bg-white border border-[#0A192F]/15 text-[#0A192F] text-sm font-semibold hover:border-[#C5A059] hover:bg-[#F9F6F0] transition-colors inline-flex items-center gap-2 min-h-[48px] whitespace-nowrap"
                >
                  <span>Explore All 15 Sectors</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-2xl overflow-hidden border border-[#0A192F]/10 bg-[#F5F2EB] mk-card-light min-h-[280px] sm:min-h-[380px] lg:min-h-full">
                {!heroImageFailed ? (
                  <img
                    src={industriesHeroImg}
                    alt="Sunlit modern business district blending limestone, glass, and deep navy sky"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImageFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#F5F2EB]">
                    <ShieldCheck className="w-10 h-10 text-[#C5A059] mb-3" />
                    <p className="font-display font-bold text-[#0A192F] text-lg">MK Digitalverse</p>
                    <p className="text-sm text-slate-600 mt-1">15 Industry Contexts</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2 & 3. INDUSTRY DIRECTORY + ACCESSIBLE CATEGORY FILTERS           */}
      {/* ================================================================= */}
      <section
        id="industry-directory"
        className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-[#0A192F]/10 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Industry Directory
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                Explore digital challenges and opportunities across 15 industries.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Each profile outlines who we can support, common bottlenecks, relevant capabilities, and how connected digital systems help—without exaggerated promises or fabricated metrics.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={HEALTHCARE_ROUTE_PATH}
                onClick={(e) => handleNav(e, 'healthcare')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FDFBF7] border border-[#C5A059]/55 text-sm font-semibold text-[#0A192F] hover:bg-[#F5F2EB] transition-colors min-h-[44px] whitespace-nowrap"
              >
                <span>Open Healthcare Vertical</span>
                <ArrowRight className="w-4 h-4 text-[#8B6B23]" />
              </a>
            </div>
          </div>

          {/* Accessible Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter industries by category"
            className="flex flex-wrap items-center gap-2.5 pb-6 mb-10 border-b border-[#0A192F]/10"
          >
            {INDUSTRY_FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              const baseLabel = tab.label.replace(/\s*\(\d+\)\s*$/, '');
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls="industries-grid"
                  onClick={() => handleFilterChange(tab.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer min-h-[42px] inline-flex items-center gap-2 whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#0A192F] text-white border border-[#0A192F]'
                      : 'bg-[#FDFBF7] text-[#0A192F]/80 border border-[#0A192F]/12 hover:border-[#C5A059] hover:text-[#0A192F]'
                  }`}
                >
                  <span>{baseLabel}</span>
                  <span
                    className={`text-[11px] font-mono tabular-nums ${
                      isSelected ? 'text-[#D4AF37]' : 'text-slate-400'
                    }`}
                  >
                    ({filterCounts[tab.id]})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Results Count (Accessible Live Region) */}
          <p className="sr-only" aria-live="polite">
            Showing {filteredIndustries.length} industries
          </p>

          {/* Balanced 3-Column Desktop Grid (5x3 for All 15) */}
          <div
            id="industries-grid"
            role="tabpanel"
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-7"
          >
            {filteredIndustries.map((industry) => (
              <IndustryCard
                key={industry.id}
                industry={industry}
                onNavigate={onNavigate}
                onDiscuss={(industryId) => handleBookCall(`IndustryCard:${industryId}`)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. HOW SECTOR MODELS SHAPE OUR SERVICE MIX                        */}
      {/* ================================================================= */}
      <section
        id="sector-approach"
        className="py-20 sm:py-24 bg-[#F5F2EB] border-b border-[#0A192F]/10 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Tailored Capability Mix
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                Different buying cycles require different digital foundations.
              </h2>
            </div>
            <a
              href="/services"
              onClick={(e) => handleNav(e, 'services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#8B6B23] hover:text-[#0A192F] transition-colors shrink-0"
            >
              <span>Explore all 7 core services</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SECTOR_APPROACH_MODELS.map((model) => (
              <div
                key={model.number}
                className="p-6 rounded-2xl bg-white border border-[#0A192F]/10 flex flex-col gap-3 mk-card-light"
              >
                <span className="text-xs font-mono font-semibold text-[#8B6B23] tabular-nums">
                  {model.number}
                </span>
                <h3 className="font-display font-bold text-lg text-[#0A192F] leading-snug">
                  {model.title}
                </h3>
                <p className="text-xs font-semibold text-[#8B6B23]">
                  {model.sectors}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {model.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. CROSS-INDUSTRY DIGITAL GROWTH METHODOLOGY                      */}
      {/* ================================================================= */}
      <section
        id="methodology"
        className="py-20 sm:py-24 bg-[#FDFBF7] border-b border-[#0A192F]/10 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Working Methodology
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              One disciplined process adapted to every sector.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We do not push rigid industry templates. Every engagement follows five clear stages so priorities match your actual audience, offer, and team capacity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="p-6 rounded-2xl bg-white border border-[#0A192F]/10 flex flex-col justify-between gap-4 mk-card-light"
              >
                <div className="space-y-2.5">
                  <span className="text-xs font-mono font-bold text-[#8B6B23] tabular-nums">
                    Stage {step.number}
                  </span>
                  <h3 className="font-display font-bold text-base text-[#0A192F] leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <p className="text-[11px] font-semibold text-[#0A192F]/75 pt-3 border-t border-[#0A192F]/8">
                  {step.deliverable}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. WHY BUSINESSES CHOOSE MK DIGITALVERSE                          */}
      {/* ================================================================= */}
      <section
        id="why-choose"
        className="py-20 sm:py-24 bg-[#FFFFFF] border-b border-[#0A192F]/10 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Why Partner With Us
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              Practical digital growth without inflated claims.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="p-7 rounded-2xl bg-[#FDFBF7] border border-[#0A192F]/10 flex gap-5 mk-card-light"
              >
                <span className="text-sm font-mono font-bold text-[#8B6B23] shrink-0 pt-0.5 tabular-nums">
                  {pillar.number}
                </span>
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-lg text-[#0A192F]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 7. FREQUENTLY ASKED QUESTIONS                                     */}
      {/* ================================================================= */}
      <section
        id="faq"
        className="py-20 sm:py-24 bg-[#F5F2EB] border-b border-[#0A192F]/10 scroll-mt-24"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Frequently Asked Questions
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              Common questions about our industry focus.
            </h2>
          </div>

          <div className="space-y-3">
            {INDUSTRIES_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-white border border-[#0A192F]/10 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FDFBF7] transition-colors"
                  >
                    <span className="font-display font-bold text-sm sm:text-base text-[#0A192F]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#8B6B23] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-[#0A192F]/8">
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
      {/* 8. FINAL DISCOVERY-CALL CTA                                       */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-24 bg-[#0A192F] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-xs font-semibold text-[#D4AF37] tracking-wide">
            Start With Clarity
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.6rem] tracking-tight leading-[1.12]">
            Ready to discuss what makes sense for your industry?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Book a straightforward discovery call. We will walk through how your customers evaluate offers, where your digital presence currently leaks enquiries, and which capabilities deserve priority first.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => handleBookCall('IndustriesFinalCTA')}
              className="btn-gold-primary px-8 py-4 rounded-xl text-sm inline-flex items-center gap-2 cursor-pointer min-h-[48px]"
            >
              <span>Book Discovery Call</span>
              <ArrowRight className="w-4 h-4 text-[#0A192F]" />
            </button>

            <a
              href={SITE_CONFIG.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => analytics.trackWhatsAppClick('IndustriesFinalCTA')}
              className="px-6 py-4 rounded-xl bg-white/8 border border-white/20 text-white text-sm font-semibold hover:border-[#D4AF37] hover:bg-white/12 transition-colors inline-flex items-center gap-2 min-h-[48px]"
            >
              <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
              <span>Message on WhatsApp</span>
            </a>
          </div>

          <div className="pt-8 mt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs sm:text-sm text-slate-300">
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              onClick={() => analytics.trackEmailClick('IndustriesFinalCTA')}
              className="inline-flex items-center gap-2 hover:text-[#D4AF37] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#D4AF37]" />
              <span>{SITE_CONFIG.contact.email}</span>
            </a>
            <a
              href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, '')}`}
              onClick={() => analytics.trackPhoneClick('IndustriesFinalCTA')}
              className="inline-flex items-center gap-2 hover:text-[#D4AF37] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              <span>{SITE_CONFIG.contact.phone}</span>
            </a>
            <span className="text-slate-400">
              {SITE_CONFIG.contact.executiveHours}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
