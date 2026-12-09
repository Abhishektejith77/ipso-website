import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Building2 } from 'lucide-react';
import { FOUNDING_MEMBERS, MEMBERSHIP_CONTENT } from '../data/content';

export const MembersAccordion: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const TICKER_DURATION = 38;

  return (
    <section 
      aria-labelledby="members-section-heading"
      className="py-16 md:py-24 bg-[#FAFAFA] border-y border-black/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 space-y-4">
          <h2 
            id="members-section-heading"
            className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-900 font-sans"
          >
            Founding Members
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-technical">
            {MEMBERSHIP_CONTENT.membersIntro}
          </p>
        </div>
      </div>

      <div 
        className="relative w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-[#FAFAFA] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-[#FAFAFA] to-transparent z-10" />

        <motion.div
          className="flex gap-6 w-max py-2"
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
              className="w-64 sm:w-72 shrink-0 p-6 rounded-xl bg-white border border-black/[0.08] flex flex-col items-center justify-center text-center gap-4"
            >
              <div className="w-full h-16 rounded-lg bg-[#F4F4F5] border border-black/[0.06] flex items-center justify-center text-neutral-400">
                <Building2 className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <h3 className="text-sm sm:text-base font-medium text-neutral-900 font-sans">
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
