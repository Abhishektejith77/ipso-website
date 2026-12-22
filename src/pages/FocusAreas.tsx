import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FOCUS_AREAS } from '../data/content';

export const FocusAreas: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="pt-20 sm:pt-24 md:pt-28">
      {/* 1. FOCUS AREAS HEADER */}
      <section className="bg-grid-subtle pt-6 pb-12 md:pb-16 border-b border-black/[0.08]">
        <div className="px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="max-w-3xl space-y-4">
            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-900 leading-[1.1] font-sans"
            >
              Focus Areas
            </motion.h1>
            <p className="text-lg sm:text-xl text-neutral-700 leading-relaxed font-normal">
              IPSO’s five areas of work. For each: the issue, and what IPSO is doing about it.
            </p>
          </div>
        </div>
      </section>

      {/* 2. FIVE STRUCTURED 3-COLUMN ROWS */}
      <section className="py-12 md:py-16 bg-[#F4F8F5] border-b border-[#1E5F2F]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="divide-y divide-black/[0.08] bg-white rounded-2xl border border-black/[0.08] px-5 sm:px-8">
            {FOCUS_AREAS.map((area) => (
              <div
                key={area.id}
                id={area.id}
                className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start scroll-mt-28"
              >
                <div className="lg:col-span-3">
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 font-sans leading-snug">
                    {area.title}
                  </h2>
                </div>

                <div className="lg:col-span-4 space-y-1.5">
                  <h3 className="text-xs font-semibold text-neutral-500 font-technical">
                    The issue
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
                    {area.issue}
                  </p>
                </div>

                <div className="lg:col-span-5 space-y-2.5">
                  <h3 className="text-xs font-semibold text-[#1E5F2F] font-technical">
                    What IPSO is doing
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
                    {area.action}
                  </p>
                  <Link
                    to={area.link}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5F2F] hover:text-[#B83F0A] transition-colors pt-1"
                  >
                    <span>Read more</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
