import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Building2 } from 'lucide-react';
import { FOUNDING_MEMBERS } from '../data/content';

export const MembersAccordion: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const TICKER_DURATION = 38;

  return (
    <section 
      aria-labelledby="members-section-heading"
      className="py-12 sm:py-16 md:py-20 lg:py-28 bg-[#FBFBFB] border-t border-b border-neutral-200/90 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12 md:mb-16 space-y-3 sm:space-y-4">
          <h2 
            id="members-section-heading"
            className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 leading-snug sm:leading-tight font-sans"
          >
            Founding Member Companies
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-neutral-600 leading-relaxed font-technical font-normal max-w-2xl mx-auto">
            IPSO was founded by eleven of India’s leading CRDMO companies to provide a collective voice for the sector.
          </p>
        </div>
      </div>

      {/* Infinite Horizontal Marquee */}
      <div 
        className="relative w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-[#FBFBFB] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-[#FBFBFB] to-transparent z-10" />

        <motion.div
          className="flex gap-4 sm:gap-6 w-max py-2"
          animate={shouldReduceMotion ? { x: 0 } : { x: isPaused ? undefined : ['0%', '-50%'] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: TICKER_DURATION,
              ease: 'linear',
            },
          }}
        >
          {[...FOUNDING_MEMBERS, ...FOUNDING_MEMBERS].map((member, index) => (
            <div
              key={`${member.id}-${index}`}
              className="w-64 sm:w-72 shrink-0 p-6 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs flex flex-col items-center justify-center text-center gap-4"
            >
              <div className="w-full h-14 rounded-lg bg-[#F7F7F7] border border-dashed border-neutral-200 flex items-center justify-center text-neutral-400">
                <Building2 className="w-5 h-5 opacity-60" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-neutral-900 font-sans">
                {member.name}
              </h3>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default MembersAccordion;
