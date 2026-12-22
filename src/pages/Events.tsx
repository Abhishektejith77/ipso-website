import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';

export const Events: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="pt-20 sm:pt-24 md:pt-28">
      {/* 1. EVENTS HEADER */}
      <section className="bg-grid-subtle pt-6 pb-14 md:pb-20 border-b border-black/[0.08]">
        <div className="px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="max-w-3xl space-y-5">
            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-900 leading-[1.1] font-sans"
            >
              Events
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg sm:text-xl text-neutral-700 leading-relaxed font-normal"
            >
              IPSO’s events programme — roundtables, policy sessions and sector convenings — is taking shape. Details will be published here as events are confirmed.
            </motion.p>

            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl border border-[#1E5F2F] text-[#1E5F2F] hover:bg-[#EAF3EC] text-sm font-semibold transition-colors"
              >
                <Calendar className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Ask the Secretariat about events</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SOFT WARM BAND FOR PROGRAMME UPDATES */}
      <section className="py-12 md:py-16 bg-[#FDF5F0] border-b border-[#FBC8B4]/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-semibold text-neutral-900 font-sans">
              Recent activity & announcements
            </h2>
            <p className="text-sm text-neutral-600 font-technical">
              Follow IPSO’s sector launches and government representations while upcoming dates are finalised.
            </p>
          </div>
          <Link
            to="/insights#news"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5F2F] hover:text-[#B83F0A] transition-colors shrink-0"
          >
            <span>Explore news & updates</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
};
