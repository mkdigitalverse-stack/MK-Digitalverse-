import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { AppRoute } from '../../routes/router';
import { HEALTHCARE_ROUTE_PATH } from '../../routes/router';
import type { FullIndustryDetail } from './industriesData';

interface IndustryCardProps {
  industry: FullIndustryDetail;
  onNavigate: (route: AppRoute, anchor?: string) => void;
  onDiscuss: (industryId: string) => void;
}

export const IndustryCard: React.FC<IndustryCardProps> = ({
  industry,
  onNavigate,
  onDiscuss
}) => {
  const [imageFailed, setImageFailed] = useState(false);
  const Icon = industry.icon;
  const isHealthcare = industry.route === 'healthcare';

  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    anchor?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(route, anchor);
  };

  return (
    <article
      id={`industry-${industry.id}`}
      className={`rounded-2xl overflow-hidden bg-white border flex flex-col h-full mk-card-light scroll-mt-28 ${
        isHealthcare ? 'border-[#C5A059]/65 shadow-sm' : 'border-[#0A192F]/10'
      }`}
    >
      {/* 4:3 Sector Image */}
      <div className="relative aspect-[4/3] bg-[#F5F2EB] overflow-hidden border-b border-[#0A192F]/8">
        {!imageFailed ? (
          <img
            src={industry.detail.image}
            alt={industry.detail.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F5F2EB]">
            <Icon className="w-8 h-8 text-[#C5A059] mb-2" />
            <span className="font-display font-bold text-sm text-[#0A192F]">
              {industry.name}
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1 gap-5">
        {/* Title Row */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#FDFBF7] border border-[#C5A059]/35 flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4 text-[#8B6B23]" />
            </div>
            <span className="text-xs font-mono font-semibold text-slate-400 tabular-nums">
              {industry.number}
            </span>
          </div>

          <div>
            <h3 className="font-display font-bold text-xl text-[#0A192F] leading-snug">
              {industry.name}
            </h3>
            {isHealthcare && (
              <p className="text-xs font-semibold text-[#8B6B23] mt-1">
                Dedicated Healthcare Page Available
              </p>
            )}
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            {industry.summary}
          </p>
        </div>

        {/* Businesses Supported */}
        <div className="space-y-2 pt-4 border-t border-[#0A192F]/8">
          <h4 className="text-xs font-semibold text-[#0A192F] uppercase tracking-wider">
            Businesses We Can Support
          </h4>
          <ul className="space-y-1.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
            {industry.detail.businessTypes.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8B6B23] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Challenges & Opportunities */}
        <div className="grid grid-cols-1 gap-4 pt-4 border-t border-[#0A192F]/8 text-xs sm:text-[13px] leading-relaxed">
          <div className="space-y-1.5">
            <h4 className="text-xs font-semibold text-[#0A192F] uppercase tracking-wider">
              Common Digital Challenges
            </h4>
            <ul className="space-y-1 text-slate-600 list-disc pl-4 marker:text-[#C5A059]">
              {industry.detail.challenges.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-1.5">
            <h4 className="text-xs font-semibold text-[#0A192F] uppercase tracking-wider">
              Growth Opportunities
            </h4>
            <ul className="space-y-1 text-slate-600 list-disc pl-4 marker:text-[#0A192F]/45">
              {industry.detail.opportunities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Relevant Services (reusing MULTI_SERVICES links) */}
        <div className="space-y-2 pt-4 border-t border-[#0A192F]/8">
          <h4 className="text-xs font-semibold text-[#0A192F] uppercase tracking-wider">
            Relevant Capabilities
          </h4>
          <div className="flex flex-wrap gap-x-3 gap-y-1.5">
            {industry.relevantServices.map((service) => (
              <a
                key={service.id}
                href={`/services#${service.id}`}
                onClick={(e) => handleLink(e, 'services', service.id)}
                className="text-xs font-medium text-[#8B6B23] hover:text-[#0A192F] underline decoration-[#C5A059]/45 underline-offset-2 transition-colors"
              >
                {service.title}
              </a>
            ))}
          </div>
        </div>

        {/* Growth Support Note */}
        <div className="pt-4 border-t border-[#0A192F]/8">
          <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
            <span className="font-semibold text-[#0A192F]">How we support growth: </span>
            {industry.detail.growthSupport}
          </p>
        </div>

        {/* Card Action */}
        <div className="mt-auto pt-4 border-t border-[#0A192F]/8">
          {isHealthcare ? (
            <a
              href={HEALTHCARE_ROUTE_PATH}
              onClick={(e) => handleLink(e, 'healthcare')}
              className="btn-gold-primary w-full py-3 px-5 rounded-xl text-sm inline-flex items-center justify-center gap-2 min-h-[44px]"
            >
              <span>Open Healthcare Page</span>
              <ArrowRight className="w-4 h-4 text-[#0A192F]" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onDiscuss(industry.id)}
              className="w-full py-3 px-5 rounded-xl bg-[#FDFBF7] border border-[#0A192F]/15 text-[#0A192F] text-sm font-semibold hover:border-[#C5A059] hover:bg-[#F5F2EB] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
            >
              <span>Discuss {industry.name}</span>
              <ArrowRight className="w-4 h-4 text-[#8B6B23]" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
