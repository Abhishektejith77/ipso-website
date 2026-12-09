import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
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

          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-technical">
            {ABOUT_CONTENT.registrationDetail}
          </p>
        </div>
      </section>

      {/* 2. OBJECTIVES */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 border-b border-neutral-200/80">
        <div className="max-w-3xl mb-12 space-y-3">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
            Our objectives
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
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Purpose */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs">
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
          </div>

          {/* Vision */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs">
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
          </div>

          {/* Mission */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs">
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
          </div>
        </div>
      </section>

      {/* 5. LEADERSHIP */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 border-b border-neutral-200/80">
        <div className="max-w-3xl mb-12 space-y-3">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
            Leadership
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {LEADERSHIP.map((leader, idx) => (
            <div 
              key={idx}
              className="p-5 sm:p-6 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs hover:shadow-sm transition-all flex flex-col"
            >
              <div className="w-full aspect-square rounded-xl bg-[#F5F5F5] border border-neutral-200/80 overflow-hidden flex items-center justify-center mb-5">
                {leader.image ? (
                  <img 
                    src={leader.image} 
                    alt={leader.name} 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-12 h-12 text-neutral-300" />
                )}
              </div>
              <div>
                <h3 className="text-lg font-bold text-neutral-900 font-sans">
                  {leader.name}
                </h3>
                <p className="text-sm font-semibold text-[#1E5F2F] font-technical mt-0.5">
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

      {/* 6. SECRETARIAT */}
      <section className="py-16 md:py-24 bg-[#FBFBFB] border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
              Secretariat
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {SECRETARIAT.map((member, idx) => (
              <div 
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs hover:shadow-sm transition-all flex flex-col"
              >
                <div className="w-full aspect-square rounded-xl bg-[#F5F5F5] border border-neutral-200/80 overflow-hidden flex items-center justify-center mb-5">
                  {member.image ? (
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-12 h-12 text-neutral-300" />
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-neutral-900 font-sans">
                    {member.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#1E5F2F] font-technical mt-0.5">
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
            <div className="pt-4 flex items-center justify-end border-t border-neutral-100">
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
