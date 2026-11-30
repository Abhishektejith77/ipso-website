import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  TrendingUp, 
  GraduationCap, 
  Network, 
  Globe, 
  ArrowRight, 
  CheckCircle2, 
  ExternalLink,
  FileText
} from 'lucide-react';
import { FOCUS_AREAS, POLICY_REPRESENTATIONS } from '../data/content';

export const FocusAreas: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    "policy-advocacy": <ShieldCheck className="w-6 h-6 text-[#1E5F2F]" />,
    "sector-competitiveness": <TrendingUp className="w-6 h-6 text-[#1E5F2F]" />,
    "talent-capability": <GraduationCap className="w-6 h-6 text-[#1E5F2F]" />,
    "ecosystem-collaboration": <Network className="w-6 h-6 text-[#1E5F2F]" />,
    "global-engagement": <Globe className="w-6 h-6 text-[#1E5F2F]" />
  };

  return (
    <div className="pt-24 sm:pt-28 md:pt-36 pb-20">
      
      {/* 1. HERO / INTRODUCTION */}
      <section className="px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-16 md:pb-24 border-b border-neutral-200/80">
        <div className="max-w-4xl space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 leading-[1.1] font-sans"
          >
            Focus Areas
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg sm:text-2xl text-neutral-700 leading-relaxed font-light"
          >
            IPSO’s five strategic pillars define our agenda for India’s CRDMO sector. Each focus area reflects a concrete challenge where collective industry action transforms operating conditions.
          </motion.p>
        </div>
      </section>

      {/* 2. THE FIVE PILLARS DEEP DIVE */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
        {FOCUS_AREAS.map((area, idx) => (
          <div 
            key={area.id}
            id={area.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-8 sm:p-12 rounded-3xl bg-[#FBFBFB] border border-neutral-200/90 shadow-2xs items-start"
          >
            {/* Left summary column */}
            <div className="lg:col-span-5 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white border border-neutral-200/90 flex items-center justify-center shadow-2xs">
                {iconMap[area.id] || <ShieldCheck className="w-6 h-6 text-[#1E5F2F]" />}
              </div>

              <div className="space-y-1">
                <span className="text-xs font-bold text-[#1E5F2F] font-technical tracking-wider">
                  PILLAR 0{idx + 1}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 font-sans">
                  {area.title}
                </h2>
              </div>

              <p className="text-base text-neutral-800 font-medium leading-relaxed font-sans">
                {area.summary}
              </p>

              <p className="text-sm text-neutral-600 leading-relaxed font-technical">
                {area.detail}
              </p>
            </div>

            {/* Right details & key initiatives column */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-neutral-200/80 shadow-2xs space-y-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-900 font-sans">
                Key Initiatives & Working Agenda
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {area.keyInitiatives.map((init, iIdx) => (
                  <div 
                    key={iIdx}
                    className="p-4 rounded-xl bg-[#FAFAFA] border border-neutral-200/70 text-xs sm:text-sm text-neutral-700 font-technical space-y-2"
                  >
                    <div className="w-2 h-2 rounded-full bg-[#1E5F2F]" />
                    <p className="leading-relaxed">{init}</p>
                  </div>
                ))}
              </div>

              {/* Related policy representation callouts */}
              {area.id === 'policy-advocacy' && (
                <div className="pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3 text-xs font-technical">
                  <span className="text-neutral-500">Related Representations: Precious metals CTH 2843, Mass-balance consents</span>
                  <Link 
                    to="/insights"
                    className="inline-flex items-center gap-1.5 font-bold text-[#1E5F2F] hover:underline"
                  >
                    <span>View in Policy Radar</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}

              {area.id === 'ecosystem-collaboration' && (
                <div className="pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3 text-xs font-technical">
                  <span className="text-neutral-500">Related Representations: Animal Husbandry sanitary import licensing</span>
                  <Link 
                    to="/insights"
                    className="inline-flex items-center gap-1.5 font-bold text-[#1E5F2F] hover:underline"
                  >
                    <span>View in Policy Radar</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        ))}
      </section>

      {/* 3. CTA TO MEMBERSHIP & POLICY INPUT */}
      <section className="py-16 bg-[#FAFAFA] border-t border-neutral-200/80">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
            Contribute to Sector Working Groups
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 max-w-2xl mx-auto font-technical leading-relaxed">
            IPSO members take active seats across our working committees to draft consensus submissions, benchmark operational best practices, and represent Indian science globally.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link 
              to="/membership"
              className="py-3 px-6 rounded-xl bg-[#1E5F2F] hover:bg-[#164421] text-white text-sm font-semibold transition-colors"
            >
              Explore Membership
            </Link>
            <Link 
              to="/contact"
              className="py-3 px-6 rounded-xl bg-white border border-neutral-300 text-neutral-800 text-sm font-semibold hover:border-neutral-400 transition-colors"
            >
              Contact Secretariat
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
