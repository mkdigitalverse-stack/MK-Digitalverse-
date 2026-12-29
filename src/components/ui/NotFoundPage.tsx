import React from 'react';
import { ArrowLeft, Search, Calendar } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface NotFoundPageProps {
  onReturnHome: () => void;
  onOpenAuditModal: () => void;
}

export function NotFoundPage({ onReturnHome, onOpenAuditModal }: NotFoundPageProps) {
  return (
    <div className="min-h-screen bg-[#050B18] text-white flex items-center justify-center p-6 relative overflow-hidden">
      {/* Subtle Grid & Ambient Glow */}
      <div className="absolute inset-0 bg-navy-grid pointer-events-none opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-[#1877F2]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-[#C5A059]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-2xl w-full bg-[#0B172A]/90 border border-[#C5A059]/35 rounded-3xl p-8 md:p-12 backdrop-blur-xl shadow-2xl relative z-10 text-center">
        <div className="flex justify-center mb-6">
          <BrandMark size="lg" />
        </div>

        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#050B18] border border-[#C5A059]/35 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-6">
          <Search className="w-3.5 h-3.5" />
          <span>Page Not Found (404)</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
          Destination Unmapped
        </h1>

        <p className="text-slate-300 text-base sm:text-lg mb-8 max-w-lg mx-auto leading-relaxed">
          The healthcare growth resources or page you are searching for has moved or does not exist. Explore our core strategic growth solutions or return to the main platform.
        </p>

        {/* Quick Links / Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onReturnHome}
            className="btn-gold-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-xs uppercase tracking-wider cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Return to Homepage</span>
          </button>

          <button
            onClick={onOpenAuditModal}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#050B18] hover:bg-[#102240] border border-[#C5A059]/35 hover:border-[#D4AF37] font-semibold text-[#D4AF37] transition-all text-xs uppercase tracking-wider cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Discovery Call</span>
          </button>
        </div>

        {/* Quick Navigation Footer */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap justify-center gap-6 text-xs text-slate-400">
          <button onClick={onReturnHome} className="hover:text-[#D4AF37] transition-colors cursor-pointer">Growth System</button>
          <span className="text-slate-600">•</span>
          <button onClick={onReturnHome} className="hover:text-[#D4AF37] transition-colors cursor-pointer">Healthcare Segments</button>
          <span className="text-slate-600">•</span>
          <button onClick={onReturnHome} className="hover:text-[#D4AF37] transition-colors cursor-pointer">Case Studies</button>
          <span className="text-slate-600">•</span>
          <button onClick={onReturnHome} className="hover:text-[#D4AF37] transition-colors cursor-pointer">Capabilities</button>
        </div>
      </div>
    </div>
  );
}

