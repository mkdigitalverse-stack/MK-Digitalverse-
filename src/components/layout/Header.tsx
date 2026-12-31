import React, { useState, useEffect } from 'react';
import { IndustryType } from '../../types';
import { SITE_CONFIG } from '../../config/site';
import { BrandMark } from '../ui/BrandMark';
import { SERVICES_REGISTRY, getServiceHref } from '../../config/servicesRegistry';
import { 
  HeartPulse, 
  ArrowRight, 
  Menu, 
  X, 
  Sparkles,
  ChevronDown,
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
  MessageCircle,
  Globe
} from 'lucide-react';

import { AppRoute, getRouteHref, WEBSITE_DESIGN_SERVICE_ROUTE_PATH, SERVICES_ROUTE_PATH } from '../../routes/router';

interface HeaderProps {
  activeIndustry: IndustryType;
  onSelectIndustry: (ind: IndustryType) => void;
  onOpenAuditModal: () => void;
  currentRoute?: AppRoute;
  onNavigate?: (route: AppRoute, anchor?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeIndustry,
  onSelectIndustry,
  onOpenAuditModal,
  currentRoute = 'home',
  onNavigate
}) => {
  const sectionTargetRoute: AppRoute = currentRoute === 'healthcare' ? 'healthcare' : 'home';

  const handleRouteClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    anchor?: string
  ) => {
    if (!onNavigate) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(route, anchor);
    setMobileMenuOpen(false);
    setActiveDropdown(false);
  };

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll and handle Escape key when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setMobileMenuOpen(false);
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#050B18]/90 backdrop-blur-xl border-b border-[#C5A059]/30 py-3 shadow-2xl shadow-black/50' 
          : 'bg-[#050B18]/75 backdrop-blur-md border-b border-white/10 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo & Tagline */}
          <a 
            href={getRouteHref('home')}
            onClick={(e) => handleRouteClick(e, 'home')}
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-xl p-1"
            aria-label="MK Digitalverse Home"
          >
            <BrandMark size="md" className="group-hover:scale-[1.04]" />
            <div className="flex flex-col justify-center">
              <span className="font-display font-extrabold text-base text-white tracking-tight group-hover:text-[#D4AF37] transition-colors leading-tight">
                MK Digitalverse
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono font-bold text-[#D4AF37] uppercase tracking-wider block leading-tight mt-0.5">
                HEALTHCARE DIGITAL GROWTH & TECHNOLOGY PARTNER
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 font-display text-sm font-semibold text-slate-200">
            
            {/* Services Dropdown */}
            <div 
              className="relative py-2"
              onMouseEnter={() => setActiveDropdown(true)}
              onMouseLeave={() => setActiveDropdown(false)}
            >
              <a
                href={getRouteHref('services')}
                onClick={(e) => handleRouteClick(e, 'services')}
                className="mk-nav-link hover:text-[#D4AF37] transition-colors min-h-[44px] flex items-center gap-1.5 cursor-pointer"
                aria-expanded={activeDropdown}
                aria-haspopup="true"
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown ? 'rotate-180 text-[#D4AF37]' : ''}`} />
              </a>

              {activeDropdown && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[380px] pt-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="bg-[#0A192F] border border-[#C5A059]/30 rounded-2xl shadow-2xl p-3 space-y-1 backdrop-blur-2xl">
                    <div className="px-3 py-2 border-b border-white/10 flex items-center justify-between mb-1">
                      <span className="text-xs font-mono font-bold text-[#D4AF37] uppercase tracking-wider">
                        Core Capabilities (7)
                      </span>
                      <a
                        href={getRouteHref('services')}
                        onClick={(e) => handleRouteClick(e, 'services')}
                        className="text-[11px] text-[#C5A059] hover:underline flex items-center gap-1 font-sans"
                      >
                        <span>View Overview</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>

                    <div className="space-y-0.5 max-h-[360px] overflow-y-auto pr-1">
                      {SERVICES_REGISTRY.map((service, index) => {
                        const targetRoute: AppRoute = service.published ? 'service-web-design' : 'services';
                        const href = service.published ? service.routePath : SERVICES_ROUTE_PATH;
                        const IconComponent = service.icon;

                        return (
                          <a
                            key={service.id}
                            href={href}
                            onClick={(e) => handleRouteClick(e, targetRoute, service.published ? undefined : service.id)}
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

            <a 
              href={getRouteHref('about')}
              onClick={(e) => handleRouteClick(e, 'about')}
              className="mk-nav-link hover:text-[#D4AF37] transition-colors py-2 min-h-[44px] flex items-center cursor-pointer"
            >
              About
            </a>

            <a 
              href={getRouteHref('contact')}
              onClick={(e) => handleRouteClick(e, 'contact')}
              className="mk-nav-link hover:text-[#D4AF37] transition-colors py-2 min-h-[44px] flex items-center cursor-pointer"
            >
              Contact
            </a>

          </nav>

          {/* Right Desktop Call-to-Action */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={onOpenAuditModal}
              className="btn-gold-primary px-5 py-2.5 rounded-xl text-[#050B18] font-display font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer group min-h-[44px]"
            >
              <span>Book Discovery Call</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Mobile Navigation Controls */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={onOpenAuditModal}
              className="px-3.5 py-2 rounded-xl bg-[#D4AF37] text-[#050B18] font-bold text-xs uppercase tracking-wider min-h-[44px] flex items-center justify-center cursor-pointer shadow-md"
            >
              Book Call
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-[#0B1730] border border-white/15 text-white hover:bg-[#102240] min-h-[44px] min-w-[44px] flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Full-Screen Mobile Drawer */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop overlay */}
          <div 
            className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="lg:hidden fixed inset-x-0 top-[65px] bottom-0 bg-[#050B18]/98 backdrop-blur-2xl z-50 border-t border-[#C5A059]/20 px-6 py-8 overflow-y-auto flex flex-col justify-between animate-in fade-in slide-in-from-top-4 duration-200 text-white">
            
            <div className="space-y-6">
              <nav className="flex flex-col gap-2 font-display text-base font-bold text-slate-100">
                
                {/* Mobile Services Accordion */}
                <div className="border border-white/10 rounded-2xl bg-[#0B1730] overflow-hidden">
                  <button
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className="w-full p-4 flex items-center justify-between text-left text-white min-h-[48px] cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <span>Services</span>
                      <span className="text-[10px] font-mono text-[#D4AF37] px-2 py-0.5 rounded-full bg-[#C5A059]/20">7 Core</span>
                    </span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180 text-[#D4AF37]' : ''}`} />
                  </button>

                  {mobileServicesOpen && (
                    <div className="px-3 pb-3 space-y-1.5 border-t border-white/10 pt-2">
                      <a
                        href={getRouteHref('services')}
                        onClick={(e) => handleRouteClick(e, 'services')}
                        className="p-2.5 rounded-xl bg-[#050B18] text-[#D4AF37] text-xs font-bold flex items-center justify-between"
                      >
                        <span>Services Overview Page</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>

                      {SERVICES_REGISTRY.map((service) => {
                        const targetRoute: AppRoute = service.published ? 'service-web-design' : 'services';
                        const href = service.published ? service.routePath : SERVICES_ROUTE_PATH;
                        const IconComponent = service.icon;

                        return (
                          <a
                            key={service.id}
                            href={href}
                            onClick={(e) => handleRouteClick(e, targetRoute)}
                            className="p-2.5 rounded-xl hover:bg-[#0A192F] text-xs font-semibold text-slate-200 flex items-center gap-2.5"
                          >
                            <IconComponent className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                            <span className="truncate flex-1">{service.title}</span>
                            {service.published && (
                              <span className="text-[8px] font-mono uppercase bg-[#C5A059]/20 text-[#D4AF37] px-1.5 py-0.5 rounded">Live</span>
                            )}
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>

                <a 
                  href={getRouteHref('about')}
                  onClick={(e) => handleRouteClick(e, 'about')}
                  className="p-4 rounded-2xl bg-[#0B1730] border border-white/10 flex items-center justify-between min-h-[48px]"
                >
                  <span>About</span>
                  <span className="text-xs text-[#D4AF37] font-mono">02</span>
                </a>

                <a 
                  href={getRouteHref('contact')}
                  onClick={(e) => handleRouteClick(e, 'contact')}
                  className="p-4 rounded-2xl bg-[#0B1730] border border-white/10 flex items-center justify-between min-h-[48px]"
                >
                  <span>Contact</span>
                  <span className="text-xs text-[#D4AF37] font-mono">03</span>
                </a>
              </nav>
            </div>

            {/* Mobile Drawer CTA & Social Channels */}
            <div className="pt-6 border-t border-[#C5A059]/20 space-y-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuditModal();
                }}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#050B18] font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl min-h-[48px] cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#050B18]" />
                <span>Book Discovery Call</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Social Media Links */}
              <div className="flex items-center justify-center gap-3 pt-2">
                <a
                  href={SITE_CONFIG.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#C5A059] hover:bg-[#C5A059]/20 transition-all"
                  title="Follow MK Digitalverse on Facebook"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={SITE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#C5A059] hover:bg-[#C5A059]/20 transition-all"
                  title="Follow MK Digitalverse on Instagram"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#C5A059] hover:bg-[#C5A059]/20 transition-all"
                  title="Follow MK Digitalverse on LinkedIn"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={SITE_CONFIG.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#C5A059] hover:bg-[#C5A059]/20 transition-all"
                  title="Subscribe to MK Digitalverse on YouTube"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href={SITE_CONFIG.contact.healthcareWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 hover:text-white hover:border-emerald-400 hover:bg-emerald-600 transition-all"
                  title="Chat with MK Digitalverse on WhatsApp"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>

              <p className="text-[10px] text-[#D4AF37] text-center font-mono font-bold uppercase tracking-wider">
                HEALTHCARE DIGITAL GROWTH & TECHNOLOGY PARTNER
              </p>
            </div>

          </div>
        </>
      )}
    </header>
  );
};
