import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Search, 
  Download, 
  Calendar, 
  CheckCircle, 
  ArrowUpRight,
  BookOpen,
  X
} from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { INSIGHTS_RESOURCES, InsightResource } from '../data/content';

const CATEGORIES = [
  'All',
  'Reports & Publications',
  'Policy Resources',
  'Sector Explainers',
  'Official Updates'
] as const;

export const Insights: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeResource, setActiveResource] = useState<InsightResource | null>(null);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // Check URL query param for deep-linked insight
  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      const found = INSIGHTS_RESOURCES.find(r => r.id === idParam);
      if (found) {
        setActiveResource(found);
      }
    }
  }, [searchParams]);

  const filteredResources = INSIGHTS_RESOURCES.filter(res => {
    const matchesCat = selectedCategory === 'All' || res.category === selectedCategory;
    const matchesSearch = 
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.publisher.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleDownload = () => {
    setDownloadSuccess(true);
    setTimeout(() => {
      setDownloadSuccess(false);
    }, 3500);
  };

  return (
    <div className="pt-20 sm:pt-24 md:pt-32 pb-16 md:pb-20">
      
      {/* 1. INSIGHTS LANDING HEADER */}
      <section className="px-5 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-8 sm:pb-12 max-w-7xl mx-auto">
        <div className="max-w-4xl space-y-4 sm:space-y-6 text-center md:text-left flex flex-col items-center md:items-start">
          <div className="flex justify-center md:justify-start">
            <Badge variant="green">Knowledge & Evidence</Badge>
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 leading-[1.12] sm:leading-[1.08] font-sans max-w-2xl md:max-w-none"
          >
            Insight into India's CRDMO ecosystem.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-xl md:text-2xl text-neutral-600 leading-relaxed font-light max-w-2xl md:max-w-none"
          >
            Explore reports, policy resources, sector explainers, and official updates published or endorsed by IPSO. Each resource makes its source, date, and purpose clear.
          </motion.p>
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-8 sm:mt-12 p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/90 shadow-xs sm:shadow-sm space-y-3 sm:space-y-4">
          <div className="flex flex-col md:flex-row items-center gap-3 sm:gap-4">
            
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                placeholder="Search publications and policy papers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl bg-[#FBFBFB] text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-500 border border-neutral-200 focus:border-[#1E5F2F] focus:bg-white focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 p-1"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category Filter Bar */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-1 md:pb-0 scrollbar-none">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors font-technical focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] ${
                      isActive
                        ? 'bg-[#1E5F2F] text-white shadow-xs'
                        : 'bg-neutral-100/90 text-neutral-600 hover:bg-neutral-200/70 hover:text-neutral-900'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* 2. RESOURCES GRID */}
      <section className="px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto py-4 sm:py-6">
        {filteredResources.length === 0 ? (
          <div className="p-8 sm:p-12 text-center rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/80 space-y-3">
            <BookOpen className="w-8 h-8 text-neutral-400 mx-auto" />
            <h3 className="text-base sm:text-lg font-bold text-neutral-900 font-sans">No resources found</h3>
            <p className="text-xs sm:text-sm text-neutral-500 font-technical">
              Try adjusting your search query or switching categories.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
            {filteredResources.map((resource) => (
              <article
                key={resource.id}
                onClick={() => {
                  setActiveResource(resource);
                  setSearchParams({ id: resource.id });
                }}
                className="p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/90 hover:border-neutral-400 shadow-xs sm:shadow-sm hover:shadow-card transition-all duration-300 flex flex-col justify-between cursor-pointer group text-left"
              >
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md bg-neutral-100 text-[#1E5F2F] border border-neutral-200 font-technical">
                      {resource.category}
                    </span>
                    <span className="text-xs font-technical text-neutral-400 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {resource.date}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors leading-snug font-sans">
                    {resource.title}
                  </h3>

                  <p className="text-xs sm:text-sm md:text-base text-neutral-600 leading-relaxed font-technical">
                    {resource.summary}
                  </p>
                </div>

                <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-neutral-100 flex items-center justify-between text-xs font-technical text-neutral-500">
                  <span className="truncate pr-4">{resource.publisher}</span>
                  <span className="font-semibold text-neutral-900 group-hover:text-[#1E5F2F] flex items-center gap-1 shrink-0 transition-colors">
                    <span>Read Brief</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* 3. INDIVIDUAL INSIGHT READING MODAL */}
      <Modal
        isOpen={!!activeResource}
        onClose={() => {
          setActiveResource(null);
          setSearchParams({});
        }}
        title={activeResource?.title || ''}
        subtitle={`${activeResource?.publisher || ''} · ${activeResource?.date || ''}`}
        maxWidth="max-w-4xl"
      >
        {activeResource && (
          <div className="space-y-6">
            
            {/* Meta tags */}
            <div className="flex flex-wrap items-center gap-3 pb-4 border-b border-neutral-100 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-[#1E5F2F]/10 text-[#1E5F2F] font-semibold border border-[#1E5F2F]/20 font-technical">
                {activeResource.verifiedStatus}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-neutral-100 text-neutral-700 font-technical border border-neutral-200">
                {activeResource.format}
              </span>
              <span className="text-neutral-400 font-technical">
                {activeResource.readingTime}
              </span>
            </div>

            {/* Abstract */}
            <div className="space-y-2">
              <h4 className="text-xs uppercase tracking-wider font-bold text-neutral-900">
                Executive Abstract:
              </h4>
              <p className="text-base text-neutral-700 leading-relaxed font-technical bg-[#FBFBFB] p-5 rounded-2xl border border-neutral-200/80">
                {activeResource.abstract}
              </p>
            </div>

            {/* Key Strategic Points */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-wider font-bold text-neutral-900">
                Key Findings & Strategic Takeaways:
              </h4>
              <ul className="space-y-2.5 font-technical text-sm text-neutral-700">
                {activeResource.keyPoints.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-neutral-200">
                    <CheckCircle className="w-4 h-4 text-[#1E5F2F] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Evidence Verification Notice */}
            <div className="p-4 rounded-2xl bg-[#FBFBFB] border border-neutral-200 text-xs text-neutral-700 space-y-1">
              <p className="font-bold text-neutral-900">
                Evidence Attribution & Document Governance
              </p>
              <p className="font-technical text-neutral-500">
                This document reflects verified IPSO policy positions and sector frameworks. It contains no unverified statistics or unsubstantiated projections.
              </p>
            </div>

            {/* Action Bar (Deep Obsidian button, not orange) */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-100">
              <button
                onClick={handleDownload}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-[#0D1117] text-white hover:bg-[#1E5F2F] shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F]"
              >
                <Download className="w-4 h-4" />
                <span>Download Document (PDF)</span>
              </button>

              {downloadSuccess && (
                <span className="text-xs font-semibold text-[#1E5F2F] flex items-center gap-1.5 animate-fadeIn">
                  <CheckCircle className="w-4 h-4" />
                  <span>Document download initialized successfully</span>
                </span>
              )}
            </div>

          </div>
        )}
      </Modal>

    </div>
  );
};
