import React, { useState } from 'react';
import { 
  Target, 
  TrendingUp, 
  Layout, 
  Bot, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  Layers,
  Workflow,
  Search,
  Users,
  ShieldCheck,
  Zap,
  BarChart3,
  Globe,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CapabilitiesProps {
  onOpenAuditModal: () => void;
}

export const CapabilitiesSuite: React.FC<CapabilitiesProps> = ({ onOpenAuditModal }) => {
  const [activeTab, setActiveTab] = useState<string>('digital-strategy');

  return (
    <section id="capabilities-suite" className="py-20 md:py-28 bg-[#FDFBF7] text-[#0A192F] relative border-b border-[#0A192F]/10 overflow-hidden">
      
      <div className="absolute inset-0 bg-cream-grid pointer-events-none opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F2EB] border border-[#C5A059]/40 text-[#8B6B23] text-xs font-bold uppercase tracking-widest shadow-xs">
            <Layers className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Core Digital Capabilities</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#0A192F] tracking-tight leading-[1.12]">
            Strategy + Technology + Execution.
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Essential capabilities designed to support healthcare organisations in building dependable, professional and efficient digital foundations.
          </p>
        </motion.div>

        {/* Capability Selection Navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-3 mb-12">
          {[
            { id: 'digital-strategy', num: '01', title: 'Digital Strategy', icon: Target },
            { id: 'web-development', num: '02', title: 'Website Design & Dev', icon: Layout },
            { id: 'platforms-saas', num: '03', title: 'Platforms & SaaS', icon: Globe },
            { id: 'ai-automation', num: '04', title: 'AI & Automation', icon: Bot },
            { id: 'marketing-strategy', num: '05', title: 'Digital Marketing Strategy', icon: Search },
            { id: 'performance-marketing', num: '06', title: 'Performance Marketing', icon: TrendingUp },
            { id: 'info-experiences', num: '07', title: 'Information Experiences', icon: Users },
            { id: 'platform-management', num: '08', title: 'Platform Management', icon: ShieldCheck }
          ].map((item) => {
            const isSelected = activeTab === item.id;
            const IconComponent = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`p-4 rounded-2xl text-left transition-all duration-200 border cursor-pointer space-y-2 ${
                  isSelected
                    ? 'bg-gradient-to-br from-[#16437E] via-[#123668] to-[#0A2246] text-white border-[#D4AF37] shadow-xl ring-1 ring-[#D4AF37]/35 z-10'
                    : 'bg-[#0B172A] text-slate-200 border-[#C5A059]/20 hover:border-[#C5A059]/60 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-mono font-bold uppercase ${isSelected ? 'text-[#D4AF37]' : 'text-slate-400'}`}>
                    Capability {item.num}
                  </span>
                  <IconComponent className={`w-4 h-4 ${isSelected ? 'text-[#D4AF37]' : 'text-[#C5A059]'}`} />
                </div>
                <h3 className="text-xs sm:text-sm font-extrabold leading-tight">
                  {item.title}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Active Capability Panel */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#0B172A] border border-[#C5A059]/40 shadow-2xl text-white space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#D4AF37]">
                Capability Details
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                {activeTab === 'digital-strategy' && 'Digital Strategy'}
                {activeTab === 'web-development' && 'Website Design and Development'}
                {activeTab === 'platforms-saas' && 'Digital Platforms and SaaS Products'}
                {activeTab === 'ai-automation' && 'AI and Automation'}
                {activeTab === 'marketing-strategy' && 'Digital Marketing Strategy'}
                {activeTab === 'performance-marketing' && 'Performance Marketing'}
                {activeTab === 'info-experiences' && 'Digital Information Experiences'}
                {activeTab === 'platform-management' && 'Ongoing Website and Platform Management'}
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeTab === 'digital-strategy' && "We align healthcare organisational goals, information requirements, target audiences and technology priorities into a structured digital roadmap."}
                {activeTab === 'web-development' && "Building responsive, accessible and professionally structured websites that communicate institutional information clearly and support patient understanding."}
                {activeTab === 'platforms-saas' && "Developing secure digital platforms, portals and SaaS business solutions tailored to institutional workflows and operational requirements."}
                {activeTab === 'ai-automation' && "Implementing responsible AI and automation systems to streamline administrative inquiries and information workflows with appropriate human oversight."}
                {activeTab === 'marketing-strategy' && "Structuring digital visibility plans around ethical communication, accurate audience reach and professional standards."}
                {activeTab === 'performance-marketing' && "Performance marketing where appropriate to the organisation and applicable professional requirements, developed with awareness of relevant healthcare professional requirements, supported by appropriate client review and approvals."}
                {activeTab === 'info-experiences' && "Designing intuitive information architecture and educational resource structures that make healthcare services and guidance easier to navigate."}
                {activeTab === 'platform-management' && "Ensuring digital platforms remain maintained, secure, updated and dependable as organisational needs evolve over time."}
              </p>

              <div className="pt-2">
                <span className="text-xs text-amber-300/90 italic block">
                  * Note: Not every capability is appropriate for every healthcare organisation. We recommend solutions based on actual requirements and regulatory boundaries.
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 rounded-2xl bg-[#050B18] border border-[#C5A059]/30 space-y-4">
              <h4 className="font-display font-bold text-white text-base">Responsible Delivery</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                All capabilities are delivered with rigorous respect for data privacy, professional accountability, appropriate approvals and regulatory awareness.
              </p>
              <button
                type="button"
                onClick={onOpenAuditModal}
                className="btn-gold-primary w-full py-3 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Discuss Your Digital Priorities</span>
                <ArrowRight className="w-4 h-4 text-[#0A192F]" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
