import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  Search,
  Send,
  X
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { analytics } from '../../services/analytics';
import { submitNewsletterSubscriber } from '../../services/supabaseNewsletter';
import { getAttributionData } from '../../lib/utm';
import { getRouteHref, type AppRoute } from '../../routes/router';
import { GROWTH_GUIDES } from '../home/multiIndustryData';
import {
  BLOG_CATEGORIES,
  FEATURED_INSIGHT,
  INDUSTRY_INSIGHTS,
  INSIGHTS_LIBRARY,
  type BlogCategory
} from './blogsData';
import { InsightCard } from './InsightCard';

import blogsHeroImg from '../../assets/images/mk_blogs_hero_1798537832683.jpg';

interface BlogsPageProps {
  onOpenAuditModal: () => void;
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export const BlogsPage: React.FC<BlogsPageProps> = ({
  onOpenAuditModal,
  onNavigate
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<BlogCategory>('all');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [featuredImgFailed, setFeaturedImgFailed] = useState(false);

  // Newsletter form state (reusing existing approved submitNewsletterSubscriber)
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribeSuccess, setSubscribeSuccess] = useState<string | null>(null);
  const [subscribeError, setSubscribeError] = useState<string | null>(null);

  const filteredEntries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return INSIGHTS_LIBRARY.filter((entry) => {
      const matchesCategory =
        activeCategory === 'all' || entry.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      const haystack = [
        entry.title,
        entry.category,
        entry.summary,
        entry.statusLabel,
        ...entry.keyTopics
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [activeCategory, searchQuery]);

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

  const scrollToNewsletter = () => {
    const el = document.getElementById('newsletter');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const input = document.getElementById('blogs-newsletter-email');
      if (input instanceof HTMLInputElement) {
        window.setTimeout(() => input.focus({ preventScroll: true }), 450);
      }
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setSubscribeError('Please enter your email address.');
      return;
    }

    setSubmitting(true);
    setSubscribeError(null);
    setSubscribeSuccess(null);

    try {
      const attribution = getAttributionData();
      const result = await submitNewsletterSubscriber({
        email: trimmed,
        source: 'blogs_insights_newsletter',
        utm_source: attribution.utm_source,
        utm_medium: attribution.utm_medium,
        utm_campaign: attribution.utm_campaign
      });
      analytics.trackCustomEvent('newsletter_subscription', {
        source: 'blogs_insights_newsletter'
      });
      setSubscribeSuccess(
        result.alreadySubscribed
          ? 'You are already subscribed to Growth Briefing. We will share new insights as they publish.'
          : result.message || 'Subscribed to Growth Briefing. Thank you for joining.'
      );
      setEmail('');
    } catch (err) {
      setSubscribeError(
        err instanceof Error && err.message
          ? err.message
          : 'Unable to subscribe right now. Please try again or email us directly.'
      );
    } finally {
      setSubmitting(false);
    }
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
                <span>Blogs &amp; Insights</span>
              </div>

              <h1 className="font-display font-extrabold text-[#0A192F] tracking-tight leading-[1.08] text-[clamp(2.2rem,4.1vw,3.6rem)]">
                Practical thinking on digital growth, systems, and execution.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[58ch]">
                MK Digitalverse Insights is built for founders, business owners, and decision-makers who value clear strategy over promotional noise. Full articles are being prepared; below you can explore our planned editorial briefings, live guides, and industry resources.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={scrollToNewsletter}
                  className="btn-gold-primary px-7 py-3.5 rounded-xl text-sm inline-flex items-center gap-2 cursor-pointer min-h-[48px] whitespace-nowrap"
                >
                  <span>Subscribe to Briefing</span>
                  <ArrowRight className="w-4 h-4 text-[#0A192F]" />
                </button>

                <a
                  href="/blogs#insights-library"
                  onClick={(e) => handleNav(e, 'blogs', 'insights-library')}
                  className="px-6 py-3.5 rounded-xl bg-white border border-[#0A192F]/15 text-[#0A192F] text-sm font-semibold hover:border-[#C5A059] hover:bg-[#F9F6F0] transition-colors inline-flex items-center gap-2 min-h-[48px] whitespace-nowrap"
                >
                  <span>Browse Topics</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-2xl overflow-hidden border border-[#0A192F]/10 bg-[#F5F2EB] mk-card-light min-h-[280px] sm:min-h-[380px] lg:min-h-full">
                {!heroImgFailed ? (
                  <img
                    src={blogsHeroImg}
                    alt="Executive reading room with travertine desk, navy folio, and natural sunlight"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#F5F2EB]">
                    <BookOpen className="w-10 h-10 text-[#C5A059] mb-3" />
                    <p className="font-display font-bold text-[#0A192F] text-lg">
                      MK Digitalverse Insights
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. FEATURED EDITORIAL PREVIEW                                     */}
      {/* ================================================================= */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Featured Editorial Preview
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0A192F] tracking-tight mt-1">
                Upcoming Lead Briefing
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Clearly marked editorial outline — not yet published as a full article
            </p>
          </div>

          <article className="rounded-3xl overflow-hidden bg-[#FDFBF7] border border-[#0A192F]/10 grid grid-cols-1 lg:grid-cols-12 mk-card-light">
            <div className="lg:col-span-6 bg-[#F5F2EB] min-h-[260px] lg:min-h-[380px] overflow-hidden">
              {!featuredImgFailed ? (
                <img
                  src={FEATURED_INSIGHT.image}
                  alt={FEATURED_INSIGHT.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setFeaturedImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center">
                  <BookOpen className="w-10 h-10 text-[#C5A059]" />
                </div>
              )}
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center gap-5">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                  {FEATURED_INSIGHT.category}
                </p>
                <p className="text-xs font-medium text-slate-500">
                  {FEATURED_INSIGHT.statusLabel} · {FEATURED_INSIGHT.editorialDesk}
                </p>
              </div>

              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0A192F] leading-tight tracking-tight">
                {FEATURED_INSIGHT.title}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {FEATURED_INSIGHT.summary}
              </p>

              <ul className="space-y-2 text-sm text-slate-600">
                {FEATURED_INSIGHT.keyTopics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#8B6B23] shrink-0 mt-0.5" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3.5 pt-3 border-t border-[#0A192F]/10">
                <a
                  href={getRouteHref(FEATURED_INSIGHT.relatedRoute, FEATURED_INSIGHT.relatedAnchor)}
                  onClick={(e) =>
                    handleNav(e, FEATURED_INSIGHT.relatedRoute, FEATURED_INSIGHT.relatedAnchor)
                  }
                  className="btn-navy-secondary px-6 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2 min-h-[44px]"
                >
                  <span>{FEATURED_INSIGHT.relatedLabel}</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                </a>

                <button
                  type="button"
                  onClick={scrollToNewsletter}
                  className="px-5 py-3 rounded-xl bg-white border border-[#0A192F]/15 text-sm font-semibold text-[#0A192F] hover:border-[#C5A059] transition-colors cursor-pointer min-h-[44px]"
                >
                  Notify When Published
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3 & 4. SEARCHABLE, FILTERABLE CATEGORIES & EDITORIAL GRID         */}
      {/* ================================================================= */}
      <section
        id="insights-library"
        className="py-20 sm:py-24 bg-[#FDFBF7] border-b border-[#0A192F]/10 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Insights &amp; Editorial Roadmap
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                Explore topics across strategy, systems, and growth.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Search by keyword or filter across all nine editorial categories. Entries marked as Editorial Preview are planned briefings—not published articles—and link directly to live service or industry pages.
              </p>
            </div>

            {/* Accessible Search Control */}
            <div className="w-full lg:w-80 shrink-0">
              <label htmlFor="blogs-search-input" className="sr-only">
                Search insights and topics
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="blogs-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search topics, funnels, AI..."
                  className="w-full pl-10 pr-9 py-3 rounded-xl bg-white border border-[#0A192F]/15 text-sm text-[#0A192F] placeholder-slate-400 focus:outline-none focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md flex items-center justify-center text-slate-400 hover:text-[#0A192F] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Accessible Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter insights by category"
            className="flex flex-wrap items-center gap-2 pb-6 mb-10 border-b border-[#0A192F]/10"
          >
            {BLOG_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls="insights-grid"
                  onClick={() => {
                    setActiveCategory(category.id);
                    analytics.trackCustomEvent('blogs_category_filter', {
                      category: category.id
                    });
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer min-h-[38px] whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#0A192F] text-white border border-[#0A192F]'
                      : 'bg-white text-[#0A192F]/80 border border-[#0A192F]/12 hover:border-[#C5A059] hover:text-[#0A192F]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="mb-6 flex items-center justify-between gap-4 text-xs text-slate-500">
            <p aria-live="polite" className="tabular-nums">
              Showing {filteredEntries.length} of {INSIGHTS_LIBRARY.length} topics
            </p>
            {(activeCategory !== 'all' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="font-semibold text-[#8B6B23] hover:text-[#0A192F] transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>

          {filteredEntries.length > 0 ? (
            <div
              id="insights-grid"
              role="tabpanel"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
            >
              {filteredEntries.map((entry) => (
                <InsightCard
                  key={entry.id}
                  entry={entry}
                  onNavigate={onNavigate}
                  onNotifyClick={scrollToNewsletter}
                />
              ))}
            </div>
          ) : (
            <div
              id="insights-grid"
              role="tabpanel"
              className="py-16 px-6 rounded-2xl bg-white border border-[#0A192F]/10 text-center space-y-4"
            >
              <BookOpen className="w-8 h-8 text-[#C5A059] mx-auto" />
              <div className="space-y-1">
                <h3 className="font-display font-bold text-lg text-[#0A192F]">
                  No matching topics found
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Try another search keyword or reset your filters to view all nine editorial categories.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="btn-navy-secondary px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
              >
                Show All Topics
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. INDUSTRY-FOCUSED INSIGHTS                                      */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-24 bg-[#FFFFFF] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Industry-Focused Insights
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                Context matters across every sector.
              </h2>
            </div>
            <a
              href="/industries"
              onClick={(e) => handleNav(e, 'industries')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#8B6B23] hover:text-[#0A192F] transition-colors shrink-0"
            >
              <span>Browse all 15 industries</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRY_INSIGHTS.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl overflow-hidden bg-[#FDFBF7] border border-[#0A192F]/10 flex flex-col mk-card-light"
              >
                <div className="aspect-[4/3] bg-[#F5F2EB] overflow-hidden border-b border-[#0A192F]/8">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1 gap-3">
                  <p className="text-xs font-semibold text-[#8B6B23]">{item.sector}</p>
                  <h3 className="font-display font-bold text-base text-[#0A192F] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.summary}
                  </p>
                  <div className="mt-auto pt-3 border-t border-[#0A192F]/8">
                    <a
                      href={getRouteHref(item.route, item.anchor)}
                      onClick={(e) => handleNav(e, item.route, item.anchor)}
                      className="text-xs font-semibold text-[#0A192F] hover:text-[#8B6B23] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. PRACTICAL GUIDES & EDUCATIONAL RESOURCES (REUSES GROWTH_GUIDES)*/}
      {/* ================================================================= */}
      <section className="py-20 sm:py-24 bg-[#F5F2EB] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Practical Guides &amp; Briefings
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              Resources available right now.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GROWTH_GUIDES.map((guide) => (
              <article
                key={guide.id}
                className="p-6 sm:p-7 rounded-2xl bg-white border border-[#0A192F]/10 flex flex-col justify-between gap-5 mk-card-light"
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
                      href={getRouteHref(guide.targetRoute)}
                      onClick={(e) => handleNav(e, guide.targetRoute!)}
                      className="text-xs sm:text-sm font-semibold text-[#0A192F] hover:text-[#8B6B23] inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                    >
                      <span>{guide.actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleBookCall(`GuideBriefing:${guide.id}`)}
                      className="text-xs sm:text-sm font-semibold text-[#8B6B23] hover:text-[#0A192F] inline-flex items-center gap-1 whitespace-nowrap transition-colors cursor-pointer"
                    >
                      <span>{guide.actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 7. NEWSLETTER SUBSCRIPTION (EXISTING APPROVED INTEGRATION)        */}
      {/* ================================================================= */}
      <section
        id="newsletter"
        className="py-20 sm:py-24 bg-[#FDFBF7] border-b border-[#0A192F]/10 scroll-mt-24"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#C5A059]/45 shadow-sm text-center space-y-6">
            <div className="space-y-3 max-w-2xl mx-auto">
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Growth Briefing Newsletter
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0A192F] tracking-tight leading-tight">
                Receive new insights as they are published.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Occasional, practical notes on digital growth strategy, conversion websites, sales funnels, and AI automation—no spam, no inflated claims.
              </p>
            </div>

            {subscribeSuccess ? (
              <div
                role="status"
                aria-live="polite"
                className="max-w-lg mx-auto p-4 rounded-xl bg-[#FDFBF7] border border-[#C5A059]/50 text-[#0A192F] text-sm flex items-center justify-center gap-2.5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#8B6B23] shrink-0" />
                <span>{subscribeSuccess}</span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                noValidate
                className="max-w-lg mx-auto space-y-3"
              >
                <label htmlFor="blogs-newsletter-email" className="sr-only">
                  Email address
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    id="blogs-newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (subscribeError) setSubscribeError(null);
                    }}
                    placeholder="you@company.com"
                    className="flex-1 px-4 py-3.5 rounded-xl bg-[#FDFBF7] border border-[#0A192F]/15 text-sm text-[#0A192F] placeholder-slate-400 focus:outline-none focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-gold-primary px-6 py-3.5 rounded-xl text-sm inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 min-h-[48px] whitespace-nowrap"
                  >
                    <Send className="w-4 h-4 text-[#0A192F]" />
                    <span>{submitting ? 'Subscribing…' : 'Subscribe'}</span>
                  </button>
                </div>
                {subscribeError && (
                  <p role="alert" className="text-xs font-medium text-rose-600">
                    {subscribeError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 8. FINAL DISCOVERY-CALL CTA                                       */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-24 bg-[#0A192F] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-xs font-semibold text-[#D4AF37] tracking-wide">
            Discuss Your Growth Priorities
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.6rem] tracking-tight leading-[1.12]">
            Have a specific digital challenge you would like to talk through?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            You do not have to wait for an article to get clarity on your website, funnels, campaigns, or automation workflows. Book a straightforward discovery call with MK Digitalverse.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => handleBookCall('BlogsFinalCTA')}
              className="btn-gold-primary px-8 py-4 rounded-xl text-sm inline-flex items-center gap-2 cursor-pointer min-h-[48px]"
            >
              <span>Book Discovery Call</span>
              <ArrowRight className="w-4 h-4 text-[#0A192F]" />
            </button>

            <a
              href={SITE_CONFIG.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => analytics.trackWhatsAppClick('BlogsFinalCTA')}
              className="px-6 py-4 rounded-xl bg-white/8 border border-white/20 text-white text-sm font-semibold hover:border-[#D4AF37] hover:bg-white/12 transition-colors inline-flex items-center gap-2 min-h-[48px]"
            >
              <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
              <span>Message on WhatsApp</span>
            </a>
          </div>

          <div className="pt-8 mt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs sm:text-sm text-slate-300">
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              onClick={() => analytics.trackEmailClick('BlogsFinalCTA')}
              className="inline-flex items-center gap-2 hover:text-[#D4AF37] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#D4AF37]" />
              <span>{SITE_CONFIG.contact.email}</span>
            </a>
            <a
              href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, '')}`}
              onClick={() => analytics.trackPhoneClick('BlogsFinalCTA')}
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
