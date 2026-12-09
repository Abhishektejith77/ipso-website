import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Download, 
  ExternalLink
} from 'lucide-react';
import { 
  POLICY_REPRESENTATIONS, 
  NEWS_UPDATES, 
  MEDIA_COVERAGE,
  BCG_REPORT_URL
} from '../data/content';

export const Insights: React.FC = () => {
  const [downloadActive, setDownloadActive] = useState(false);

  const handleDownload = () => {
    setDownloadActive(true);
    window.open(BCG_REPORT_URL, '_blank', 'noopener,noreferrer');
    setTimeout(() => setDownloadActive(false), 3000);
  };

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
            Insights & Media
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg sm:text-2xl text-neutral-700 leading-relaxed font-light"
          >
            IPSO publishes research and analysis to inform the sector and the policy conversation around it. Our flagship report, produced with Boston Consulting Group (BCG), sets out the opportunity and the agenda for India’s CRDMO sector.
          </motion.p>
        </div>
      </section>

      {/* 2. PUBLICATIONS & REPORTS */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 border-b border-neutral-200/80">
        <div className="max-w-3xl mb-12 space-y-3">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
            Publications & Reports
          </h2>
        </div>

        <div className="p-8 sm:p-12 rounded-3xl bg-neutral-900 text-white shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-8 space-y-5">
            <h3 className="text-2xl sm:text-4xl font-bold tracking-tight font-sans leading-tight">
              “Unleashing the Tiger: The Indian CRDMO Sector”
            </h3>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-light max-w-2xl">
              BCG × IPSO, 2025
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center">
            <button
              onClick={handleDownload}
              className="w-full sm:w-auto px-6 py-4 rounded-xl bg-[#1E5F2F] hover:bg-[#164421] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2.5 shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>{downloadActive ? 'Opening PDF...' : 'Download PDF'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. POLICY REPRESENTATIONS */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 border-b border-neutral-200/80">
        <div className="max-w-3xl mb-12 space-y-3">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
            Policy Representations
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
            IPSO engages constructively with Government and regulators on the issues that shape the CRDMO operating environment, translating members’ practical experience into specific proposals.
          </p>
          <p className="text-neutral-700 text-sm sm:text-base font-medium">
            Below are real engagements already under way:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {POLICY_REPRESENTATIONS.map((rep) => (
            <div 
              key={rep.id}
              className="p-7 sm:p-8 rounded-2xl bg-[#FBFBFB] border border-neutral-200/90 shadow-2xs hover:border-neutral-300 transition-all"
            >
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-neutral-900 font-sans">
                  {rep.title}
                </h3>

                <p className="text-sm text-neutral-600 leading-relaxed font-technical">
                  {rep.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. GOVERNMENT SCHEMES & NOTIFICATIONS */}
      <section className="py-16 md:py-24 bg-[#FAFAFA] border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
              Government Schemes & Notifications
            </h2>
            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
              A curated feed of Government schemes, policies and notifications relevant to the CRDMO sector — IPSO’s role as the sector’s radar.
            </p>
          </div>
        </div>
      </section>

      {/* 5. NEWS & UPDATES */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 border-b border-neutral-200/80">
        <div className="max-w-3xl mb-12">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
            News & Updates
          </h2>
        </div>

        <div className="space-y-6">
          {NEWS_UPDATES.map((item) => (
            <div 
              key={item.id}
              className="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs space-y-3"
            >
              <h3 className="text-xl font-bold text-neutral-900 font-sans">
                {item.title}
              </h3>
              <p className="text-sm text-neutral-600 font-technical leading-relaxed max-w-4xl">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. MEDIA COVERAGE (6 VERIFIED ARTICLES) */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 space-y-3">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
            Media Coverage
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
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
              className="p-6 rounded-2xl bg-[#FBFBFB] border border-neutral-200/90 shadow-2xs hover:border-neutral-300 hover:shadow-sm transition-all flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="text-xs font-semibold text-[#1E5F2F] font-technical">
                  {article.outlet}
                </div>
                <h3 className="text-base font-bold text-neutral-900 font-sans group-hover:text-[#1E5F2F] transition-colors leading-snug">
                  “{article.headline}”
                </h3>
              </div>

              <div className="pt-4 mt-4 border-t border-neutral-200/70 flex items-center justify-end text-xs font-semibold text-neutral-600 group-hover:text-[#1E5F2F] font-technical">
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </a>
          ))}
        </div>
      </section>

    </div>
  );
};
