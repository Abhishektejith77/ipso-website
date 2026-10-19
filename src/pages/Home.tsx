import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  ArrowUpRight, 
  ShieldCheck, 
  Layers, 
  Sparkles, 
  FileText, 
  ChevronRight,
  Microscope,
  FlaskConical,
  Factory,
  CheckCircle2,
  Activity,
  Globe2
} from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { DnaWatermark } from '../components/DnaWatermark';
import { HeroPixelCanvas } from '../components/HeroPixelCanvas';
import { PRIORITIES, INSIGHTS_RESOURCES } from '../data/content';

// Authentic brand imagery extracted directly from the IPSO Brand Guidelines slide
const HERO_STAGES = [
  {
    id: 'discovery',
    num: '01',
    title: 'Research & Discovery',
    short: 'Target identification, medicinal chemistry, and screening assays.',
    image: '/brand-images/brand-img-3.jpg', // Lab technician with specimen dish
    focus: 'Medicinal Chemistry · Lead Optimization'
  },
  {
    id: 'development',
    num: '02',
    title: 'Development',
    short: 'Pre-formulation, route scouting, and analytical method validation.',
    image: '/brand-images/brand-img-1.jpg', // Scientist taking notes in cleanroom
    focus: 'Formulation Science · Phase I-III Batches'
  },
  {
    id: 'manufacturing',
    num: '03',
    title: 'Commercial Manufacturing',
    short: 'Commercial API scale-up, sterile fill-finish, and global cGMP release.',
    image: '/brand-images/brand-img-15.jpg', // Modern pharmaceutical plant exterior
    focus: 'Continuous Verification · cGMP Quality'
  }
];

