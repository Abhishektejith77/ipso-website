import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Building2, 
  ArrowRight, 
  FileCheck2, 
  Target, 
  Compass, 
  Rocket, 
  Scale, 
  Sparkles, 
  Users, 
  Leaf, 
  TrendingUp, 
  FileText,
  ShieldCheck,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { ABOUT_CONTENT, LEADERSHIP, BRAND_INFO } from '../data/content';

export const About: React.FC = () => {
  return (
    <div className="pt-24 sm:pt-28 md:pt-36 pb-20">
      
      {/* 1. HERO / WHO WE ARE */}
      <section className="px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-16 md:pb-24 border-b border-neutral-200/80">
        <div className="max-w-4xl space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 leading-[1.1] font-sans"
          >
            About IPSO
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg sm:text-2xl text-neutral-700 leading-relaxed font-light"
          >
            {ABOUT_CONTENT.opening}
          </motion.p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-neutral-600 font-technical">
            <span className="px-3.5 py-1.5 rounded-md bg-[#1E5F2F]/5 border border-[#1E5F2F]/20 text-[#1E5F2F] font-semibold">
              {BRAND_INFO.brandLine}
            </span>
            <span>{ABOUT_CONTENT.registrationDetail}</span>
          </div>
        </div>
      </section>

      {/* 2. OBJECTIVES (FROM THE BYE-LAWS) */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 border-b border-neutral-200/80">
        <div className="max-w-3xl mb-12 space-y-3">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
            Our objectives (from the Bye-Laws)
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
            These are IPSO’s objectives as set out in its Memorandum of Association — the authoritative statement of our mandate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {ABOUT_CONTENT.objectives.map((obj, idx) => (
            <div 
              key={idx}
              className="p-6 sm:p-8 rounded-2xl bg-[#FBFBFB] border border-neutral-200/90 shadow-2xs hover:border-neutral-300 transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-neutral-200/80 flex items-center justify-center text-sm font-bold text-[#1E5F2F] font-technical shadow-2xs">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-bold text-neutral-900 font-sans">
                  {obj.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed font-technical">
                  {obj.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. OUR STORY */}
      <section className="py-16 md:py-24 bg-[#FAFAFA] border-b border-neutral-200/80">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
              Our story
            </h2>
            <div className="space-y-5 text-base sm:text-lg md:text-xl text-neutral-700 leading-relaxed font-light">
              {ABOUT_CONTENT.story.map((paragraph, index) => (
                <p key={index}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PURPOSE, VISION & MISSION */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 border-b border-neutral-200/80">
        <div className="max-w-3xl mb-12 space-y-3">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
            Purpose, Vision & Mission
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
            Approved for public use by the Executive Committee to articulate our institutional commitment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Purpose */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#F26522]/10 text-[#F26522] flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 font-sans">
                Purpose
              </h3>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                {ABOUT_CONTENT.purpose}
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-neutral-100 text-xs font-technical text-neutral-400">
              Why IPSO exists
            </div>
          </div>

          {/* Vision */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#1E5F2F]/10 text-[#1E5F2F] flex items-center justify-center">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 font-sans">
                Vision
              </h3>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                {ABOUT_CONTENT.vision}
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-neutral-100 text-xs font-technical text-neutral-400">
              Where IPSO points
            </div>
          </div>

          {/* Mission */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-neutral-900 text-white flex items-center justify-center">
                <Rocket className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 font-sans">
                Mission
              </h3>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                {ABOUT_CONTENT.mission}
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-neutral-100 text-xs font-technical text-neutral-400">
              What IPSO does
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR VALUES */}
      <section className="py-16 md:py-24 bg-[#FBFBFB] border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
              Our values
            </h2>
            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
              Principles guiding how we evaluate policy, build consensus, and speak for the sector.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_CONTENT.values.map((val, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs space-y-3"
              >
                <div className="w-8 h-8 rounded-lg bg-neutral-100 flex items-center justify-center text-[#1E5F2F]">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-neutral-900 font-sans">
                  {val.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-technical">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LEADERSHIP */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 border-b border-neutral-200/80">
        <div className="max-w-3xl mb-12 space-y-3">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
            Leadership
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
            The Executive Committee and Secretariat leading IPSO’s strategy, policy representations, and national initiatives.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {LEADERSHIP.map((leader, idx) => (
            <div 
              key={idx}
              className="p-6 sm:p-7 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs hover:shadow-sm transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-700 font-bold text-lg font-sans">
                  {leader.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-neutral-900 font-sans">
                    {leader.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#1E5F2F] font-technical mt-0.5">
                    {leader.role}
                  </p>
                  <p className="text-xs text-neutral-500 font-technical">
                    {leader.company}
                  </p>
                </div>
                {leader.description && (
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-technical pt-2 border-t border-neutral-100">
                    {leader.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. GOVERNANCE & THE CRDMO ECOSYSTEM */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Governance */}
          <div className="space-y-4 p-8 rounded-3xl bg-[#FBFBFB] border border-neutral-200/90 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-neutral-900 text-white flex items-center justify-center">
              <Scale className="w-5 h-5" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 font-sans">
              Governance
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
              {ABOUT_CONTENT.governance}
            </p>
            <div className="pt-4 flex items-center gap-2 text-xs font-semibold text-[#1E5F2F] font-technical">
              <ShieldCheck className="w-4 h-4" />
              <span>Telangana Societies Registration Act, 2001 (Reg. No. 1138 of 2025)</span>
            </div>
          </div>

          {/* CRDMO Ecosystem */}
          <div className="space-y-4 p-8 rounded-3xl bg-white border border-neutral-200/90 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-[#1E5F2F] text-white flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 font-sans">
              The CRDMO Ecosystem
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
              {ABOUT_CONTENT.ecosystem}
            </p>
            <div className="pt-4 flex items-center justify-between border-t border-neutral-100">
              <span className="text-xs text-neutral-500 font-technical">
                Source: BCG × IPSO "Unleashing the Tiger" (2025)
              </span>
              <Link 
                to="/insights"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E5F2F] hover:underline font-technical"
              >
                <span>Read report</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
