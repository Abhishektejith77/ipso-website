import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { 
  Download, 
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { 
  POLICY_REPRESENTATIONS, 
  NEWS_UPDATES, 
  MEDIA_COVERAGE,
  BCG_REPORT_URL
} from '../data/content';

export const Insights: React.FC = () => {
  const [downloadActive, setDownloadActive] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleDownload = () => {
    setDownloadActive(true);
    window.open(BCG_REPORT_URL, '_blank', 'noopener,noreferrer');
    setTimeout(() => setDownloadActive(false), 3000);
  };

  return (
    <div className="pt-20 sm:pt-24 md:pt-28">
      
      {/* 1. INSIGHTS & MEDIA */}
      <section className="bg-grid-subtle pt-6 pb-16 md:pb-24 border-b border-black/[0.08]">
        <div className="px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="max-w-4xl space-y-6">
            <motion.h1 
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-900 leading-[1.1] font-sans"
            >
              Insights & Media
            </motion.h1>

            <motion.p 
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg sm:text-xl text-neutral-700 leading-relaxed font-normal"
            >
              IPSO publishes research and analysis to inform the sector and the policy conversation around it. Our flagship report, produced with Boston Consulting Group (BCG), sets out the opportunity and the agenda for India’s CRDMO sector.
            </motion.p>
          </div>
        </div>
      </section>

      {/* 2. PUBLICATIONS & REPORTS */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-900 font-sans">
              Publications & Reports
            </h2>
          </div>

          <div className="p-6 sm:p-10 md:p-12 rounded-2xl bg-[#161816] text-white border border-white/10 border-l-[3px] border-l-[#F26522]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center gap-2 text-[#F58357] text-xs font-medium font-technical">
                  <BookOpen className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>BCG × IPSO, 2025</span>
                </div>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight font-sans leading-tight">
                  “Unleashing the Tiger: The Indian CRDMO Sector”
                </h3>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-end lg:items-end">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="w-full sm:w-auto h-12 sm:h-11 px-5 rounded-lg bg-[#1E5F2F] hover:bg-[#267339] text-white font-medium text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>{downloadActive ? 'Opening PDF...' : 'Download PDF'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. POLICY REPRESENTATIONS */}
      <section className="py-16 md:py-24 bg-[#F4F8F5] border-y border-[#1E5F2F]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-900 font-sans">
              Policy Representations
            </h2>
            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed font-technical">
              IPSO engages constructively with Government and regulators on the issues that shape the CRDMO operating environment, translating members’ practical experience into specific proposals.
            </p>
            <p className="text-neutral-700 text-sm sm:text-base font-medium font-technical">
              Below are real engagements already under way:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {POLICY_REPRESENTATIONS.map((rep, idx) => (
              <div 
                key={rep.id}
                className="p-6 sm:p-7 rounded-xl bg-white border border-[#1E5F2F]/15 border-l-2 border-l-[#1E5F2F]/70 space-y-3 shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
              >
                <div className="text-xs font-medium text-[#1E5F2F] font-technical tabular-nums">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-medium text-neutral-900 font-sans">
                  {rep.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed font-technical">
                  {rep.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GOVERNMENT SCHEMES & NOTIFICATIONS */}
      <section className="py-16 md:py-24 bg-[#164422] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 border-l-2 border-l-[#72B164] pl-5">
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white font-sans">
              Government Schemes & Notifications
            </h2>
            <p className="text-[#D4E8D9] text-sm sm:text-base leading-relaxed font-technical">
              A curated feed of Government schemes, policies and notifications relevant to the CRDMO sector — IPSO’s role as the sector’s radar.
            </p>
          </div>
        </div>
      </section>

      {/* 5. NEWS & UPDATES */}
      <section className="py-16 md:py-24 bg-[#FDF5F0] border-b border-[#FBC8B4]/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-900 font-sans">
              News & Updates
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {NEWS_UPDATES.map((item, idx) => (
              <div 
                key={item.id}
                className={`p-6 sm:p-7 rounded-xl bg-white border border-[#FBC8B4]/60 border-t-2 ${
                  idx === 0 ? 'border-t-[#F26522]/70' : 'border-t-[#1E5F2F]/70'
                } space-y-3 shadow-[0_1px_2px_rgba(0,0,0,0.02)]`}
              >
                <h3 className="text-lg font-medium text-neutral-900 font-sans">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-600 font-technical leading-relaxed">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MEDIA COVERAGE */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-900 font-sans">
              Media Coverage
            </h2>
            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed font-technical">
              IPSO’s launch and work have been covered across the pharmaceutical and business press.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MEDIA_COVERAGE.map((article) => (
              <a 
                key={article.id}
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 rounded-xl bg-white border border-black/[0.08] hover:border-[#F26522]/60 hover:shadow-[0_4px_16px_rgba(0,0,0,0.04)] transition-[colors,box-shadow] duration-150 flex flex-col justify-between group cursor-pointer"
              >
                <div className="space-y-2.5">
                  <div className="text-xs font-medium text-[#1E5F2F] font-technical">
                    {article.outlet}
                  </div>
                  <h3 className="text-base font-medium text-neutral-900 font-sans group-hover:text-[#B83F0A] transition-colors leading-snug">
                    “{article.headline}”
                  </h3>
                </div>

                <div className="pt-4 mt-4 border-t border-black/[0.06] flex items-center justify-between text-xs text-neutral-500 group-hover:text-[#B83F0A] transition-colors font-technical">
                  <span>Read article</span>
                  <ExternalLink className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
