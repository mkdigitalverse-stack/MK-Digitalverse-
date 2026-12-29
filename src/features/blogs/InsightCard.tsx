import React, { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import type { AppRoute } from '../../routes/router';
import { getRouteHref } from '../../routes/router';
import type { InsightEntry } from './blogsData';

interface InsightCardProps {
  entry: InsightEntry;
  onNavigate: (route: AppRoute, anchor?: string) => void;
  onNotifyClick: () => void;
}

export const InsightCard: React.FC<InsightCardProps> = ({
  entry,
  onNavigate,
  onNotifyClick
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const isLive = entry.status === 'live_resource';

  const handleNav = (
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
      className={`rounded-2xl overflow-hidden bg-white border flex flex-col h-full mk-card-light ${
        isLive ? 'border-[#C5A059]/65' : 'border-[#0A192F]/10'
      }`}
    >
      {/* 4:3 Editorial Photograph */}
      <div className="relative aspect-[4/3] bg-[#F5F2EB] overflow-hidden border-b border-[#0A192F]/8">
        {!imgFailed ? (
          <img
            src={entry.image}
            alt={entry.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F5F2EB]">
            <BookOpen className="w-8 h-8 text-[#C5A059] mb-2" />
            <span className="font-display font-bold text-sm text-[#0A192F]">
              {entry.category}
            </span>
          </div>
        )}
      </div>

      {/* Editorial Body */}
      <div className="p-6 flex flex-col flex-1 gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[#8B6B23] tracking-wide">
            {entry.category}
          </p>
          <p
            className={`text-[11px] font-medium ${
              isLive ? 'text-[#0A192F]' : 'text-slate-500'
            }`}
          >
            {entry.statusLabel}
          </p>
        </div>

        <h3 className="font-display font-bold text-lg text-[#0A192F] leading-snug">
          {entry.title}
        </h3>

        <p className="text-sm text-slate-600 leading-relaxed">
          {entry.summary}
        </p>

        <ul className="space-y-1.5 pt-2 text-xs text-slate-600">
          {entry.keyTopics.map((topic) => (
            <li key={topic} className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#8B6B23] shrink-0 mt-0.5" />
              <span>{topic}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-4 border-t border-[#0A192F]/8 space-y-3">
          <p className="text-[11px] text-slate-500">{entry.editorialDesk}</p>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <a
              href={getRouteHref(entry.relatedRoute, entry.relatedAnchor)}
              onClick={(e) => handleNav(e, entry.relatedRoute, entry.relatedAnchor)}
              className="text-xs sm:text-sm font-semibold text-[#0A192F] hover:text-[#8B6B23] inline-flex items-center gap-1.5 transition-colors"
            >
              <span>{entry.relatedLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
            </a>

            {!isLive && (
              <button
                type="button"
                onClick={onNotifyClick}
                className="text-xs font-medium text-slate-500 hover:text-[#8B6B23] underline decoration-slate-300 underline-offset-2 transition-colors cursor-pointer"
              >
                Get notified
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
