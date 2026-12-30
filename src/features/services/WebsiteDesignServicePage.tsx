import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Layers,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { analytics } from '../../services/analytics';
import {
  CONTACT_ROUTE_PATH,
  HEALTHCARE_ROUTE_PATH,
  type AppRoute
} from '../../routes/router';
import {
  BUSINESS_PROBLEM_POINTS,
  ENGAGEMENT_TIERS,
  HERO_SUPPORTING_POINTS,
  INVESTMENT_FACTORS,
  LOCAL_SEO_ITEMS,
  RELATED_INSIGHT_LINKS,
  SEO_FOUNDATION_ITEMS,
  STRATEGIC_APPROACH_PILLARS,
  TECH_CAPABILITIES,
  VERIFIED_PORTFOLIO_ITEMS,
  WEB_DESIGN_FAQS,
  WEB_DIFFERENTIATORS,
  WEB_INDUSTRIES,
  WEB_PROCESS_STEPS,
  WEBSITE_SERVICES,
  WHY_CHOOSE_WEB_ITEMS
} from './websiteDesignData';

import webdevHeroImg from '../../assets/images/mk_webdev_hero_1798628286298.jpg';

interface WebsiteDesignServicePageProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export const WebsiteDesignServicePage: React.FC<WebsiteDesignServicePageProps> = ({
  onNavigate
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    anchor?: string,
    trackingLabel?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (trackingLabel) {
      analytics.trackCTAClick(trackingLabel, 'WebsiteDesignServicePage');
    }
    onNavigate(route, anchor);
  };

  const handlePortfolioClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    projectId: string,
    route: AppRoute
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    analytics.trackCustomEvent('portfolio_link_click', {
      source: 'website_design_service_page',
      project_id: projectId
    });
    onNavigate(route);
  };

  const scrollToWork = () => {
    analytics.trackCTAClick('Explore Our Work', 'WebDesignHero');
    const el = document.getElementById('our-work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#FDFBF7] text-[#0A192F] font-sans">
      {/* ================================================================= */}
      {/* SECTION 01 — HERO                                                 */}
      {/* ================================================================= */}
      <section className="relative pt-32 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 bg-[#FDFBF7] border-b border-[#0A192F]/10 overflow-hidden">
        <div className="absolute inset-0 bg-cream-grid opacity-55 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <nav aria-label="Breadcrumb" className="text-xs sm:text-sm font-semibold text-[#8B6B23] tracking-wide flex flex-wrap items-center gap-2">
                <a
                  href="/"
                  onClick={(e) => handleNav(e, 'home')}
                  className="hover:text-[#0A192F] transition-colors"
                >
                  Home
                </a>
                <span aria-hidden="true" className="text-[#C5A059]">·</span>
                <a
                  href="/services"
                  onClick={(e) => handleNav(e, 'services')}
                  className="hover:text-[#0A192F] transition-colors"
                >
                  Services
                </a>
                <span aria-hidden="true" className="text-[#C5A059]">·</span>
                <span className="text-[#0A192F]">Website Design &amp; Development</span>
              </nav>

              <p className="text-xs font-mono font-bold tracking-[0.14em] text-[#8B6B23] uppercase">
                Website Design &amp; Development
              </p>

              <h1 className="font-display font-extrabold text-[#0A192F] tracking-tight leading-[1.08] text-[clamp(2.1rem,3.9vw,3.4rem)]">
                Websites That Build Credibility, Strengthen Your Brand, and Support Business Growth.
              </h1>

              <div className="space-y-3 text-base sm:text-lg text-slate-600 leading-relaxed max-w-[60ch]">
                <p>
                  Your website is more than an online presence. It is where potential customers evaluate your business, understand your expertise, and decide whether they should trust you.
                </p>
                <p>
                  At MK Digitalverse, we design and develop strategic, responsive, and user-focused websites that align with your business objectives, communicate your value, and create a better digital experience for your audience.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={`${CONTACT_ROUTE_PATH}#contact-form`}
                  onClick={(e) => handleNav(e, 'contact', 'contact-form', 'Discuss Your Website Project (Hero)')}
                  className="btn-gold-primary w-full sm:w-auto px-6 sm:px-7 py-3.5 rounded-xl text-sm inline-flex items-center justify-center gap-2 min-h-[48px] text-center"
                >
                  <span>Discuss Your Website Project</span>
                  <ArrowRight className="w-4 h-4 text-[#0A192F] shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={scrollToWork}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white border border-[#0A192F]/15 text-[#0A192F] text-sm font-semibold hover:border-[#C5A059] hover:bg-[#F9F6F0] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer min-h-[48px] text-center"
                >
                  <span>Explore Our Work</span>
                </button>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-4 border-t border-[#0A192F]/10 text-xs sm:text-sm text-slate-700">
                {HERO_SUPPORTING_POINTS.map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-2xl overflow-hidden border border-[#0A192F]/10 bg-[#F5F2EB] mk-card-light min-h-[280px] sm:min-h-[380px] lg:min-h-full">
                {!failedImages.hero ? (
                  <img
                    src={webdevHeroImg}
                    alt="Laptop and smartphone on a sunlit studio desk displaying a clean minimalist business website layout in ivory, navy, and brass"
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((p) => ({ ...p, hero: true }))}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#F5F2EB]">
                    <ShieldCheck className="w-10 h-10 text-[#C5A059] mb-3" />
                    <p className="font-display font-bold text-[#0A192F] text-lg">MK Digitalverse</p>
                    <p className="text-sm text-slate-600 mt-1">Website Design &amp; Development</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 02 — THE BUSINESS PROBLEM                                 */}
      {/* ================================================================= */}
      <section id="business-problem" className="scroll-mt-24 py-20 sm:py-24 bg-[#FFFFFF] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              The Business Problem
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              Your Website Should Do More Than Just Exist.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Many businesses invest in marketing or referrals while sending prospects to a website that quietly holds them back. Common structural and design gaps can reduce trust before a conversation ever begins.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BUSINESS_PROBLEM_POINTS.map((point) => (
              <div
                key={point.number}
                className="p-6 rounded-2xl bg-[#FDFBF7] border border-[#0A192F]/10 space-y-2.5"
              >
                <span className="text-xs font-mono font-semibold text-[#C5A059] tabular-nums block">
                  {point.number}
                </span>
                <h3 className="font-display font-bold text-lg text-[#0A192F]">
                  {point.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {point.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 sm:p-7 rounded-2xl bg-[#F5F2EB] border border-[#C5A059]/35">
            <p className="font-display font-bold text-lg sm:text-xl text-[#0A192F] text-center max-w-3xl mx-auto leading-snug">
              A website should work as a business asset, not simply as an online brochure.
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 03 — OUR STRATEGIC APPROACH                               */}
      {/* ================================================================= */}
      <section id="strategic-approach" className="scroll-mt-24 py-20 sm:py-24 bg-[#F9F6F0] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-28">
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Our Strategic Approach
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                We Start With Your Business. Not a Website Template.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Effective websites emerge from clear thinking before visual execution. Before designing layouts or writing code, we understand what your audience needs to see to trust your business and take action.
              </p>
              <div className="p-5 rounded-2xl bg-white border border-[#0A192F]/10">
                <p className="text-sm font-medium text-[#0A192F] leading-relaxed">
                  We bring strategy, design, and development together to create a website that reflects the quality of your business and supports its next stage of growth.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {STRATEGIC_APPROACH_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="p-6 rounded-2xl bg-white border border-[#0A192F]/10 space-y-2.5"
                >
                  <span className="text-xs font-mono font-semibold text-[#C5A059] tabular-nums block">
                    {pillar.number}
                  </span>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#0A192F]">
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
      {/* SECTION 04 — WEBSITE DESIGN & DEVELOPMENT SERVICES                */}
      {/* ================================================================= */}
      <section id="website-services" className="scroll-mt-24 py-20 sm:py-24 bg-[#FDFBF7] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Capabilities
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              Complete Website Design &amp; Development Services
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every engagement is scoped around what your project genuinely requires. Deliverables, integrations, and advanced features are defined clearly during planning rather than bundled unnecessarily.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WEBSITE_SERVICES.map((service) => {
              const Icon = service.icon;
              const isWide = service.id === 'website-redesign';
              return (
                <article
                  key={service.id}
                  className={`p-6 sm:p-7 rounded-2xl bg-white border border-[#0A192F]/10 mk-card-light flex flex-col justify-between gap-5 ${
                    isWide ? 'md:col-span-2 lg:col-span-3 lg:flex-row lg:items-start lg:gap-10' : ''
                  }`}
                >
                  <div className={`space-y-3 ${isWide ? 'lg:max-w-xl' : ''}`}>
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#FDFBF7] border border-[#C5A059]/40 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-[#8B6B23]" />
                      </div>
                      <span className="text-xs font-mono font-semibold text-slate-400 tabular-nums">
                        {service.number}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl text-[#0A192F]">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className={`pt-4 border-t border-[#0A192F]/8 space-y-2.5 ${isWide ? 'lg:pt-0 lg:border-t-0 lg:border-l lg:pl-10 lg:flex-1' : ''}`}>
                    <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                      Typical Deliverables
                    </p>
                    <ul className={`space-y-2 text-xs sm:text-sm text-slate-600 ${isWide ? 'sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-2 sm:space-y-0' : ''}`}>
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-[#C5A059] mt-0.5 shrink-0">·</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 05 — INDUSTRIES WE SERVE                                  */}
      {/* ================================================================= */}
      <section id="industries-served" className="scroll-mt-24 py-20 sm:py-24 bg-[#FFFFFF] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Industries We Serve
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                Website Solutions for Businesses With Different Objectives.
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              Architecture, tone, functionality, and enquiry flows are adapted around how buyers evaluate decisions in each sector—never duplicated identically across industries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WEB_INDUSTRIES.map((industry) => {
              const Icon = industry.icon;
              return (
                <div
                  key={industry.id}
                  className={`p-6 rounded-2xl border h-full flex flex-col justify-between gap-4 mk-card-light ${
                    industry.route
                      ? 'bg-[#FDFBF7] border-[#C5A059]/60'
                      : 'bg-[#FDFBF7] border-[#0A192F]/10'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#C5A059]/35 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#8B6B23]" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#0A192F]">
                      {industry.name}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {industry.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#0A192F]/8 space-y-2.5">
                    <p className="text-xs font-medium text-slate-500">
                      {industry.focus}
                    </p>
                    {industry.route && (
                      <a
                        href={HEALTHCARE_ROUTE_PATH}
                        onClick={(e) => handleNav(e, industry.route!, undefined, 'Explore Healthcare Page (WebDev Industries)')}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B6B23] hover:text-[#0A192F] transition-colors"
                      >
                        <span>{industry.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 06 — OUR DIFFERENTIATORS                                  */}
      {/* ================================================================= */}
      <section id="differentiators" className="scroll-mt-24 py-20 sm:py-24 bg-[#F5F2EB] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Our Differentiators
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              Not Just Designed to Look Good. Planned to Work Better.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WEB_DIFFERENTIATORS.map((item) => (
              <div
                key={item.number}
                className="p-6 rounded-2xl bg-white border border-[#0A192F]/10 space-y-2.5"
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

          <p className="mt-10 text-center font-display font-bold text-base sm:text-lg text-[#0A192F] max-w-3xl mx-auto">
            We bring business understanding, creative direction, and technical execution together in one website development process.
          </p>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 07 — OUR DEVELOPMENT PROCESS                              */}
      {/* ================================================================= */}
      <section id="development-process" className="scroll-mt-24 py-20 sm:py-24 bg-[#FDFBF7] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Our Development Process
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              A Structured Process From First Discussion to Launch.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {WEB_PROCESS_STEPS.map((step, idx) => (
              <div
                key={step.number}
                className={`p-6 rounded-2xl bg-white border border-[#0A192F]/10 space-y-3 ${
                  idx === 6 ? 'md:col-span-2 lg:col-span-2 bg-[#F9F6F0] border-[#C5A059]/40' : ''
                }`}
              >
                <span className="font-mono text-xs font-bold text-[#8B6B23] tabular-nums block">
                  Step {step.number}
                </span>
                <h3 className="font-display font-bold text-base sm:text-lg text-[#0A192F] leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 08 — TECHNOLOGY & DEVELOPMENT CAPABILITIES                */}
      {/* ================================================================= */}
      <section id="technology-capabilities" className="scroll-mt-24 py-20 sm:py-24 bg-[#0A192F] text-white border-b border-[#C5A059]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#D4AF37] tracking-wide">
              Technology &amp; Capabilities
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-[1.15]">
              Technology Selected Around Your Project Requirements.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We focus on practical, maintainable technologies matched to your website goals—never adding complexity that your business does not need.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TECH_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.id}
                  className="p-6 rounded-2xl bg-[#10223E] border border-white/10 space-y-3 mk-card-dark"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0A192F] border border-[#C5A059]/35 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-white">
                    {cap.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {cap.description}
                  </p>
                  <p className="text-[11px] font-mono text-[#D4AF37]/90 pt-2 border-t border-white/10">
                    {cap.examples}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 09 — SEO-READY WEBSITE DEVELOPMENT                        */}
      {/* ================================================================= */}
      <section id="seo-foundations" className="scroll-mt-24 py-20 sm:py-24 bg-[#FFFFFF] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#8B6B23] tracking-wide flex items-center gap-1.5">
                  <Search className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Technical &amp; On-Page SEO Foundations</span>
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                  Your Website Should Be Built With Search Visibility in Mind.
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Sound website architecture makes it easier for search engines to crawl, understand, and index your services—while improving the experience for real visitors arriving from search.
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm text-slate-700">
                {SEO_FOUNDATION_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed pt-2 border-t border-[#0A192F]/8">
                Search performance depends on competition, content quality, authority, and ongoing work. We build clean SEO-ready foundations without making unrealistic ranking, traffic, or AI search visibility guarantees.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F2EB] border border-[#C5A059]/35 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#C5A059]/40 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#8B6B23]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                      Local SEO Readiness
                    </p>
                    <h3 className="font-display font-bold text-xl text-[#0A192F]">
                      Serving Lucknow &amp; Regional Markets
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  For businesses targeting customers in Lucknow or specific service areas across India, we structure websites so local relevance is clear and accurate.
                </p>
                <ul className="space-y-3 text-sm text-slate-700">
                  {LOCAL_SEO_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-[#C5A059] mt-0.5 shrink-0 font-bold">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 10 — PORTFOLIO                                            */}
      {/* ================================================================= */}
      <section id="our-work" className="scroll-mt-24 py-20 sm:py-24 bg-[#FDFBF7] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Selected Work Demonstrations · Owned Platforms
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                Work That Demonstrates Our Approach.
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              The three platforms below are MK Digitalverse-owned internal builds and live demonstrations—not third-party client case studies. We never fabricate client names, testimonials, or results. Verified third-party references may be shared during a discovery call where permitted.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {VERIFIED_PORTFOLIO_ITEMS.map((project) => (
              <article
                key={project.id}
                className="rounded-2xl overflow-hidden bg-white border border-[#0A192F]/10 mk-card-light flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#F5F2EB] overflow-hidden border-b border-[#0A192F]/8">
                  {!failedImages[project.id] ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImages((p) => ({ ...p, [project.id]: true }))}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm font-semibold text-[#0A192F]">
                      {project.name}
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="text-xs font-semibold text-[#8B6B23]">
                      {project.typeLabel} · {project.industry}
                    </div>
                    <h3 className="font-display font-bold text-xl text-[#0A192F]">
                      {project.name}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      <strong className="font-semibold text-[#0A192F]">Requirements:</strong>{' '}
                      {project.requirements}
                    </p>

                    <div className="pt-2 space-y-1.5">
                      <p className="text-xs font-semibold text-[#0A192F]">Services Delivered</p>
                      <ul className="space-y-1 text-xs text-slate-600">
                        {project.servicesDelivered.map((srv) => (
                          <li key={srv} className="flex items-start gap-2">
                            <span className="text-[#C5A059] shrink-0">·</span>
                            <span>{srv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 space-y-1.5">
                      <p className="text-xs font-semibold text-[#0A192F]">Project Highlights</p>
                      <ul className="space-y-1 text-xs text-slate-600">
                        {project.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#0A192F]/8">
                    {project.liveRoute ? (
                      <a
                        href={project.liveRoute === 'healthcare' ? HEALTHCARE_ROUTE_PATH : '/'}
                        onClick={(e) => handlePortfolioClick(e, project.id, project.liveRoute!)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B6B23] hover:text-[#0A192F] transition-colors"
                      >
                        <span>{project.liveUrlLabel}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-xs font-medium text-slate-500">
                        Internal platform · Walkthrough on discovery call
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 11 — WHY CHOOSE MK DIGITALVERSE                           */}
      {/* ================================================================= */}
      <section id="why-choose-mk" className="scroll-mt-24 py-20 sm:py-24 bg-[#F9F6F0] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Why Choose MK Digitalverse
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              A Website Development Partner That Understands Business.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_WEB_ITEMS.map((item) => (
              <div
                key={item.number}
                className="p-6 rounded-2xl bg-white border border-[#0A192F]/10 space-y-2.5"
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
      {/* SECTION 12 — ENGAGEMENT & INVESTMENT                              */}
      {/* ================================================================= */}
      <section id="engagement-investment" className="scroll-mt-24 py-20 sm:py-24 bg-[#FFFFFF] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Engagement &amp; Investment
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              Website Development Designed Around Your Requirements.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We do not apply flat one-size-fits-all pricing because website scope varies significantly. Every proposal is prepared after reviewing the practical factors below.
            </p>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-[#F5F2EB] border border-[#0A192F]/10 mb-10">
            <div className="flex items-center gap-2 mb-4">
              <Layers className="w-4 h-4 text-[#8B6B23]" />
              <h3 className="font-display font-bold text-base text-[#0A192F]">
                Factors That Shape Project Investment
              </h3>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-2.5 text-sm text-slate-700">
              {INVESTMENT_FACTORS.map((factor) => (
                <li key={factor} className="flex items-start gap-2">
                  <span className="text-[#C5A059] mt-0.5 shrink-0 font-bold">·</span>
                  <span>{factor}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ENGAGEMENT_TIERS.map((tier) => (
              <div
                key={tier.number}
                className="p-7 rounded-2xl bg-[#FDFBF7] border border-[#0A192F]/10 mk-card-light flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <span className="text-xs font-mono font-bold text-[#8B6B23] tabular-nums block">
                    {tier.number} · Engagement Category
                  </span>
                  <h3 className="font-display font-bold text-2xl text-[#0A192F]">
                    {tier.title}
                  </h3>
                  <p className="text-xs font-medium text-[#8B6B23]">
                    {tier.suitability}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {tier.description}
                  </p>
                  <ul className="space-y-2 pt-3 border-t border-[#0A192F]/8 text-xs sm:text-sm text-slate-600">
                    {tier.typicalScope.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-1" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`${CONTACT_ROUTE_PATH}#contact-form`}
                  onClick={(e) => handleNav(e, 'contact', 'contact-form', `Request Proposal (${tier.title})`)}
                  className="btn-navy-secondary px-5 py-3 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 min-h-[46px]"
                >
                  <span>Request a Website Project Proposal</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 13 — FAQ                                                  */}
      {/* ================================================================= */}
      <section id="faq" className="scroll-mt-24 py-20 sm:py-24 bg-[#FDFBF7] border-b border-[#0A192F]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Frequently Asked Questions
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              Website Design &amp; Development: Frequently Asked Questions.
            </h2>
          </div>

          <div className="divide-y divide-[#0A192F]/10 border-y border-[#0A192F]/10 bg-white rounded-2xl px-5 sm:px-8">
            {WEB_DESIGN_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`webdev-faq-answer-${idx}`}
                    id={`webdev-faq-btn-${idx}`}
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
                      id={`webdev-faq-answer-${idx}`}
                      role="region"
                      aria-labelledby={`webdev-faq-btn-${idx}`}
                      className="pt-3 pr-8 text-sm sm:text-base text-slate-600 leading-relaxed"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Contextual Internal Links */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
            {RELATED_INSIGHT_LINKS.map((link) => (
              <a
                key={link.title}
                href={link.route === 'services' ? '/services' : link.route === 'blogs' ? '/blogs' : '/about'}
                onClick={(e) => handleNav(e, link.route, link.anchor)}
                className="p-5 rounded-2xl bg-white border border-[#0A192F]/10 mk-card-light flex flex-col justify-between gap-3 group"
              >
                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-[#8B6B23]">{link.category}</span>
                  <h3 className="font-display font-bold text-base text-[#0A192F] group-hover:text-[#8B6B23] transition-colors">
                    {link.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {link.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#8B6B23]">
                  <span>{link.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 14 — FINAL CTA                                            */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-24 bg-[#0A192F] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.12] max-w-3xl mx-auto">
            Your Next Website Should Reflect the Future of Your Business.
          </h2>

          <p className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Whether you are launching a new business website, redesigning an existing platform, or planning a custom web solution, let&apos;s discuss what your business actually needs.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <a
              href={`${CONTACT_ROUTE_PATH}#contact-form`}
              onClick={(e) => handleNav(e, 'contact', 'contact-form', 'Discuss Your Website Project (Final CTA)')}
              className="btn-gold-primary px-8 py-4 rounded-xl text-sm inline-flex items-center gap-2 min-h-[50px]"
            >
              <span>Discuss Your Website Project</span>
              <ArrowRight className="w-4 h-4 text-[#0A192F]" />
            </a>

            <a
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => analytics.trackWhatsAppClick('WebDesignFinalCTA')}
              className="px-7 py-4 rounded-xl bg-white/8 border border-white/20 text-white text-sm font-semibold hover:border-[#D4AF37] hover:bg-white/12 transition-colors inline-flex items-center gap-2 min-h-[50px]"
            >
              <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
