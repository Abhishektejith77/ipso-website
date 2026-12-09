import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Mail, ArrowRight } from 'lucide-react';
import { IPSO_OFFICES } from '../data/content';

export const Events: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="pt-20 sm:pt-24 md:pt-28">
      
      {/* 1. EVENTS HEADER */}
      <section className="bg-grid-subtle pt-6 pb-16 md:pb-24 border-b border-black/[0.08]">
        <div className="px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="max-w-4xl space-y-6">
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
              IPSO’s events programme — roundtables, policy sessions and sector convenings — is taking shape. Details will be published here soon.
            </motion.p>
          </div>
        </div>
      </section>

      {/* 2. PROGRAMME STATUS & NEXT ACTIONS CARD */}
      <section className="py-16 md:py-24 bg-[#FDF5F0] border-b border-[#FBC8B4]/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto p-6 sm:p-12 rounded-2xl bg-white border border-[#FBC8B4]/60 border-t-2 border-t-[#F26522]/70 text-center space-y-6 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            <div className="w-11 h-11 rounded-xl bg-[#FDF5F0] border border-[#FBC8B4]/80 flex items-center justify-center text-[#B83F0A] mx-auto">
              <Calendar className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
                Events programme taking shape
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 font-technical max-w-xl mx-auto leading-relaxed">
                Dates for upcoming roundtables, policy sessions and sector convenings will be published here once confirmed. For event enquiries, contact the IPSO Secretariat directly.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <a 
                href={`mailto:${IPSO_OFFICES.contact.email}?subject=IPSO%20Events%20Enquiry`}
                className="w-full sm:w-auto h-12 sm:h-11 px-5 rounded-lg bg-[#171717] hover:bg-[#B83F0A] text-white text-sm font-medium transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Mail className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Contact Secretariat for Event Enquiries</span>
              </a>
              <Link 
                to="/insights"
                className="w-full sm:w-auto h-12 sm:h-11 px-5 rounded-lg bg-white border border-black/15 text-neutral-900 text-sm font-medium hover:border-[#1E5F2F]/50 hover:text-[#1E5F2F] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Explore News & Updates</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
