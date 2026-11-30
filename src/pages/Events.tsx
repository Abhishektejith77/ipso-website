import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { IPSO_OFFICES } from '../data/content';

export const Events: React.FC = () => {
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
            Events
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg sm:text-2xl text-neutral-700 leading-relaxed font-light"
          >
            IPSO’s events programme — roundtables, policy sessions and sector convenings — is taking shape. Details will be published here soon.
          </motion.p>
        </div>
      </section>

      {/* 2. COMING SOON CARD */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto p-8 sm:p-12 rounded-3xl bg-[#FBFBFB] border border-neutral-200/90 text-center space-y-6 shadow-2xs">
          <div className="w-14 h-14 rounded-2xl bg-white border border-neutral-200 flex items-center justify-center text-[#1E5F2F] mx-auto shadow-2xs">
            <Calendar className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 font-sans">
              Curating Upcoming Sector Convenings
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 font-technical max-w-xl mx-auto leading-relaxed">
              We are working closely with member companies, regulatory authorities, and academic leadership to structure high-impact policy dialogues and technical roundtables.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <a 
              href={`mailto:${IPSO_OFFICES.contact.email}?subject=IPSO%20Events%20and%20Convenings%20Enquiry`}
              className="py-3 px-6 rounded-xl bg-neutral-900 hover:bg-[#1E5F2F] text-white text-sm font-semibold transition-colors inline-flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Secretariat for Event Enquiries</span>
            </a>
            <Link 
              to="/insights"
              className="py-3 px-6 rounded-xl bg-white border border-neutral-300 text-neutral-800 text-sm font-semibold hover:border-neutral-400 transition-colors inline-flex items-center gap-2"
            >
              <span>Explore Recent News & Updates</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
