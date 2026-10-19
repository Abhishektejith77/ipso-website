import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Microscope, 
  FlaskConical, 
  Factory, 
  CheckCircle2, 
  ArrowRight, 
  FileCheck, 
  HelpCircle,
  ChevronRight
} from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { DnaWatermark } from '../components/DnaWatermark';
import { ECOSYSTEM_STAGES } from '../data/content';

export const Ecosystem: React.FC = () => {
  const [selectedStageId, setSelectedStageId] = useState(ECOSYSTEM_STAGES[0].id);
  const activeStage = ECOSYSTEM_STAGES.find(s => s.id === selectedStageId) || ECOSYSTEM_STAGES[0];

  return (
    <div className="pt-20 sm:pt-24 md:pt-32 pb-16 md:pb-20">
      
      {/* 1. INTRODUCTION */}
      <section className="px-5 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-12 sm:pb-16 md:pb-24 max-w-7xl mx-auto">
        <div className="max-w-4xl space-y-4 sm:space-y-6 text-center md:text-left flex flex-col items-center md:items-start">
          <div className="flex justify-center md:justify-start">
            <Badge variant="green">Ecosystem Education</Badge>
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 leading-[1.12] sm:leading-[1.08] font-sans max-w-2xl md:max-w-none"
          >
            Understanding the work behind pharmaceutical innovation.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-xl md:text-2xl text-neutral-600 leading-relaxed font-light max-w-2xl md:max-w-none"
          >
            A Contract Research, Development and Manufacturing Organisation (CRDMO) supports pharmaceutical and biotechnology companies across selected parts of the journey from research and discovery through development and manufacturing. The scope of work differs from one organisation to another.
          </motion.p>
        </div>

        {/* Value Chain Stage Selector Ribbon */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {ECOSYSTEM_STAGES.map((stg, i) => {
            const icons = [Microscope, FlaskConical, Factory];
            const Icon = icons[i];
            const isSelected = selectedStageId === stg.id;

            return (
              <button
                key={stg.id}
                onClick={() => setSelectedStageId(stg.id)}
                className={`p-4 sm:p-5 md:p-6 rounded-2xl sm:rounded-3xl border text-left transition-all duration-200 flex items-start gap-3 sm:gap-4 ${
                  isSelected
                    ? 'bg-white border-[#1E5F2F] shadow-xs sm:shadow-md ring-1 ring-[#1E5F2F]'
                    : 'bg-[#FBFBFB] border-neutral-200/80 hover:bg-white hover:border-neutral-300'
                }`}
              >
                <div className={`w-9 sm:w-10 h-9 sm:h-10 rounded-xl sm:rounded-2xl flex items-center justify-center font-bold shrink-0 ${
                  isSelected ? 'bg-[#1E5F2F] text-white' : 'bg-neutral-200/80 text-neutral-700'
                }`}>
                  <Icon className="w-4 sm:w-5 h-4 sm:h-5" />
                </div>
                <div>
                  <span className="text-[10px] sm:text-[11px] font-bold font-technical text-neutral-400 uppercase tracking-wider block">
                    Stage {stg.number}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-neutral-900 font-sans">
                    {stg.title}
                  </h3>
                  <p className="text-xs text-neutral-500 line-clamp-1 mt-0.5 font-technical">
                    {stg.tagline}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. EXPLORE THE VALUE CHAIN (SIGNATURE EDITORIAL PRESENTATION) */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-28 bg-white border-y border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-10 sm:space-y-16">
          
          <div className="max-w-3xl space-y-3 sm:space-y-4 text-center md:text-left flex flex-col items-center md:items-start">
            <div className="flex justify-center md:justify-start">
              <Badge variant="green">Interactive Exploration</Badge>
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 leading-snug sm:leading-tight font-sans">
              Explore the connected stages of development.
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-neutral-600 leading-relaxed font-normal max-w-2xl md:max-w-none">
              The journey from a scientific idea to a manufactured product involves multiple stages, specialist expertise, and rigorous development work. Explore the stages below to understand their role and how they connect.
            </p>
          </div>

          {/* Active Stage Detailed Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start bg-[#FBFBFB] rounded-2xl sm:rounded-4xl border border-neutral-200/90 p-6 sm:p-8 md:p-12 shadow-xs sm:shadow-sm">
            
            {/* Left Column: Scope, Activities, Deliverables (Cols 1-7) */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
              <div>
                <span className="text-xs font-bold font-technical text-[#1E5F2F] uppercase tracking-wider">
                  Stage {activeStage.number}
                </span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-neutral-900 mt-1 font-sans">
                  {activeStage.title}
                </h3>
                <p className="text-base sm:text-lg text-[#1E5F2F] font-medium mt-1">
                  {activeStage.tagline}
                </p>
                <p className="text-neutral-600 leading-relaxed text-sm sm:text-base md:text-lg mt-3 sm:mt-4 font-normal">
                  {activeStage.overview}
                </p>
              </div>

              {/* Core Activities Grid */}
              <div className="space-y-2.5 sm:space-y-3">
                <h4 className="text-xs uppercase tracking-wider text-neutral-500 font-bold font-technical">
                  Core Scientific Activities & Workstreams
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                  {activeStage.activities.map((act, idx) => (
                    <div key={idx} className="p-3 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white border border-neutral-200 text-xs sm:text-sm font-technical text-neutral-700 flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#1E5F2F] shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deliverables Box */}
              <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200 space-y-2.5 sm:space-y-3">
                <h4 className="text-xs uppercase tracking-wider text-neutral-900 font-bold flex items-center gap-2 font-technical">
                  <FileCheck className="w-4 h-4 text-[#1E5F2F]" />
                  <span>Key Regulatory & Technical Deliverables:</span>
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-neutral-600 font-technical">
                  {activeStage.deliverables.map((deliv, dIdx) => (
                    <li key={dIdx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1E5F2F]" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Right Column: Visual and Capabilities (Cols 8-12) */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-6 text-left">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-neutral-200 shadow-xs sm:shadow-md aspect-[4/3] bg-neutral-100">
                <img
                  src={activeStage.image}
                  alt={activeStage.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 text-white text-xs font-technical">
                  <span>{activeStage.title} Environment</span>
                </div>
              </div>

              {/* Specialized Laboratory Capabilities */}
              <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200 space-y-2.5 sm:space-y-3">
                <h4 className="text-xs uppercase tracking-wider text-neutral-500 font-bold font-technical">
                  Technological Prerequisites & Platforms:
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-neutral-700 font-technical">
                  {activeStage.keyCapabilities.map((cap, cIdx) => (
                    <li key={cIdx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1E5F2F]" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>

          {/* Nuance & Boundary Notice */}
          <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#FBFBFB] border border-neutral-200 flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4 text-neutral-700 text-xs sm:text-sm text-center sm:text-left">
            <HelpCircle className="w-5 h-5 text-[#1E5F2F] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold text-neutral-900 font-sans">
                Understanding Ecosystem Variability
              </p>
              <p className="text-neutral-600 font-technical leading-relaxed">
                The journey is not identical for every programme. The stages involved and the capabilities required depend on the product, development pathway, and organisation. Some providers specialise deeply in chemical synthesis, while others focus on sterile formulations or analytical method validation.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. INDIA'S PLACE IN THE ECOSYSTEM */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-28 px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-10 sm:mb-14 md:mb-16 space-y-3 sm:space-y-4 text-center md:text-left flex flex-col items-center md:items-start">
          <div className="flex justify-center md:justify-start">
            <Badge variant="green">Global Value Chain</Badge>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 leading-snug sm:leading-tight font-sans">
            India's role in the global pharmaceutical value chain.
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-neutral-600 leading-relaxed font-normal max-w-2xl md:max-w-none">
            India's CRDMO ecosystem is part of a wider global network supporting pharmaceutical research, development, and manufacturing. Understanding its opportunities and constraints requires a clear view of capabilities, talent, infrastructure, regulation, investment, and supply-chain conditions.
          </p>
        </div>

        {/* Structural Attributes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          
          <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/90 shadow-xs sm:shadow-sm space-y-3 sm:space-y-4 text-center md:text-left items-center md:items-start flex flex-col">
            <span className="text-xs uppercase tracking-wider font-bold text-[#1E5F2F] font-technical">
              Scientific Depth
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-neutral-900 font-sans">
              Advanced Chemical & Analytical Talent
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-technical">
              India produces a substantial volume of chemical, biological, and pharmaceutical postgraduates, supporting research in complex small molecules, peptides, biocatalysis, and formulation development.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/90 shadow-xs sm:shadow-sm space-y-3 sm:space-y-4 text-center md:text-left items-center md:items-start flex flex-col">
            <span className="text-xs uppercase tracking-wider font-bold text-[#1E5F2F] font-technical">
              Compliance Maturity
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-neutral-900 font-sans">
              Global Regulatory Inspection Track Record
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-technical">
              Facilities across the ecosystem routinely undergo rigorous audits by health authorities worldwide, including the US FDA, EMA, WHO, and PMDA, validating international cGMP compliance.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/90 shadow-xs sm:shadow-sm space-y-3 sm:space-y-4 text-center md:text-left items-center md:items-start flex flex-col">
            <span className="text-xs uppercase tracking-wider font-bold text-[#1E5F2F] font-technical">
              Development Agility
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-neutral-900 font-sans">
              Speed & Scale from Discovery to Commercialization
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-technical">
              Integrated infrastructure allows biotechnology sponsors to compress preclinical timelines and transition from gram-scale process chemistry to multi-ton commercial supplies efficiently.
            </p>
          </div>

        </div>
      </section>

      {/* 4. RELATED RESOURCES (CONNECT WITH INSIGHTS) */}
      <section className="py-12 sm:py-16 px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-neutral-200/80">
        <div className="p-6 sm:p-8 md:p-12 rounded-2xl sm:rounded-4xl bg-[#FBFBFB] border border-neutral-200 flex flex-col md:flex-row items-center md:items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-2 max-w-2xl flex flex-col items-center md:items-start">
            <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 font-sans">
              Go deeper into the evidence.
            </h3>
            <p className="text-neutral-600 text-xs sm:text-sm md:text-base font-technical">
              Explore approved reports, publications, policy resources, and sector explainers related to India's CRDMO ecosystem.
            </p>
          </div>

          <Link
            to="/insights"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3.5 rounded-lg text-xs sm:text-sm font-semibold bg-[#0D1117] text-white hover:bg-[#1E5F2F] shadow-xs sm:shadow-sm transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F]"
          >
            <span>Browse All Insights</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
};
