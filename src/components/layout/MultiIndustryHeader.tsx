import React, { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  Clock,
  ArrowRight,
  Menu,
  X,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  MessageCircle
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { analytics } from '../../services/analytics';
import { BrandMark } from '../ui/BrandMark';
import type { AppRoute } from '../../routes/router';

interface MultiIndustryHeaderProps {
  onOpenAuditModal: () => void;
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

const NAV_ITEMS: Array<{
  label: string;
  href: string;
  route: AppRoute;
  anchor?: string;
}> = [
  { label: 'Home', href: '/', route: 'home', anchor: 'home' },
  { label: 'About', href: '/about', route: 'about' },
  { label: 'Services', href: '/#services', route: 'home', anchor: 'services' },
  { label: 'Industries', href: '/#industries', route: 'home', anchor: 'industries' },
  { label: 'Blogs', href: '/#blogs', route: 'home', anchor: 'blogs' },
  { label: 'Contact Us', href: '/#contact', route: 'home', anchor: 'contact' }
];

export const MultiIndustryHeader: React.FC<MultiIndustryHeaderProps> = ({
  onOpenAuditModal,
  onNavigate
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    anchor?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    if (route === 'home' && anchor === 'home') {
      onNavigate('home');
      return;
    }
    onNavigate(route, anchor);
  };

  const socialLinks = [
    { label: 'Facebook', href: SITE_CONFIG.socials.facebook, icon: Facebook },
    { label: 'Instagram', href: SITE_CONFIG.socials.instagram, icon: Instagram },
    { label: 'LinkedIn', href: SITE_CONFIG.socials.linkedin, icon: Linkedin },
    { label: 'YouTube', href: SITE_CONFIG.socials.youtube, icon: Youtube },
    { label: 'WhatsApp', href: SITE_CONFIG.socials.whatsapp, icon: MessageCircle }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* 1. Top Contact Bar */}
      <div className="bg-[#0A192F] text-slate-200 border-b border-[#C5A059]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 text-[11px] sm:text-xs">
          <div className="flex items-center gap-4 sm:gap-5 min-w-0">
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              onClick={() => analytics.trackEmailClick('TopContactBar')}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#D4AF37] transition-colors whitespace-nowrap truncate"
            >
              <Mail className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              <span className="truncate">{SITE_CONFIG.contact.email}</span>
            </a>

            <a
              href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, '')}`}
              onClick={() => analytics.trackPhoneClick('TopContactBar')}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              <span>{SITE_CONFIG.contact.phone}</span>
            </a>

            <span className="hidden lg:inline-flex items-center gap-1.5 text-slate-300 whitespace-nowrap shrink-0">
              <Clock className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              <span>{SITE_CONFIG.contact.executiveHours}</span>
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 shrink-0">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={label === 'WhatsApp' ? () => analytics.trackWhatsAppClick('TopContactBar') : undefined}
                aria-label={`MK Digitalverse on ${label}`}
                title={label}
                className="w-6 h-6 rounded-md flex items-center justify-center text-slate-300 hover:text-[#D4AF37] hover:bg-white/10 transition-colors"
              >
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <div
        className={`transition-all duration-200 border-b ${
          scrolled
            ? 'bg-[#FDFBF7]/96 backdrop-blur-lg border-[#0A192F]/12 shadow-sm'
            : 'bg-[#FDFBF7]/92 backdrop-blur-md border-[#0A192F]/8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, 'home', 'home')}
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-lg py-1"
            aria-label="MK Digitalverse Home"
          >
            <BrandMark size="sm" />
            <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-[#0A192F] whitespace-nowrap">
              MK Digitalverse
            </span>
          </a>

          {/* Primary Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#0A192F]/80"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.route, item.anchor)}
                className="mk-nav-link hover:text-[#0A192F] transition-colors py-3 whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Primary Action & Mobile Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenAuditModal}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A192F] text-white text-xs font-semibold hover:bg-[#13294B] border border-[#C5A059]/35 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            >
              <span>Book Strategy Call</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-11 h-11 rounded-xl border border-[#0A192F]/15 bg-white text-[#0A192F] flex items-center justify-center hover:border-[#C5A059] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 bg-[#0A192F]/45 backdrop-blur-xs z-40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="lg:hidden fixed inset-x-0 top-[100px] bottom-0 bg-[#FDFBF7] z-50 border-t border-[#0A192F]/10 px-5 py-6 overflow-y-auto flex flex-col justify-between">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.route, item.anchor)}
                  className="px-4 py-3.5 rounded-xl text-base font-semibold text-[#0A192F] hover:bg-[#F5F2EB] transition-colors flex items-center justify-between min-h-[48px]"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A059]" />
                </a>
              ))}
            </nav>

            <div className="pt-6 border-t border-[#0A192F]/10 space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuditModal();
                }}
                className="btn-gold-primary w-full py-3.5 px-6 rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer min-h-[48px]"
              >
                <span>Book Strategy Call</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex flex-col gap-2 text-xs text-slate-600 pt-1">
                <span>{SITE_CONFIG.contact.executiveHours}</span>
                <span>{SITE_CONFIG.contact.location}</span>
              </div>

              <div className="flex items-center gap-2 pt-1">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`MK Digitalverse on ${label}`}
                    className="w-10 h-10 rounded-lg border border-[#0A192F]/12 bg-white flex items-center justify-center text-[#0A192F] hover:border-[#C5A059] hover:text-[#8B6B23] transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
};
