import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { 
  ArrowRight, 
  Target, 
  Compass, 
  Rocket, 
  Scale, 
  TrendingUp,
  User
} from 'lucide-react';
import { ABOUT_CONTENT, LEADERSHIP, SECRETARIAT } from '../data/content';

export const About: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="pt-20 sm:pt-24 md:pt-28 pb-20">
      
      {/* 1. WHO WE ARE — Signature Full-Bleed Grid Header */}
      <section className="pt-6 pb-16 md:pb-24 border-b border-black/[0.08] bg-grid-subtle">
        <div className="px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="max-w-4xl space-y-6">
            <motion.h1 
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-900 leading-[1.1] font-sans"
            >
              Who we are
            </motion.h1>

            <motion.div 
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4 text-lg sm:text-xl text-neutral-700 leading-relaxed font-normal"
            >
              {ABOUT_CONTENT.opening.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </motion.div>

            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-technical">
              {ABOUT_CONTENT.registrationDetail}
            </p>
          </div>
        </div>
      </section>

      {/* 2. OBJECTIVES */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 border-b border-black/[0.08]">
        <div className="max-w-3xl mb-12">
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-900 font-sans">
            Our objectives
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ABOUT_CONTENT.objectives.map((text, idx) => (
            <div 
              key={idx}
              className="p-6 sm:p-7 rounded-xl bg-white border border-black/[0.08] border-l-2 border-l-[#1E5F2F]/40 space-y-3"
            >
              <div className="text-xs font-medium text-[#1E5F2F] font-technical tabular-nums">
                0{idx + 1}
              </div>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. OUR STORY — Deep IPSO Green Brand Narrative Band */}
      <section className="py-16 md:py-24 bg-[#164422] text-white border-y border-[#1E5F2F]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white font-sans">
              Our story
            </h2>
            <div className="border-l-2 border-[#F58357] pl-4 sm:pl-8 space-y-5 text-base sm:text-lg text-[#D4E8D9] leading-relaxed font-normal max-w-[68ch]">
              {ABOUT_CONTENT.story.map((paragraph, index) => (
                <p key={index}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PURPOSE, VISION & MISSION — Soft Sage Paper Band */}
      <section className="py-16 md:py-24 bg-[#F4F8F5] border-b border-[#1E5F2F]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-900 font-sans">
              Purpose, Vision & Mission
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 sm:p-7 rounded-xl bg-white border border-black/[0.08] border-t-2 border-t-[#F26522]/65 space-y-4">
              <Target className="w-5 h-5 text-[#C94A0F]" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-lg font-medium text-neutral-900 font-sans">
                Purpose
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed font-technical">
                {ABOUT_CONTENT.purpose}
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-xl bg-white border border-black/[0.08] border-t-2 border-t-[#72B164] space-y-4">
              <Compass className="w-5 h-5 text-[#1E5F2F]" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-lg font-medium text-neutral-900 font-sans">
                Vision
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed font-technical">
                {ABOUT_CONTENT.vision}
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-xl bg-white border border-black/[0.08] border-t-2 border-t-[#1E5F2F]/65 space-y-4">
              <Rocket className="w-5 h-5 text-[#1E5F2F]" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-lg font-medium text-neutral-900 font-sans">
                Mission
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed font-technical">
                {ABOUT_CONTENT.mission}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LEADERSHIP */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 border-b border-black/[0.08]">
        <div className="max-w-3xl mb-12">
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-900 font-sans">
            Leadership
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {LEADERSHIP.map((leader, idx) => (
            <div 
              key={idx}
              className="p-4 sm:p-5 rounded-xl bg-white border border-black/[0.08] flex flex-row sm:flex-col items-center sm:items-stretch gap-4 sm:gap-0"
            >
              <div className="w-20 h-24 sm:w-full sm:h-auto sm:aspect-[4/5] shrink-0 rounded-lg bg-[#F5F5F4] border border-black/[0.05] overflow-hidden flex items-center justify-center sm:mb-4">
                {leader.image ? (
                  <img 
                    src={leader.image} 
                    alt={leader.name} 
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-8 h-8 sm:w-10 sm:h-10 text-neutral-300" strokeWidth={1.5} aria-hidden="true" />
                )}
              </div>
              <div className="sm:pt-2 sm:border-t sm:border-black/[0.05] min-w-0">
                <h3 className="text-base font-medium text-neutral-900 font-sans">
                  {leader.name}
                </h3>
                <p className="text-sm font-medium text-[#1E5F2F] font-technical mt-0.5">
                  {leader.role}
                </p>
                <p className="text-xs text-neutral-500 font-technical mt-0.5">
                  {leader.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. SECRETARIAT — Warm Peach Outreach Band */}
      <section className="py-16 md:py-24 bg-[#FDF5F0] border-b border-[#FBC8B4]/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-900 font-sans">
              Secretariat
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {SECRETARIAT.map((member, idx) => (
              <div 
                key={idx}
                className="p-4 sm:p-5 rounded-xl bg-white border border-[#FBC8B4]/70 border-l-2 sm:border-l border-l-[#F26522]/60 sm:border-t-2 sm:border-t-[#F26522]/60 flex flex-row sm:flex-col items-center sm:items-stretch gap-4 sm:gap-0"
              >
                <div className="w-20 h-24 sm:w-full sm:h-auto sm:aspect-[4/5] shrink-0 rounded-lg bg-[#FFF8F5] border border-[#FBC8B4]/50 overflow-hidden flex items-center justify-center sm:mb-4">
                  {member.image ? (
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-8 h-8 sm:w-10 sm:h-10 text-[#C94A0F]/40" strokeWidth={1.5} aria-hidden="true" />
                  )}
                </div>
                <div className="sm:pt-2 sm:border-t sm:border-black/[0.05] min-w-0">
                  <h3 className="text-base font-medium text-neutral-900 font-sans">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-[#C94A0F] font-technical mt-0.5">
                    {member.role}
                  </p>
                  <p className="text-xs text-neutral-500 font-technical mt-0.5">
                    {member.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. GOVERNANCE & THE CRDMO ECOSYSTEM */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          
          <div className="space-y-4 p-6 sm:p-8 rounded-2xl bg-[#FAFAFA] border border-black/[0.08] border-t-2 border-t-[#1E5F2F]/50">
            <Scale className="w-5 h-5 text-[#1E5F2F]" strokeWidth={1.5} aria-hidden="true" />
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 font-sans">
              Governance
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
              {ABOUT_CONTENT.governance}
            </p>
          </div>

          <div className="space-y-4 p-6 sm:p-8 rounded-2xl bg-white border border-black/[0.08] border-t-2 border-t-[#F26522]/60 flex flex-col justify-between">
            <div className="space-y-4">
              <TrendingUp className="w-5 h-5 text-[#C94A0F]" strokeWidth={1.5} aria-hidden="true" />
              <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 font-sans">
                The CRDMO Ecosystem
              </h2>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
                {ABOUT_CONTENT.ecosystem}
              </p>
            </div>
            <div className="pt-4 mt-4 flex items-center justify-end border-t border-black/[0.06]">
              <Link 
                to="/insights"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C94A0F] hover:text-[#1E5F2F] hover:underline font-technical cursor-pointer"
              >
                <span>Insights & Media</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
