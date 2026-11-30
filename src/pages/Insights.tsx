import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Download, 
  ExternalLink, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Scale, 
  Newspaper, 
  Radio, 
  Sparkles,
  BookOpen
} from 'lucide-react';
import { 
  POLICY_REPRESENTATIONS, 
  NEWS_UPDATES, 
  MEDIA_COVERAGE 
} from '../data/content';

export const Insights: React.FC = () => {
  const [downloadActive, setDownloadActive] = useState(false);

  const handleDownload = () => {
    setDownloadActive(true);
    // Link directly to official BCG report PDF
    window.open('https://web-assets.bcg.com/02/76/01e4a68f44d9b265db6b09c53641/unleashing-the-tiger-the-indian-crdmo-sector.pdf', '_blank');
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
            IPSO publishes research and analysis to inform the sector and the policy conversation around it. Explore our flagship BCG white paper, active policy submissions to Union ministries, and press coverage.
          </motion.p>
        </div>
      </section>

      {/* 2. FLAGSHIP PUBLICATION: BCG × IPSO REPORT */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 border-b border-neutral-200/80">
        <div className="max-w-3xl mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1E5F2F] font-technical">
            Publications & Reports
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
            Flagship Industry Study
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
            Produced in collaboration with Boston Consulting Group (BCG), this definitive report sets out the strategic growth vectors for India's CRDMO sector.
          </p>
        </div>

        <div className="p-8 sm:p-12 rounded-3xl bg-neutral-900 text-white shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 text-xs font-semibold tracking-wider font-technical text-neutral-300">
              <span>BCG × IPSO White Paper · 2025</span>
            </div>
            
            <h3 className="text-2xl sm:text-4xl font-bold tracking-tight font-sans leading-tight">
              “Unleashing the Tiger: The Indian CRDMO Sector”
            </h3>

            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-light max-w-2xl">
              India’s CRDMO sector provides discovery, development, analytical and manufacturing services to pharmaceutical and biotech companies worldwide. While currently holding 2–3% of the global market, strategic investment, talent depth, and policy support could drive the sector to USD 22–25 billion by 2035 — expanding at ~15% CAGR.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4 border-t border-neutral-800 font-technical">
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-white">$22–25B</div>
                <div className="text-xs text-neutral-400 mt-1">Projected Size by 2035</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-[#72B164]">~15%</div>
                <div className="text-xs text-neutral-400 mt-1">Annual Growth Rate</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="text-2xl sm:text-3xl font-bold text-white">11 Leading</div>
                <div className="text-xs text-neutral-400 mt-1">Founding CRDMOs</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center space-y-4">
            <button
              onClick={handleDownload}
              className="w-full sm:w-auto px-6 py-4 rounded-xl bg-[#1E5F2F] hover:bg-[#164421] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2.5 shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>{downloadActive ? 'Opening PDF...' : 'Download White Paper (PDF)'}</span>
            </button>
            <p className="text-[11px] text-neutral-400 font-technical text-left lg:text-right">
              Official Boston Consulting Group & IPSO publication.
            </p>
          </div>
        </div>
      </section>

      {/* 3. POLICY REPRESENTATIONS */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 border-b border-neutral-200/80">
        <div className="max-w-3xl mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1E5F2F] font-technical">
            Policy & Regulatory Radar
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
            Active Policy Representations
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
            IPSO engages constructively with Government and regulators on the issues that shape the CRDMO operating environment, translating members’ practical experience into specific proposals. Below are real engagements currently underway:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {POLICY_REPRESENTATIONS.map((rep) => (
            <div 
              key={rep.id}
              className="p-7 sm:p-8 rounded-2xl bg-[#FBFBFB] border border-neutral-200/90 shadow-2xs hover:border-neutral-300 transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-[#1E5F2F] font-technical uppercase tracking-wider">
                    {rep.topic}
                  </span>
                  <span className="px-2.5 py-1 rounded text-[11px] font-semibold bg-neutral-200/70 text-neutral-700 font-technical">
                    {rep.status}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-neutral-900 font-sans">
                  {rep.title}
                </h3>

                <p className="text-sm text-neutral-600 leading-relaxed font-technical">
                  {rep.summary}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-neutral-200/80 flex items-center justify-between text-xs font-technical text-neutral-500">
                <span>Engagement Body:</span>
                <span className="font-semibold text-neutral-800">{rep.department}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. GOVERNMENT SCHEMES & NOTIFICATIONS (RADAR) */}
      <section className="py-16 md:py-24 bg-[#FAFAFA] border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1E5F2F] font-technical">
              Sector Radar
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
              Government Schemes & Notifications
            </h2>
            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
              A curated feed of Government schemes, policies and notifications relevant to the CRDMO sector — IPSO’s role as the sector’s regulatory radar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-2xs space-y-3">
              <span className="text-xs font-bold text-[#1E5F2F] font-technical">DoP / MoCF</span>
              <h3 className="text-lg font-bold text-neutral-900 font-sans">
                PRIP Scheme Guidelines
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 font-technical leading-relaxed">
                Promotion of Research and Innovation in Pharma-MedTech sector guidelines supporting high-risk R&D and priority therapeutic platforms.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-2xs space-y-3">
              <span className="text-xs font-bold text-[#1E5F2F] font-technical">DBT / DST</span>
              <h3 className="text-lg font-bold text-neutral-900 font-sans">
                BioE3 Biotechnology Policy
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 font-technical leading-relaxed">
                National framework promoting biomanufacturing, regenerative biology, and advanced enzymes for green chemical synthesis.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-2xs space-y-3">
              <span className="text-xs font-bold text-[#1E5F2F] font-technical">DGFT / MoCI</span>
              <h3 className="text-lg font-bold text-neutral-900 font-sans">
                Advance Authorisation for R&D
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 font-technical leading-relaxed">
                Streamlined duty-free import mechanisms for experimental chemicals, analytical references, and pilot-scale intermediates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. NEWS & UPDATES */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 border-b border-neutral-200/80">
        <div className="max-w-3xl mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1E5F2F] font-technical">
            Announcements
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
            News & Updates
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
            Official dispatches and communications on IPSO working group milestones and public sector engagements.
          </p>
        </div>

        <div className="space-y-6">
          {NEWS_UPDATES.map((item) => (
            <div 
              key={item.id}
              className="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs space-y-3"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500 font-technical">
                <span className="font-semibold text-[#1E5F2F]">{item.source}</span>
                <span>•</span>
                <span>{item.date}</span>
              </div>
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
          <span className="text-xs font-bold uppercase tracking-wider text-[#1E5F2F] font-technical">
            Press & Citations
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
            Media Coverage
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
            IPSO’s launch and policy initiatives have been featured across the national and international life-sciences press.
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
                <div className="flex items-center justify-between text-xs text-neutral-500 font-technical">
                  <span className="font-semibold text-neutral-800">{article.outlet}</span>
                  <span>{article.date}</span>
                </div>
                <h3 className="text-base font-bold text-neutral-900 font-sans group-hover:text-[#1E5F2F] transition-colors leading-snug">
                  {article.headline}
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
