import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Download, ExternalLink } from 'lucide-react';
import {
  POLICY_REPRESENTATIONS,
  NEWS_UPDATES,
  MEDIA_COVERAGE,
  BCG_REPORT_URL,
} from '../data/content';
import { PageCapsules, CapsuleNavItem } from '../components/PageCapsules';

const INSIGHTS_CAPSULES: CapsuleNavItem[] = [
  { id: 'publications', label: 'Publications' },
  { id: 'policy', label: 'Policy engagement' },
  { id: 'news', label: 'News & updates' },
  { id: 'media', label: 'Media coverage' },
];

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
      {/* Page Head */}
      <section className="bg-grid-subtle pt-6 pb-8 md:pb-10 border-b border-black/[0.08]">
        <div className="px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="max-w-3xl space-y-4">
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
              Research, policy engagement and news from IPSO.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Sticky Section Capsules */}
      <PageCapsules items={INSIGHTS_CAPSULES} />

      {/* 1. PUBLICATIONS */}
      <section id="publications" className="bg-white py-12 md:py-16 scroll-mt-36">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans mb-6">
            Publications
          </h2>

          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2.5">
              <span className="inline-block text-xs font-semibold text-[#1E5F2F] bg-[#EAF3EC] px-3 py-1 rounded-full font-technical">
                Flagship report · 2025
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-neutral-900 font-sans leading-snug">
                Unleashing the Tiger: The Indian CRDMO Sector
              </h3>
              <p className="text-sm sm:text-base text-neutral-600 font-technical leading-relaxed">
                Produced with Boston Consulting Group, the report sets out the opportunity and the agenda for India’s CRDMO sector: a potential USD 22–25 billion by 2035, and the investment, talent, supply-chain and policy conditions needed to get there.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={handleDownload}
                className="w-full sm:w-auto h-11 px-5 rounded-xl bg-[#1E5F2F] hover:bg-[#174A22] text-white font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>{downloadActive ? 'Opening PDF...' : 'Download the report (PDF)'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. POLICY ENGAGEMENT — Soft Sage Band */}
      <section id="policy" className="py-14 md:py-20 bg-[#F4F8F5] border-y border-[#1E5F2F]/15 scroll-mt-36">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
              Policy engagement
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-technical">
              IPSO engages constructively with Government and regulators on the issues that shape the CRDMO operating environment, translating members’ practical experience into specific proposals. Our current areas of engagement:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {POLICY_REPRESENTATIONS.map((rep) => (
              <div
                key={rep.id}
                className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-2"
              >
                <h3 className="text-lg font-semibold text-neutral-900 font-sans">
                  {rep.title}
                </h3>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-technical">
                  {rep.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. NEWS & UPDATES */}
      <section id="news" className="py-14 md:py-20 bg-white border-b border-black/[0.08] scroll-mt-36">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans mb-6">
            News & updates
          </h2>

          <div className="space-y-4">
            {NEWS_UPDATES.map((item) => (
              <section
                key={item.id}
                id={item.id}
                className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)] scroll-mt-36"
              >
                <div className="text-xs font-semibold text-[#B83F0A] font-technical mb-1.5">
                  {item.date}
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 font-sans">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-neutral-600 font-technical leading-relaxed mt-2">
                  {item.summary}
                </p>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MEDIA COVERAGE — Soft Warm Peach Band */}
      <section id="media" className="py-14 md:py-20 bg-[#FDF5F0] scroll-mt-36">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
              Media coverage
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-technical">
              IPSO’s launch and work have been covered across the pharmaceutical and business press.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {MEDIA_COVERAGE.map((article) => (
              <a
                key={article.id}
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 rounded-2xl bg-white border border-[#FBC8B4]/70 hover:border-[#1E5F2F] transition-colors flex flex-col justify-between group cursor-pointer shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
              >
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[#B83F0A] font-technical">
                    {article.outlet}
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-neutral-900 font-sans group-hover:text-[#1E5F2F] transition-colors leading-snug">
                    {article.headline}
                  </h3>
                </div>

                <div className="pt-4 mt-4 border-t border-black/[0.06] flex items-center justify-between text-xs sm:text-sm font-medium text-neutral-600 group-hover:text-[#1E5F2F] transition-colors font-technical">
                  <span>Read the article</span>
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
