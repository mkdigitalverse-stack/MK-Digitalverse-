import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
  Send,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  MessageCircle
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { analytics } from '../../services/analytics';
import { submitNewsletterSubscriber } from '../../services/supabaseNewsletter';
import { getAttributionData } from '../../lib/utm';
import { BrandMark } from '../ui/BrandMark';
import { SERVICES_REGISTRY, getServiceHref } from '../../config/servicesRegistry';
import type { AppRoute } from '../../routes/router';

interface MultiIndustryFooterProps {
  onOpenAuditModal: () => void;
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export const MultiIndustryFooter: React.FC<MultiIndustryFooterProps> = ({
  onOpenAuditModal,
  onNavigate
}) => {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [subscribeError, setSubscribeError] = useState<string | null>(null);

  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    anchor?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(route, anchor);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubmitting(true);
    setSubscribeError(null);
    try {
      const attribution = getAttributionData();
      await submitNewsletterSubscriber({
        email: trimmed,
        source: 'multi_industry_footer_subscription',
        utm_source: attribution.utm_source,
        utm_medium: attribution.utm_medium,
        utm_campaign: attribution.utm_campaign
      });
      analytics.trackCustomEvent('newsletter_subscription', { source: 'multi_industry_footer' });
      setSubscribed(true);
      setEmail('');
    } catch {
      setSubscribeError('Unable to subscribe right now. Please email us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const socialLinks = [
    { label: 'Facebook', href: SITE_CONFIG.socials.facebook, icon: Facebook },
    { label: 'Instagram', href: SITE_CONFIG.socials.instagram, icon: Instagram },
    { label: 'LinkedIn', href: SITE_CONFIG.socials.linkedin, icon: Linkedin },
    { label: 'YouTube', href: SITE_CONFIG.socials.youtube, icon: Youtube },
    { label: 'WhatsApp', href: SITE_CONFIG.socials.whatsapp, icon: MessageCircle }
  ];

  return (
    <footer className="bg-[#0A192F] text-slate-300 border-t border-[#C5A059]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Verified Contact */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={(e) => handleLink(e, 'home')}
              className="inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-lg"
            >
              <BrandMark size="md" />
              <div>
                <span className="font-display font-extrabold text-lg text-white block leading-tight">
                  MK Digitalverse
                </span>
                <span className="text-xs text-[#D4AF37] block mt-0.5">
                  Digital Growth Partner
                </span>
              </div>
            </a>

            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Helping ambitious businesses across industries build connected growth systems through strategy, performance marketing, conversion websites, AI automation, funnels, personal branding, and SaaS solutions.
            </p>

            <div className="space-y-2.5 text-sm pt-1 border-t border-white/10">
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                onClick={() => analytics.trackEmailClick('MultiIndustryFooter')}
                className="flex items-center gap-2.5 text-slate-200 hover:text-[#D4AF37] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{SITE_CONFIG.contact.email}</span>
              </a>
              <a
                href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, '')}`}
                onClick={() => analytics.trackPhoneClick('MultiIndustryFooter')}
                className="flex items-center gap-2.5 text-slate-200 hover:text-[#D4AF37] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{SITE_CONFIG.contact.phone}</span>
              </a>
              <div className="flex items-center gap-2.5 text-slate-300">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{SITE_CONFIG.contact.executiveHours}</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{SITE_CONFIG.contact.location}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={label === 'WhatsApp' ? () => analytics.trackWhatsAppClick('MultiIndustryFooter') : undefined}
                  aria-label={`MK Digitalverse on ${label}`}
                  className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center text-slate-200 hover:text-[#D4AF37] hover:border-[#C5A059] transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-white pb-2 border-b border-white/10">
              Services (7)
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_REGISTRY.map((service) => {
                const route: AppRoute = service.published ? 'service-web-design' : 'services';
                const href = getServiceHref(service);
                return (
                  <li key={service.id}>
                    <a
                      href={href}
                      onClick={(e) => handleLink(e, route, service.published ? undefined : service.id)}
                      className="text-slate-300 hover:text-[#D4AF37] transition-colors inline-flex items-center gap-1.5 group"
                    >
                      <span className="truncate">{service.title}</span>
                      {service.published && (
                        <span className="text-[8px] font-mono uppercase bg-[#C5A059]/20 text-[#D4AF37] px-1.5 py-0.5 rounded">Live</span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Industries Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-white pb-2 border-b border-white/10">
              Industries
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/Industries/Healthcare"
                  onClick={(e) => handleLink(e, 'healthcare')}
                  className="text-[#D4AF37] hover:text-white transition-colors inline-flex items-center gap-1 font-medium"
                >
                  <span>Healthcare</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </li>
              {[
                { label: 'Real Estate', anchor: 'industry-real-estate' },
                { label: 'Interior Design', anchor: 'industry-interior-design' },
                { label: 'Education & Coaching', anchor: 'industry-education' },
                { label: 'LMS & Training', anchor: 'industry-lms-training' },
                { label: 'E-Commerce & Fashion', anchor: 'industry-ecommerce' },
                { label: 'View All 15 Industries', anchor: 'industry-directory' }
              ].map(({ label, anchor }) => (
                <li key={label}>
                  <a
                    href={`/industries#${anchor}`}
                    onClick={(e) => handleLink(e, 'industries', anchor)}
                    className="text-slate-300 hover:text-[#D4AF37] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-white pb-2 border-b border-white/10">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleLink(e, 'about')}
                  className="text-slate-300 hover:text-[#D4AF37] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/#approach"
                  onClick={(e) => handleLink(e, 'home', 'approach')}
                  className="text-slate-300 hover:text-[#D4AF37] transition-colors"
                >
                  Our Process
                </a>
              </li>
              <li>
                <a
                  href="/blogs"
                  onClick={(e) => handleLink(e, 'blogs')}
                  className="text-slate-300 hover:text-[#D4AF37] transition-colors"
                >
                  Blogs &amp; Guides
                </a>
              </li>
              <li>
                <a
                  href="/#faq"
                  onClick={(e) => handleLink(e, 'home', 'faq')}
                  className="text-slate-300 hover:text-[#D4AF37] transition-colors"
                >
                  FAQs
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, 'contact')}
                  className="text-slate-300 hover:text-[#D4AF37] transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAuditModal}
                  className="text-[#D4AF37] hover:text-white transition-colors font-medium cursor-pointer text-left"
                >
                  Book Strategy Call
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Briefing */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-white pb-2 border-b border-white/10">
              Growth Briefing
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Practical notes on digital strategy, websites, funnels, and AI automation.
            </p>
            {subscribed ? (
              <div className="p-3 rounded-xl bg-white/5 border border-[#C5A059]/40 text-[#D4AF37] text-xs flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>You are subscribed. Thank you for joining.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <label htmlFor="mi-footer-email" className="sr-only">
                  Email address
                </label>
                <div className="flex gap-1.5">
                  <input
                    id="mi-footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full min-w-0 px-3 py-2.5 rounded-lg bg-white/8 border border-white/15 text-white placeholder-slate-400 text-xs focus:outline-none focus:border-[#C5A059]"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    aria-label="Subscribe"
                    className="btn-gold-primary px-3 py-2.5 rounded-lg shrink-0 cursor-pointer disabled:opacity-60"
                  >
                    <Send className="w-3.5 h-3.5 text-[#0A192F]" />
                  </button>
                </div>
                {subscribeError && (
                  <p className="text-xs text-rose-300">{subscribeError}</p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <span>© {new Date().getFullYear()} MK Digitalverse. All rights reserved.</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>Digital Growth Partner</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="/Industries/Healthcare" onClick={(e) => handleLink(e, 'healthcare')} className="hover:text-[#D4AF37] transition-colors">
              Healthcare Vertical
            </a>
            <a href="#/admin" className="hover:text-white transition-colors">
              Admin Portal
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
