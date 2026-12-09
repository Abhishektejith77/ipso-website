import React from 'react';
import { motion } from 'framer-motion';

export const Events: React.FC = () => {
  return (
    <div className="pt-24 sm:pt-28 md:pt-36 pb-20">
      <section className="px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-16 md:pb-24">
        <div className="max-w-4xl space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-900 leading-[1.1] font-sans"
          >
            Events
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg sm:text-xl text-neutral-700 leading-relaxed font-normal"
          >
            IPSO’s events programme — roundtables, policy sessions and sector convenings — is taking shape. Details will be published here soon.
          </motion.p>
        </div>
      </section>
    </div>
  );
};
