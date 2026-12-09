import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { 
  ShieldCheck, 
  TrendingUp, 
  GraduationCap, 
  Network, 
  Globe, 
  ArrowRight
} from 'lucide-react';
import { FOCUS_AREAS, POLICY_REPRESENTATIONS } from '../data/content';

export const FocusAreas: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const iconMap: Record<string, React.ReactNode> = {
    "policy-advocacy": <ShieldCheck className="w-5 h-5 text-[#1E5F2F]" strokeWidth={1.5} aria-hidden="true" />,
    "sector-competitiveness": <TrendingUp className="w-5 h-5 text-[#1E5F2F]" strokeWidth={1.5} aria-hidden="true" />,
    "talent-capability": <GraduationCap className="w-5 h-5 text-[#C94A0F]" strokeWidth={1.5} aria-hidden="true" />,
    "ecosystem-collaboration": <Network className="w-5 h-5 text-[#C94A0F]" strokeWidth={1.5} aria-hidden="true" />,
    "global-engagement": <Globe className="w-5 h-5 text-[#1E5F2F]" strokeWidth={1.5} aria-hidden="true" />
  };

  const relatedRepresentationsMap: Record<string, typeof POLICY_REPRESENTATIONS> = {
    "policy-advocacy": POLICY_REPRESENTATIONS,
    "ecosystem-collaboration": POLICY_REPRESENTATIONS.filter(
      (rep) => rep.id === "rep-precious-metals" || rep.id === "rep-sanitary-materials"
    )
  };

  return (
    <div className="pt-20 sm:pt-24 md:pt-28 pb-20">
      
      {/* 1. FOCUS AREAS HEADER — Signature Grid */}
      <section className="pt-6 pb-16 md:pb-24 border-b border-black/[0.08] bg-grid-subtle">
        <div className="px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <motion.h1 
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-900 leading-[1.1] font-sans"
            >
              Focus Areas
            </motion.h1>
          </div>
        </div>
      </section>

      {/* 2. THE FIVE FOCUS AREAS — Soft Sage Brand Canvas */}
      <section className="py-16 md:py-24 bg-[#F4F8F5] border-b border-[#1E5F2F]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-6">
        {FOCUS_AREAS.map((area, idx) => {
          const relatedReps = relatedRepresentationsMap[area.id] || [];
          const isWarm = area.id === 'talent-capability' || area.id === 'ecosystem-collaboration';

          return (
            <div 
              key={area.id}
              id={area.id}
              className={`p-5 sm:p-8 rounded-2xl bg-white border border-black/[0.08] border-l-[3px] ${
                isWarm ? 'border-l-[#F26522]/55' : 'border-l-[#1E5F2F]/50'
              } space-y-5 sm:space-y-6 scroll-mt-24 sm:scroll-mt-28`}
            >
              <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
                <div className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 sm:mt-0.5 ${
                  isWarm ? 'bg-[#FFF8F5] border-[#FBC8B4]/60' : 'bg-[#FAFAFA] border-black/[0.06]'
                }`}>
                  {iconMap[area.id] || <ShieldCheck className="w-5 h-5 text-[#1E5F2F]" strokeWidth={1.5} aria-hidden="true" />}
                </div>
                <div className="space-y-2 max-w-3xl">
                  <div className="flex items-baseline gap-2.5">
                    <span className={`text-xs font-medium font-technical tabular-nums ${
                      isWarm ? 'text-[#C94A0F]' : 'text-[#1E5F2F]'
                    }`}>
                      0{idx + 1}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-medium text-neutral-900 font-sans">
                      {area.title}
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-technical">
                    {area.summary}
                  </p>
                </div>
              </div>

              {relatedReps.length > 0 && (
                <div className="pt-6 border-t border-black/[0.06] space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-medium text-neutral-900 font-sans">
                      Policy Representations
                    </h3>
                    <Link 
                      to="/insights"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E5F2F] hover:underline font-technical cursor-pointer"
                    >
                      <span>Insights & Media</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {relatedReps.map((rep) => (
                      <div 
                        key={rep.id}
                        className="p-4 rounded-xl bg-[#FAFAFA] border border-black/[0.06] space-y-1.5"
                      >
                        <h4 className="text-sm font-medium text-neutral-900 font-sans">
                          {rep.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-neutral-600 font-technical leading-relaxed">
                          {rep.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
        </div>
      </section>

    </div>
  );
};