export const Home: React.FC = () => {
  const [activeHeroStage, setActiveHeroStage] = useState(HERO_STAGES[0]);

  return (
    <div className="pt-20 sm:pt-24 md:pt-32 pb-16 md:pb-20">
      
      {/* 1. HERO SECTION: Refined Editorial & Interactive Bento Layout */}
      <section className="relative px-5 sm:px-6 lg:px-8 pt-2 sm:pt-6 md:pt-8 pb-12 sm:pb-16 md:pb-28 overflow-hidden bg-grid-subtle">
        {/* Subtle Cursor-Reactive Pixel Color Reveal Overlay (behind content) */}
        <HeroPixelCanvas />

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Main Grid: 40% Left Column / 60% Right Bento Column on Desktop, TOP-ALIGNED */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left Column: Authoritative Editorial Typography, Mobile-Centered & Desktop Left-Aligned */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-5 lg:space-y-6 pt-0 text-center lg:text-left flex flex-col items-center lg:items-start">
              {/* Compact Rectangular Metadata Label */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex justify-center lg:justify-start"
              >
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[5px] text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider bg-[#1E5F2F]/10 text-[#1E5F2F] border border-[#1E5F2F]/20 font-technical text-center">
                  <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-sm bg-[#1E5F2F] shrink-0" />
                  <span>Innovative Pharmaceutical Services Organisation</span>
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 leading-[1.12] sm:leading-[1.08] lg:leading-[1.06] max-w-sm sm:max-w-md lg:max-w-none mx-auto lg:mx-0 font-sans"
              >
                One industry.{' '}
                <span className="text-neutral-900 block">
                  A shared voice.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm sm:text-base md:text-lg text-neutral-600 leading-relaxed font-normal max-w-md sm:max-w-lg lg:max-w-none mx-auto lg:mx-0"
              >
                IPSO brings a collective voice to India's CRDMO ecosystem—helping strengthen its visibility, represent shared industry priorities, and support its role in the global pharmaceutical value chain.
              </motion.p>

              {/* Action Buttons: Responsive height & compact mobile width */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2.5 sm:gap-3.5 pt-1 w-full sm:w-auto"
              >
                <Link
                  to="/ecosystem"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3.5 rounded-lg text-xs sm:text-sm font-semibold bg-[#0D1117] text-white hover:bg-[#1E5F2F] shadow-xs sm:shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F]"
                >
                  <span>Explore CRDMO Ecosystem</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/about"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3.5 rounded-lg text-xs sm:text-sm font-semibold bg-white text-neutral-800 hover:bg-neutral-50 border border-neutral-300 shadow-xs sm:shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
                >
                  <span>About IPSO</span>
                </Link>
              </motion.div>

              {/* Credential Ribbon */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="pt-4 sm:pt-5 border-t border-neutral-200/80 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-y-2 gap-x-5 text-xs text-neutral-600 font-technical text-center w-full"
              >
                <div className="flex items-center gap-1.5 font-medium text-[#1E5F2F]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>INDIAN SCIENCE. GLOBAL IMPACT.</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-neutral-400" />
                  <span>Non-commercial representative body</span>
                </div>
              </motion.div>
            </div>

            {/* Right Column: High-Craft Interactive Bento Stage (Cols 6-12) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-4 mt-2 sm:mt-0"
            >
              {/* Primary Interactive Stage Display Card */}
              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-neutral-900 border border-neutral-200/90 shadow-xl group">
                <div className="aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden relative">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeHeroStage.id}
                      src={activeHeroStage.image}
                      alt={activeHeroStage.title}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                  
                  {/* Subtle dark gradient overlay for text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  
                  {/* Overlaid Card Details */}
                  <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-5 z-10 text-white space-y-1 sm:space-y-1.5 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] sm:text-[11px] font-bold font-technical uppercase tracking-wider text-[#72B164]">
                        Stage {activeHeroStage.num}
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-technical text-neutral-300">
                        {activeHeroStage.focus}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                      {activeHeroStage.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-neutral-300 line-clamp-2 font-technical">
                      {activeHeroStage.short}
                    </p>
                  </div>
                </div>

                {/* Interactive Stage Switcher Bar */}
                <div className="p-1.5 sm:p-2 bg-neutral-950/90 backdrop-blur-md border-t border-white/10 flex items-center justify-between gap-1">
                  {HERO_STAGES.map((stg) => {
                    const isActive = activeHeroStage.id === stg.id;
                    return (
                      <button
                        key={stg.id}
                        onClick={() => setActiveHeroStage(stg)}
                        className={`flex-1 py-1.5 sm:py-2 px-1.5 sm:px-2.5 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-semibold tracking-tight transition-all text-center ${
                          isActive
                            ? 'bg-white text-neutral-950 shadow-xs'
                            : 'text-neutral-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <span className="truncate block">{stg.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sub-Bento Two-Column Grid: Authentic Brand Photography */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                
                {/* Micro Card 1: Research Depth */}
                <Link
                  to="/ecosystem"
                  className="p-3.5 sm:p-4 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/90 shadow-xs hover:border-neutral-400 transition-all flex flex-col justify-between group"
                >
                  <div className="aspect-[16/10] w-full rounded-xl sm:rounded-2xl overflow-hidden mb-2.5 sm:mb-3 bg-neutral-100">
                    <img 
                      src="/brand-images/brand-img-13.jpg" 
                      alt="IPSO Research Campus" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-bold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors flex items-center justify-between">
                      <span>Scientific Campus</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#1E5F2F]" />
                    </h4>
                    <p className="text-[10px] sm:text-[11px] text-neutral-500 font-technical mt-0.5">
                      Translational discovery & development
                    </p>
                  </div>
                </Link>

                {/* Micro Card 2: cGMP Infrastructure */}
                <Link
                  to="/about"
                  className="p-3.5 sm:p-4 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/90 shadow-xs hover:border-neutral-400 transition-all flex flex-col justify-between group"
                >
                  <div className="aspect-[16/10] w-full rounded-xl sm:rounded-2xl overflow-hidden mb-2.5 sm:mb-3 bg-neutral-100">
                    <img 
                      src="/brand-images/brand-img-5.jpg" 
                      alt="IPSO Cleanroom Standard" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-bold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors flex items-center justify-between">
                      <span>Quality & Compliance</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#1E5F2F]" />
                    </h4>
                    <p className="text-[10px] sm:text-[11px] text-neutral-500 font-technical mt-0.5">
                      Global health authority standards
                    </p>
                  </div>
                </Link>

              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. WHY IPSO EXISTS (INSTITUTIONAL PURPOSE & INTERACTIVE COMPARISON) */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-28 bg-white border-y border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          
          <div className="max-w-5xl mb-10 sm:mb-14 md:mb-16 space-y-3 sm:space-y-4 text-center md:text-left flex flex-col items-center md:items-start">
            <div className="flex justify-center md:justify-start">
              <Badge variant="green">Institutional Purpose</Badge>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-neutral-900 leading-snug sm:leading-[1.08] max-w-3xl md:max-w-none font-sans">
              Progress is stronger when the industry moves together.
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-neutral-600 leading-relaxed max-w-2xl md:max-w-4xl font-normal">
              India's CRDMO ecosystem brings together organisations working across research, development, and manufacturing. IPSO provides a platform for shared industry representation, visibility, and dialogue on priorities that affect the wider ecosystem.
            </p>
          </div>

          {/* Architectural Comparison: High-Craft Intentional Cards with Refined Hover States */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            
            {/* Card 1: The Landscape Challenge */}
            <div className="p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-[#FBFBFB] border border-neutral-200/90 hover:border-neutral-300 transition-all duration-300 flex flex-col justify-between group shadow-xs sm:shadow-sm">
              <div className="space-y-5 sm:space-y-6">
                <div className="space-y-2.5 sm:space-y-3 text-center md:text-left flex flex-col items-center md:items-start">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-500 font-technical">
                    <span className="hidden sm:inline-block w-2 h-2 rounded-full bg-neutral-400" />
                    Macro Context · Industry Reality
                  </span>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-neutral-900 leading-snug font-sans">
                    Shared conditions extend beyond any single organisation.
                  </h3>
                  <p className="text-neutral-600 leading-relaxed text-xs sm:text-sm md:text-base font-technical">
                    Individual CRDMOs operate with distinct technological niches and commercial relationships. However, critical structural factors—such as evolving health authority regulations, specialized cross-disciplinary talent pipelines, foundational infrastructure investments, and international supply resilience—cannot be resolved in silos.
                  </p>
                </div>

                {/* 3 Structured Friction Points */}
                <div className="space-y-2.5 sm:space-y-3 pt-1 sm:pt-2">
                  <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white border border-neutral-200/80 group-hover:border-neutral-300 transition-colors space-y-1 text-left">
                    <span className="text-xs font-bold text-neutral-900 block font-technical">
                      1. Regulatory Latency
                    </span>
                    <p className="text-xs text-neutral-600 leading-relaxed font-technical">
                      Fragmented dialogue with health authorities creates unpredictable timelines and compliance latency.
                    </p>
                  </div>

                  <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white border border-neutral-200/80 group-hover:border-neutral-300 transition-colors space-y-1 text-left">
                    <span className="text-xs font-bold text-neutral-900 block font-technical">
                      2. Capability & Training Gaps
                    </span>
                    <p className="text-xs text-neutral-600 leading-relaxed font-technical">
                      Advanced synthesis and biologics demand institutional talent pipelines beyond individual corporate training.
                    </p>
                  </div>

                  <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white border border-neutral-200/80 group-hover:border-neutral-300 transition-colors space-y-1 text-left">
                    <span className="text-xs font-bold text-neutral-900 block font-technical">
                      3. Global Market Visibility
                    </span>
                    <p className="text-xs text-neutral-600 leading-relaxed font-technical">
                      Individual marketing cannot establish international recognition for the full scientific breadth of India's ecosystem.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 font-technical gap-2 text-center sm:text-left">
                <span>Structural ecosystem challenge</span>
                <span className="hidden sm:inline text-neutral-400 font-medium">Without unified representation</span>
              </div>
            </div>

            {/* Card 2: IPSO's Collaborative Solution */}
            <div className="p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-white border-2 border-neutral-900/10 hover:border-[#1E5F2F]/60 transition-all duration-300 flex flex-col justify-between shadow-xs sm:shadow-sm group">
              <div className="space-y-5 sm:space-y-6">
                <div className="space-y-2.5 sm:space-y-3 text-center md:text-left flex flex-col items-center md:items-start">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5F2F] font-technical">
                    <span className="hidden sm:inline-block w-2 h-2 rounded-full bg-[#1E5F2F]" />
                    Institutional Mandate · The Shared Voice
                  </span>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-neutral-900 leading-snug font-sans">
                    A representative platform for collective progress & dialogue.
                  </h3>
                  <p className="text-neutral-600 leading-relaxed text-xs sm:text-sm md:text-base font-technical">
                    IPSO provides a credible, cohesive forum where common challenges are evaluated, discussed, and articulated with one authoritative voice. By bridging industry, academia, regulators, and international partners, IPSO elevates the stature of India's CRDMOs globally.
                  </p>
                </div>

                {/* 3 Structured Collaborative Outcomes */}
                <div className="space-y-2.5 sm:space-y-3 pt-1 sm:pt-2">
                  <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-[#FBFBFB] border border-neutral-100 group-hover:bg-[#1E5F2F]/5 group-hover:border-[#1E5F2F]/20 transition-colors space-y-1 text-left">
                    <span className="text-xs font-bold text-neutral-900 block font-technical">
                      1. Evidence-Backed Policy Dialogue
                    </span>
                    <p className="text-xs text-neutral-600 leading-relaxed font-technical">
                      Convenes structured consultations to align regulatory frameworks with modern biopharmaceutical innovation.
                    </p>
                  </div>

                  <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-[#FBFBFB] border border-neutral-100 group-hover:bg-[#1E5F2F]/5 group-hover:border-[#1E5F2F]/20 transition-colors space-y-1 text-left">
                    <span className="text-xs font-bold text-neutral-900 block font-technical">
                      2. Standards & Quality Harmonization
                    </span>
                    <p className="text-xs text-neutral-600 leading-relaxed font-technical">
                      Promotes best practices in cGMP compliance, data integrity, and international inspection readiness.
                    </p>
                  </div>

                  <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-[#FBFBFB] border border-neutral-100 group-hover:bg-[#1E5F2F]/5 group-hover:border-[#1E5F2F]/20 transition-colors space-y-1 text-left">
                    <span className="text-xs font-bold text-neutral-900 block font-technical">
                      3. Global Ecosystem Positioning
                    </span>
                    <p className="text-xs text-neutral-600 leading-relaxed font-technical">
                      Articulates the scientific maturity and reliability of India's CRDMO network to innovator biopharma worldwide.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
                <span className="text-xs font-semibold text-[#1E5F2F] font-technical">
                  Non-commercial industry body
                </span>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-neutral-900 hover:text-[#1E5F2F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-lg"
                >
                  <span>Explore Mandate & Pillars</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. UNDERSTAND THE CRDMO ECOSYSTEM (COHERENT HEADING & ANCHORED CTA) */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-28 px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* Coherent Section Heading with Aligned Action Row */}
        <div className="max-w-4xl mb-10 sm:mb-12 md:mb-16 space-y-3 sm:space-y-4 text-center md:text-left flex flex-col items-center md:items-start">
          <div className="flex justify-center md:justify-start">
            <Badge variant="green">Ecosystem Value Chain</Badge>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 leading-snug sm:leading-tight font-sans">
            From research to development to manufacturing.
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-neutral-600 leading-relaxed font-normal max-w-2xl md:max-w-none">
            Contract Research, Development and Manufacturing Organisations support pharmaceutical and biotechnology companies across parts of the journey from scientific research to product development and manufacturing. The work and capabilities vary by organisation.
          </p>

          {/* Anchored CTA Action Row */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 sm:gap-4 w-full sm:w-auto">
            <Link
              to="/ecosystem"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3.5 rounded-lg text-xs sm:text-sm font-semibold text-white bg-[#0D1117] hover:bg-[#1E5F2F] transition-colors shadow-xs sm:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F]"
            >
              <span>Explore Full Value Chain</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <span className="hidden sm:inline text-xs text-neutral-500 font-technical">
              Interactive 3-stage scientific capability breakdown
            </span>
          </div>
        </div>

        {/* 3 Numbered Value Chain Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {HERO_STAGES.map((stage) => (
            <div
              key={stage.id}
              className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/90 shadow-xs sm:shadow-sm hover:shadow-card transition-all duration-300 flex flex-col justify-between group text-center md:text-left items-center md:items-start"
            >
              <div className="space-y-4 sm:space-y-5 w-full">
                <div className="aspect-[16/11] rounded-xl sm:rounded-2xl overflow-hidden bg-neutral-100">
                  <img
                    src={stage.image}
                    alt={stage.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="space-y-1.5 sm:space-y-2">
                  <span className="text-xs font-bold font-technical text-[#1E5F2F] uppercase tracking-wider block">
                    Stage {stage.num}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors font-sans">
                    {stage.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-technical">
                    {stage.short}
                  </p>
                </div>
              </div>

              <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-neutral-100 w-full flex justify-center md:justify-start">
                <Link
                  to="/ecosystem"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors"
                >
                  <span>Learn about {stage.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* 4. SHARED INDUSTRY PRIORITIES */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-28 bg-[#F4F5F6] border-y border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-10 sm:mb-14 md:mb-16 space-y-3 sm:space-y-4 text-center md:text-left flex flex-col items-center md:items-start">
            <div className="flex justify-center md:justify-start">
              <Badge variant="green">Advocacy & Strategic Pillars</Badge>
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 font-sans">
              Shared priorities. Collective progress.
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-neutral-600 leading-relaxed font-normal max-w-2xl md:max-w-none">
              IPSO works to bring attention to issues that shape the strength and competitiveness of India's CRDMO ecosystem.
            </p>
          </div>

          {/* 4 Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {PRIORITIES.map((priority, index) => {
              const icons = [Microscope, Layers, Factory, FlaskConical];
              const IconComp = icons[index % icons.length];

              return (
                <div
                  key={priority.id}
                  className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/80 hover:border-neutral-400 shadow-xs sm:shadow-sm hover:shadow-card transition-all duration-300 flex flex-col justify-between group text-center md:text-left items-center md:items-start"
                >
                  <div className="space-y-3 sm:space-y-4 w-full">
                    <div className="w-10 h-10 rounded-xl sm:rounded-2xl bg-neutral-100 text-[#1E5F2F] flex items-center justify-center font-bold transition-transform group-hover:scale-105 mx-auto md:mx-0">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors leading-snug font-sans">
                      {priority.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-technical">
                      {priority.shortDesc}
                    </p>
                  </div>

                  <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-neutral-100 w-full flex justify-center md:justify-start">
                    <Link
                      to="/about"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-800 hover:text-[#1E5F2F] transition-colors"
                    >
                      <span>Explore priority</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 5. VERIFIED EVIDENCE & PUBLICATIONS */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-28 px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="max-w-4xl mb-10 sm:mb-12 md:mb-16 space-y-3 sm:space-y-4 text-center md:text-left flex flex-col items-center md:items-start">
          <div className="flex justify-center md:justify-start">
            <Badge variant="green">Verified Evidence</Badge>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 leading-snug sm:leading-tight font-sans">
            Evidence that moves the conversation forward.
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-neutral-600 leading-relaxed font-normal max-w-2xl md:max-w-none">
            Explore approved reports, policy submissions, sector guides, and official position updates. Each publication is verified through the IPSO Secretariat to ensure rigorous factual and scientific standards.
          </p>
        </div>

        {/* Curated Evidence Dossiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {INSIGHTS_RESOURCES.slice(0, 3).map((resource, rIdx) => {
            const refCodes = ['IPSO / REP-2024-01', 'IPSO / POL-2024-02', 'IPSO / SEC-2024-03'];
            const docImpacts = [
              'Detailed analysis of regulatory clearance timelines, compliance audits, and global inspection harmonization.',
              'Strategic framework for expanding advanced bio-process infrastructure and continuous API manufacturing.',
              'A foundational explainer detailing the distinction between discovery research, clinical formulation, and commercial scale-up.'
            ];

            return (
              <article
                key={resource.id}
                className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/90 hover:border-neutral-400 shadow-xs sm:shadow-sm hover:shadow-card hover:-translate-y-0.5 sm:hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4 sm:space-y-5 text-left">
                  {/* Top Classification Strip */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md bg-neutral-100 text-neutral-700 font-technical border border-neutral-200">
                      {resource.format}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-[#1E5F2F] font-technical">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{resource.verifiedStatus}</span>
                    </span>
                  </div>

                  {/* Reference Tag & Title */}
                  <div className="space-y-1">
                    <span className="hidden sm:block text-[11px] uppercase tracking-wider text-neutral-400 font-technical font-semibold">
                      {refCodes[rIdx]}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors leading-snug font-sans">
                      {resource.title}
                    </h3>
                  </div>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-technical">
                    {resource.summary}
                  </p>

                  {/* Evidence Context Callout */}
                  <div className="p-3 sm:p-3.5 rounded-xl sm:rounded-2xl bg-[#FBFBFB] border border-neutral-100 text-xs text-neutral-600 font-technical leading-relaxed">
                    <strong className="text-neutral-900 font-semibold block mb-0.5">
                      Stakeholder Context:
                    </strong>
                    {docImpacts[rIdx]}
                  </div>
                </div>

                {/* Footer Metadata & Action */}
                <div className="pt-4 sm:pt-5 mt-4 sm:mt-6 border-t border-neutral-100 flex items-center justify-between text-xs font-technical">
                  <div className="flex flex-col gap-0.5 max-w-[calc(100%-48px)]">
                    <span className="text-neutral-700 font-semibold truncate">{resource.publisher}</span>
                    <span className="text-neutral-400 text-[11px]">{resource.date}</span>
                  </div>

                  {/* Refined Circular Icon Button CTA (38-42px) */}
                  <Link
                    to={`/insights?id=${resource.id}`}
                    aria-label={`Read brief: ${resource.title}`}
                    className="w-9 sm:w-[42px] h-9 sm:h-[42px] rounded-full bg-neutral-100/90 text-neutral-800 hover:bg-[#1E5F2F] hover:text-white border border-neutral-200/90 hover:border-[#1E5F2F] flex items-center justify-center shrink-0 shadow-2xs hover:shadow-xs transition-all duration-200 group-hover:bg-[#1E5F2F] group-hover:text-white group-hover:border-[#1E5F2F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F]"
                  >
                    <ArrowUpRight className="w-3.5 sm:w-4 h-3.5 sm:h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Directory Link */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center md:justify-between gap-3 sm:gap-4 pt-6 border-t border-neutral-200/80 text-center sm:text-left">
          <span className="hidden sm:inline text-xs text-neutral-500 font-technical">
            All publications undergo review by the IPSO Secretariat
          </span>
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-900 hover:text-[#1E5F2F] transition-colors"
          >
            <span>Browse All Approved Insights & Publications</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 6. CLOSING CALL TO ACTION: Luminous White & Orange Glassmorphic Feature */}
      <section className="py-12 sm:py-16 md:py-20 px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-4xl bg-gradient-to-br from-white/95 via-[#FFF8F5]/90 to-[#FFF0EA]/85 backdrop-blur-xl p-6 sm:p-10 md:p-16 border border-white/80 shadow-[0_20px_50px_rgba(242,101,34,0.08),0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-300">
          
          {/* Luminous Warm Orange & Cream Ambient Highlights */}
          <div className="absolute top-0 right-0 w-[520px] h-[520px] bg-gradient-to-bl from-[#F26522]/15 via-[#F58357]/10 to-transparent rounded-full blur-2xl pointer-events-none -mr-28 -mt-28" />
          <div className="absolute bottom-0 left-0 w-[420px] h-[420px] bg-gradient-to-tr from-[#FBC8B4]/25 via-[#F58357]/10 to-transparent rounded-full blur-2xl pointer-events-none -ml-24 -mb-24" />
          
          {/* Crisp Glass Border Highlight Sheen */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
          <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-white via-white/50 to-transparent" />

          <div className="relative z-10 max-w-3xl space-y-4 sm:space-y-6 text-center md:text-left flex flex-col items-center md:items-start">
            {/* Compact Metadata Label */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-[5px] text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider bg-white/90 text-[#F26522] border border-[#F26522]/20 shadow-xs backdrop-blur-md font-technical">
              <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-sm bg-[#F26522]" />
              <span>Connect with IPSO</span>
            </div>

            <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 leading-snug sm:leading-tight font-sans">
              Be part of the conversation.
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-neutral-600 leading-relaxed font-normal max-w-xl md:max-w-none">
              For enquiries related to IPSO and India's CRDMO ecosystem, connect with the organisation through its official contact channels.
            </p>

            <div className="pt-2 sm:pt-3 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 sm:gap-4 w-full sm:w-auto">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-7 sm:py-3.5 rounded-lg text-xs sm:text-sm md:text-base font-semibold bg-[#0D1117] text-white hover:bg-[#F26522] shadow-xs sm:shadow-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]"
              >
                <span>Contact IPSO</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-7 sm:py-3.5 rounded-lg text-xs sm:text-sm md:text-base font-semibold bg-white text-neutral-800 hover:bg-neutral-50 hover:text-[#F26522] border border-neutral-300/80 shadow-2xs backdrop-blur-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]"
              >
                <span>Learn About Our Mandate</span>
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
