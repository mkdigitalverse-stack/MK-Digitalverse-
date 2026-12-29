import React, { useState } from 'react';
import {
  ArrowRight,
  Clock,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck
} from 'lucide-react';
import { analytics } from '../../services/analytics';
import { HEALTHCARE_ROUTE_PATH, type AppRoute } from '../../routes/router';
import { ContactForm } from './ContactForm';

import contactHeroImg from '../../assets/images/mk_contact_hero_1798538228801.jpg';

interface ContactPageProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

const CONTACT_EMAIL = 'mkdigitalverse@gmail.com';
const CONTACT_PHONE_DISPLAY = '+91 93358 17155';
const CONTACT_TEL_HREF = 'tel:+919335817155';
const CONTACT_WHATSAPP_HREF = 'https://wa.me/919335817155';
const BUSINESS_HOURS = 'Mon–Sat, 9 AM – 7 PM IST';

const NEXT_STEPS = [
  {
    number: '01',
    title: 'We Review Your Enquiry',
    description:
      'We understand your business, requirements, and current challenges.'
  },
  {
    number: '02',
    title: 'Discovery Conversation',
    description:
      'We discuss your objectives and identify relevant opportunities.'
  },
  {
    number: '03',
    title: 'Recommended Next Steps',
    description:
      'We outline a practical direction based on your business requirements.'
  }
];

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    anchor?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(route, anchor);
  };

  const scrollToForm = () => {
    const el = document.getElementById('contact-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const firstInput = document.getElementById('contact-fullName');
      if (firstInput instanceof HTMLInputElement) {
        window.setTimeout(() => firstInput.focus({ preventScroll: true }), 450);
      }
    }
  };

  return (
    <div className="bg-[#FDFBF7] text-[#0A192F] font-sans">
      {/* ================================================================= */}
      {/* SECTION 1: HERO                                                   */}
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
                <span>Contact Us</span>
              </div>

              <h1 className="font-display font-extrabold text-[#0A192F] tracking-tight leading-[1.08] text-[clamp(2.2rem,4.1vw,3.6rem)]">
                Let&apos;s Build Your Next Stage of Digital Growth.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[58ch]">
                Tell us about your business, your current challenges, and where you want to go. Let&apos;s explore how strategy, websites, performance marketing, AI, and digital systems can support your next stage of growth.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    analytics.trackCTAClick('Start a Conversation', 'ContactHero');
                    scrollToForm();
                  }}
                  className="btn-gold-primary px-7 py-3.5 rounded-xl text-sm inline-flex items-center gap-2 cursor-pointer min-h-[48px] whitespace-nowrap"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="w-4 h-4 text-[#0A192F]" />
                </button>

                <a
                  href={CONTACT_WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => analytics.trackWhatsAppClick('ContactHero')}
                  className="px-6 py-3.5 rounded-xl bg-white border border-[#0A192F]/15 text-[#0A192F] text-sm font-semibold hover:border-[#C5A059] hover:bg-[#F9F6F0] transition-colors inline-flex items-center gap-2 min-h-[48px] whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#8B6B23]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-2xl overflow-hidden border border-[#0A192F]/10 bg-[#F5F2EB] mk-card-light min-h-[280px] sm:min-h-[380px] lg:min-h-full">
                {!heroImgFailed ? (
                  <img
                    src={contactHeroImg}
                    alt="Warm executive consultation lounge in ivory travertine and deep navy"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#F5F2EB]">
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
      {/* SECTION 2: CONTACT OPTIONS                                        */}
      {/* ================================================================= */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Call Us */}
            <a
              href={CONTACT_TEL_HREF}
              onClick={() => analytics.trackPhoneClick('ContactOptions')}
              className="p-7 rounded-2xl bg-[#FDFBF7] border border-[#0A192F]/10 mk-card-light flex flex-col gap-4 group"
            >
              <div className="w-11 h-11 rounded-xl bg-white border border-[#C5A059]/40 flex items-center justify-center">
                <Phone className="w-5 h-5 text-[#8B6B23]" />
              </div>
              <div className="space-y-1">
                <h2 className="font-display font-bold text-lg text-[#0A192F] group-hover:text-[#8B6B23] transition-colors">
                  Call Us
                </h2>
                <p className="text-base font-semibold text-[#0A192F] tabular-nums">
                  {CONTACT_PHONE_DISPLAY}
                </p>
                <p className="text-xs text-slate-500">
                  {BUSINESS_HOURS}
                </p>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href={CONTACT_WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => analytics.trackWhatsAppClick('ContactOptions')}
              className="p-7 rounded-2xl bg-[#FDFBF7] border border-[#0A192F]/10 mk-card-light flex flex-col gap-4 group"
            >
              <div className="w-11 h-11 rounded-xl bg-white border border-[#C5A059]/40 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-[#8B6B23]" />
              </div>
              <div className="space-y-1">
                <h2 className="font-display font-bold text-lg text-[#0A192F] group-hover:text-[#8B6B23] transition-colors">
                  WhatsApp
                </h2>
                <p className="text-base font-semibold text-[#0A192F] tabular-nums">
                  {CONTACT_PHONE_DISPLAY}
                </p>
                <p className="text-xs text-slate-500">
                  Direct message for quick questions
                </p>
              </div>
            </a>

            {/* Email */}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              onClick={() => analytics.trackEmailClick('ContactOptions')}
              className="p-7 rounded-2xl bg-[#FDFBF7] border border-[#0A192F]/10 mk-card-light flex flex-col gap-4 group"
            >
              <div className="w-11 h-11 rounded-xl bg-white border border-[#C5A059]/40 flex items-center justify-center">
                <Mail className="w-5 h-5 text-[#8B6B23]" />
              </div>
              <div className="space-y-1">
                <h2 className="font-display font-bold text-lg text-[#0A192F] group-hover:text-[#8B6B23] transition-colors">
                  Email
                </h2>
                <p className="text-base font-semibold text-[#0A192F] break-all">
                  {CONTACT_EMAIL}
                </p>
                <p className="text-xs text-slate-500">
                  Share briefs, scopes, or project details
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 3: DISCOVERY ENQUIRY FORM                                 */}
      {/* ================================================================= */}
      <section
        id="contact-form"
        className="py-20 sm:py-28 bg-[#FDFBF7] border-b border-[#0A192F]/10 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                  Start a Discovery Conversation
                </p>
                <h2 className="font-display font-extrabold text-3xl text-[#0A192F] tracking-tight leading-[1.15]">
                  Share a clear picture of what you are building.
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  The more context you share about your industry, goals, and bottlenecks, the more practical our first conversation will be.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F5F2EB] border border-[#0A192F]/10 space-y-4">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0A192F]">
                  <Clock className="w-4 h-4 text-[#8B6B23] shrink-0" />
                  <span>Response Hours</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {BUSINESS_HOURS} · India, serving businesses globally.
                </p>
                <div className="pt-3 border-t border-[#0A192F]/10 space-y-2 text-xs text-slate-600">
                  <p>
                    Looking for our dedicated healthcare vertical?{' '}
                    <a
                      href={HEALTHCARE_ROUTE_PATH}
                      onClick={(e) => handleNav(e, 'healthcare')}
                      className="font-semibold text-[#8B6B23] hover:text-[#0A192F] underline decoration-[#C5A059]/45 underline-offset-2"
                    >
                      Open Healthcare page
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 4: WHAT HAPPENS NEXT?                                     */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-24 bg-[#FFFFFF] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
              Process
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
              What Happens Next?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              A calm, straightforward process focused on understanding fit before recommending any engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NEXT_STEPS.map((step) => (
              <div
                key={step.number}
                className="p-7 rounded-2xl bg-[#FDFBF7] border border-[#0A192F]/10 space-y-3 mk-card-light"
              >
                <span className="text-sm font-mono font-bold text-[#8B6B23] tabular-nums block">
                  {step.number}
                </span>
                <h3 className="font-display font-bold text-xl text-[#0A192F]">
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
      {/* SECTION 5: WHO WE WORK WITH                                       */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-24 bg-[#F5F2EB] border-b border-[#0A192F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                Who We Work With
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight leading-[1.15]">
                Ambitious businesses across multiple industries.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                MK Digitalverse partners with growing organizations across 15 business sectors—including wellness, real estate, interior design, construction, education, coaching, LMS, e-commerce, fashion, hospitality, and professional services—alongside our dedicated healthcare vertical page.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3.5">
              <a
                href="/industries"
                onClick={(e) => handleNav(e, 'industries')}
                className="btn-navy-secondary px-6 py-4 rounded-xl text-sm font-semibold inline-flex items-center justify-between gap-3 min-h-[48px]"
              >
                <span>Explore All Industries</span>
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
              </a>

              <a
                href={HEALTHCARE_ROUTE_PATH}
                onClick={(e) => handleNav(e, 'healthcare')}
                className="px-6 py-4 rounded-xl bg-white border border-[#C5A059]/60 text-[#0A192F] text-sm font-semibold hover:bg-[#FDFBF7] transition-colors inline-flex items-center justify-between gap-3 min-h-[48px]"
              >
                <span>Healthcare Digital Growth Page</span>
                <ArrowRight className="w-4 h-4 text-[#8B6B23]" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 6: FINAL CTA                                              */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-24 bg-[#0A192F] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.6rem] tracking-tight leading-[1.12]">
            Your Next Growth Decision Starts With a Conversation.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Share your requirements and let&apos;s explore whether MK Digitalverse is the right growth partner for your business.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => {
                analytics.trackCTAClick('Discuss Your Project', 'ContactFinalCTA');
                scrollToForm();
              }}
              className="btn-gold-primary px-8 py-4 rounded-xl text-sm inline-flex items-center gap-2 cursor-pointer min-h-[48px]"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4 text-[#0A192F]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
