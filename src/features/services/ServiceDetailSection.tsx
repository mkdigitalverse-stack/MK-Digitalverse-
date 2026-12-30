import React from 'react';
import { ArrowRight, CheckCircle2, Info, Users, AlertCircle, Handshake } from 'lucide-react';
import type { AppRoute } from '../../routes/router';
import type { FullServiceDetail } from './servicesData';

interface ServiceDetailSectionProps {
  service: FullServiceDetail;
  isAlternate: boolean;
  onDiscuss: (serviceId: string) => void;
  dedicatedRoute?: AppRoute;
  dedicatedHref?: string;
  dedicatedLabel?: string;
  onNavigate?: (route: AppRoute, anchor?: string) => void;
}

export const ServiceDetailSection: React.FC<ServiceDetailSectionProps> = ({
  service,
  isAlternate,
  onDiscuss,
  dedicatedRoute,
  dedicatedHref,
  dedicatedLabel,
  onNavigate
}) => {
  const Icon = service.icon;
  const { detail } = service;

  return (
    <article
      id={service.id}
      className={`scroll-mt-28 py-16 sm:py-20 border-b border-[#0A192F]/10 ${
        isAlternate ? 'bg-[#F9F6F0]' : 'bg-[#FFFFFF]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Service Overview & Positioning */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white border border-[#C5A059]/40 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-[#8B6B23]" />
              </div>
              <span className="text-xs font-mono font-semibold text-[#8B6B23] tabular-nums">
                {service.number} · {service.shortTag}
              </span>
            </div>

            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0A192F] tracking-tight leading-tight">
              {service.title}
            </h3>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {detail.whatItIs}
            </p>

            <div className="p-5 rounded-2xl bg-[#FDFBF7] border border-[#0A192F]/10 space-y-2">
              <h4 className="text-xs font-semibold text-[#8B6B23] tracking-wide">
                How It Can Contribute to Growth
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                {detail.growthContribution}
              </p>
            </div>

            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <Info className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
              <span>
                <strong className="font-semibold text-[#0A192F]">When to pause or sequence first:</strong>{' '}
                {detail.whenToWait}
              </span>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onDiscuss(service.id)}
                className="btn-navy-secondary px-6 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer min-h-[44px]"
              >
                <span>Discuss {service.title}</span>
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
              </button>

              {dedicatedRoute && dedicatedHref && dedicatedLabel && onNavigate && (
                <a
                  href={dedicatedHref}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate(dedicatedRoute);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B6B23] hover:text-[#0A192F] underline decoration-[#C5A059]/45 underline-offset-4 transition-colors"
                >
                  <span>{dedicatedLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Structured Details */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Deliverables / What's Included */}
            <div className="sm:col-span-2 p-6 sm:p-7 rounded-2xl bg-white border border-[#0A192F]/10 space-y-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                <h4 className="font-display font-bold text-base text-[#0A192F]">
                  Activities &amp; Deliverables Included
                </h4>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-slate-600">
                {detail.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-[#C5A059] mt-0.5 shrink-0">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Who It Is Suitable For */}
            <div className="p-6 rounded-2xl bg-white border border-[#0A192F]/10 space-y-3">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#8B6B23] shrink-0" />
                <h4 className="font-display font-bold text-sm sm:text-base text-[#0A192F]">
                  Who It Is Suitable For
                </h4>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {detail.suitableFor.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Challenges Addressed */}
            <div className="p-6 rounded-2xl bg-white border border-[#0A192F]/10 space-y-3">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-[#8B6B23] shrink-0" />
                <h4 className="font-display font-bold text-sm sm:text-base text-[#0A192F]">
                  Challenges It Addresses
                </h4>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {detail.challengesAddressed.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#C5A059] mt-0.5 shrink-0">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Client Collaboration Needed */}
            <div className="sm:col-span-2 p-6 rounded-2xl bg-[#FDFBF7] border border-[#0A192F]/10 space-y-3">
              <div className="flex items-center gap-2">
                <Handshake className="w-4 h-4 text-[#8B6B23] shrink-0" />
                <h4 className="font-display font-bold text-sm sm:text-base text-[#0A192F]">
                  Information &amp; Collaboration Needed From You
                </h4>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {detail.clientCollaboration.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#C5A059] shrink-0 mt-0.5">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
