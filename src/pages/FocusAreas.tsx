import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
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
  const iconMap: Record<string, React.ReactNode> = {
    "policy-advocacy": <ShieldCheck className="w-6 h-6 text-[#1E5F2F]" />,
    "sector-competitiveness": <TrendingUp className="w-6 h-6 text-[#1E5F2F]" />,
    "talent-capability": <GraduationCap className="w-6 h-6 text-[#1E5F2F]" />,
    "ecosystem-collaboration": <Network className="w-6 h-6 text-[#1E5F2F]" />,
    "global-engagement": <Globe className="w-6 h-6 text-[#1E5F2F]" />
  };

  const relatedRepresentationsMap: Record<string, typeof POLICY_REPRESENTATIONS> = {
    "policy-advocacy": POLICY_REPRESENTATIONS,
    "ecosystem-collaboration": POLICY_REPRESENTATIONS.filter(
      (rep) => rep.id === "rep-precious-metals" || rep.id === "rep-sanitary-materials"
    )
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
        </div>
      </section>

      {/* 2. THE FIVE FOCUS AREAS */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        {FOCUS_AREAS.map((area) => {
          const relatedReps = relatedRepresentationsMap[area.id] || [];

          return (
            <div 
              key={area.id}
              id={area.id}
              className="p-8 sm:p-10 rounded-3xl bg-[#FBFBFB] border border-neutral-200/90 shadow-2xs space-y-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white border border-neutral-200/90 flex items-center justify-center shadow-2xs shrink-0">
                  {iconMap[area.id] || <ShieldCheck className="w-6 h-6 text-[#1E5F2F]" />}
                </div>
                <div className="space-y-2 max-w-3xl">
                  <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 font-sans">
                    {area.title}
                  </h2>
                  <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-light">
                    {area.summary}
                  </p>
                </div>
              </div>

              {relatedReps.length > 0 && (
                <div className="pt-6 border-t border-neutral-200/70 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-800 font-sans">
                      Policy Representations
                    </h3>
                    <Link 
                      to="/insights"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E5F2F] hover:underline font-technical"
                    >
                      <span>Insights & Media</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {relatedReps.map((rep) => (
                      <div 
                        key={rep.id}
                        className="p-4 rounded-xl bg-white border border-neutral-200/80 space-y-1.5"
                      >
                        <h4 className="text-sm font-bold text-neutral-900 font-sans">
                          {rep.title}
                        </h4>
                        <p className="text-xs text-neutral-600 font-technical leading-relaxed">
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
      </section>

    </div>
  );
};
