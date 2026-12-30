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
  MessageCircle,
  ChevronDown
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { analytics } from '../../services/analytics';
import { BrandMark } from '../ui/BrandMark';
import { SERVICES_REGISTRY, getServiceHref } from '../../config/servicesRegistry';
import type { AppRoute } from '../../routes/router';
import { SERVICES_ROUTE_PATH } from '../../routes/router';

interface MultiIndustryHeaderProps {
  onOpenAuditModal: () => void;
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

const NAV_ITEMS: Array<{
  label: string;
  href: string;
  route: AppRoute;
  anchor?: string;
  hasDropdown?: boolean;
}> = [
  { label: 'Home', href: '/', route: 'home', anchor: 'home' },
  { label: 'About', href: '/about', route: 'about' },
  { label: 'Services', href: '/services', route: 'services', hasDropdown: true },
  { label: 'Industries', href: '/industries', route: 'industries' },
  { label: 'Blogs', href: '/blogs', route: 'blogs' },
  { label: 'Contact Us', href: '/contact', route: 'contact' }
];

export const MultiIndustryHeader: React.FC<MultiIndustryHeaderProps> = ({
  onOpenAuditModal,
  onNavigate
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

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
    setServicesDropdownOpen(false);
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
            {NAV_ITEMS.map((item) => {
              if (item.hasDropdown) {
                return (
                  <div
                    key={item.label}
                    className="relative py-3"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.route)}
                      className="mk-nav-link hover:text-[#0A192F] transition-colors flex items-center gap-1 cursor-pointer"
                      aria-expanded={servicesDropdownOpen}
                      aria-haspopup="true"
                    >
                      <span>{item.label}</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180 text-[#8B6B23]' : ''}`} />
                    </a>

                    {servicesDropdownOpen && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-[380px] pt-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                        <div className="bg-[#0A192F] border border-[#C5A059]/30 rounded-2xl shadow-2xl p-3 space-y-1 backdrop-blur-2xl">
                          <div className="px-3 py-2 border-b border-white/10 flex items-center justify-between mb-1">
                            <span className="text-xs font-mono font-bold text-[#D4AF37] uppercase tracking-wider">
                              Core Capabilities (7)
                            </span>
                            <a
                              href="/services"
                              onClick={(e) => handleNavClick(e, 'services')}
                              className="text-[11px] text-[#C5A059] hover:underline flex items-center gap-1 font-sans"
                            >
                              <span>View Overview</span>
                              <ArrowRight className="w-3 h-3" />
                            </a>
                          </div>

                          <div className="space-y-0.5 max-h-[360px] overflow-y-auto pr-1">
                            {SERVICES_REGISTRY.map((service) => {
                              const targetRoute: AppRoute = service.published ? 'service-web-design' : 'services';
                              const href = getServiceHref(service);
                              const IconComponent = service.icon;

                              return (
                                <a
                                  key={service.id}
                                  href={href}
                                  onClick={(e) => handleNavClick(e, targetRoute, service.published ? undefined : service.id)}
                                  className="p-2.5 rounded-xl hover:bg-[#102240] transition-colors flex items-start gap-3 group block"
                                >
                                  <div className="w-8 h-8 rounded-lg bg-[#C5A059]/10 border border-[#C5A059]/20 flex items-center justify-center shrink-0 group-hover:bg-[#C5A059]/25 transition-colors mt-0.5">
                                    <IconComponent className="w-4 h-4 text-[#D4AF37]" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-1">
                                      <span className="text-xs font-bold text-white group-hover:text-[#D4AF37] transition-colors truncate">
                                        {service.title}
                                      </span>
                                      {service.published && (
                                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#C5A059]/20 text-[#D4AF37] font-mono uppercase tracking-wider">
                                          Live
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                                      {service.summary}
                                    </p>
                                  </div>
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.route, item.anchor)}
                  className="mk-nav-link hover:text-[#0A192F] transition-colors py-3 whitespace-nowrap shrink-0"
                >
                  {item.label}
                </a>
              );
            })}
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
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
              <a
                href="/"
                onClick={(e) => handleNavClick(e, 'home', 'home')}
                className="px-4 py-3.5 rounded-xl text-base font-semibold text-[#0A192F] hover:bg-[#F5F2EB] transition-colors flex items-center justify-between min-h-[48px]"
              >
                <span>Home</span>
                <ArrowRight className="w-4 h-4 text-[#C5A059]" />
              </a>

              <a
                href="/about"
                onClick={(e) => handleNavClick(e, 'about')}
                className="px-4 py-3.5 rounded-xl text-base font-semibold text-[#0A192F] hover:bg-[#F5F2EB] transition-colors flex items-center justify-between min-h-[48px]"
              >
                <span>About</span>
                <ArrowRight className="w-4 h-4 text-[#C5A059]" />
              </a>

              {/* Mobile Services Accordion */}
              <div className="border border-[#0A192F]/10 rounded-2xl bg-[#F5F2EB] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="w-full px-4 py-3.5 flex items-center justify-between text-left text-[#0A192F] font-semibold min-h-[48px] cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <span>Services</span>
                    <span className="text-[10px] font-mono text-[#8B6B23] px-2 py-0.5 rounded-full bg-[#C5A059]/20">7 Core</span>
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180 text-[#8B6B23]' : ''}`} />
                </button>

                {mobileServicesOpen && (
                  <div className="px-3 pb-3 space-y-1.5 border-t border-[#0A192F]/10 pt-2 bg-white rounded-b-2xl">
                    <a
                      href="/services"
                      onClick={(e) => handleNavClick(e, 'services')}
                      className="p-2.5 rounded-xl bg-[#0A192F] text-[#D4AF37] text-xs font-bold flex items-center justify-between"
                    >
                      <span>Services Overview Page</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>

                    {SERVICES_REGISTRY.map((service) => {
                      const targetRoute: AppRoute = service.published ? 'service-web-design' : 'services';
                      const href = getServiceHref(service);
                      const IconComponent = service.icon;

                      return (
                        <a
                          key={service.id}
                          href={href}
                          onClick={(e) => handleNavClick(e, targetRoute, service.published ? undefined : service.id)}
                          className="p-2.5 rounded-xl hover:bg-[#FDFBF7] text-xs font-semibold text-[#0A192F] flex items-center gap-2.5 border border-[#0A192F]/5"
                        >
                          <IconComponent className="w-3.5 h-3.5 text-[#8B6B23] shrink-0" />
                          <span className="truncate flex-1">{service.title}</span>
                          {service.published && (
                            <span className="text-[8px] font-mono uppercase bg-[#C5A059]/20 text-[#8B6B23] px-1.5 py-0.5 rounded">Live</span>
                          )}
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>

              <a
                href="/industries"
                onClick={(e) => handleNavClick(e, 'industries')}
                className="px-4 py-3.5 rounded-xl text-base font-semibold text-[#0A192F] hover:bg-[#F5F2EB] transition-colors flex items-center justify-between min-h-[48px]"
              >
                <span>Industries</span>
                <ArrowRight className="w-4 h-4 text-[#C5A059]" />
              </a>

              <a
                href="/blogs"
                onClick={(e) => handleNavClick(e, 'blogs')}
                className="px-4 py-3.5 rounded-xl text-base font-semibold text-[#0A192F] hover:bg-[#F5F2EB] transition-colors flex items-center justify-between min-h-[48px]"
              >
                <span>Blogs</span>
                <ArrowRight className="w-4 h-4 text-[#C5A059]" />
              </a>

              <a
                href="/contact"
                onClick={(e) => handleNavClick(e, 'contact')}
                className="px-4 py-3.5 rounded-xl text-base font-semibold text-[#0A192F] hover:bg-[#F5F2EB] transition-colors flex items-center justify-between min-h-[48px]"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4 text-[#C5A059]" />
              </a>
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
