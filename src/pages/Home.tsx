import React, { useState, useEffect } from 'react';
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
  Globe2,
  Scan,
  X,
  Play,
  Pause,
  SlidersHorizontal
} from 'lucide-react';
import { DnaWatermark } from '../components/DnaWatermark';
import { HeroPixelCanvas } from '../components/HeroPixelCanvas';
import { PRIORITIES, INSIGHTS_RESOURCES } from '../data/content';

interface HeroHotspot {
  id: string;
  x: string;
  y: string;
  title: string;
  detail: string;
  tag: string;
}

interface HeroStage {
  id: string;
  num: string;
  title: string;
  tagline: string;
  short: string;
  image: string;
  focus: string;
  capabilities: string[];
  metricValue: string;
  metricLabel: string;
  complianceStandard: string;
  regulatorySummary: string;
  hotspots: HeroHotspot[];
}

// Authentic brand imagery and verified scientific workflows
const HERO_STAGES: HeroStage[] = [
  {
    id: 'discovery',
    num: '01',
    title: 'Research & Discovery',
    tagline: 'From biological target to validated therapeutic lead',
    short: 'Target identification, medicinal chemistry, computational biology, and high-throughput screening assays.',
    image: '/brand-images/brand-img-3.jpg',
    focus: 'Medicinal Chemistry · Lead Optimization',
    capabilities: ['Target Biology Assays', 'AI Molecular Docking', 'Hit-to-Lead Optimization', 'DMPK & ADME Profiling'],
    metricValue: '99.4%',
    metricLabel: 'Screening Reproducibility',
    complianceStandard: 'GLP Standardized Protocols',
    regulatorySummary: 'Comprehensive preclinical dossiers formatted for international IND filings under ICH guidelines.',
    hotspots: [
      {
        id: 'h1',
        x: '38%',
        y: '36%',
        title: 'Assay Screening Suite',
        detail: 'Cell-based kinetic assays & microplate fluorescence affinity quantification',
        tag: 'In-Vitro Screening'
      },
      {
        id: 'h2',
        x: '68%',
        y: '56%',
        title: 'Analytical Spectrometry',
        detail: 'High-resolution LC-MS/MS verification of novel synthetic lead molecules',
        tag: 'Lead Chemistry'
      }
    ]
  },
  {
    id: 'development',
    num: '02',
    title: 'Development',
    tagline: 'Translating molecules into stable, compliant drug products',
    short: 'Pre-formulation, process chemistry route scouting, and analytical method validation for Phase I-III batches.',
    image: '/brand-images/brand-img-1.jpg',
    focus: 'Formulation Science · Phase I-III Batches',
    capabilities: ['Process Route Scouting', 'Solid-State Polymorphs', 'ICH Climatic Stability', 'Sterile Pilot CTM Batches'],
    metricValue: '100%',
    metricLabel: 'Batch Integrity Rate',
    complianceStandard: 'ICH Q1A–Q6A Quality Regimes',
    regulatorySummary: 'Validated Chemistry, Manufacturing & Controls (CMC) dossiers prepared for multi-jurisdiction review.',
    hotspots: [
      {
        id: 'h3',
        x: '34%',
        y: '40%',
        title: 'Aseptic Formulation Line',
        detail: 'ISO Class 5 isolator barrier systems ensuring sterile trial drug integrity',
        tag: 'Formulation Suite'
      },
      {
        id: 'h4',
        x: '72%',
        y: '48%',
        title: 'Process Analytics Station',
        detail: 'Preparative chromatography and real-time process analytical technology (PAT)',
        tag: 'Method Controls'
      }
    ]
  },
  {
    id: 'manufacturing',
    num: '03',
    title: 'Commercial Manufacturing',
    tagline: 'High-volume, global cGMP production supplying international health authorities',
    short: 'Commercial API scale-up, finished dosage sterile fill-finish, and continuous global cGMP release.',
    image: '/brand-images/brand-img-15.jpg',
    focus: 'Continuous Verification · cGMP Quality',
    capabilities: ['Multi-ton API Reactors', 'HPAPI Isolator Containment', 'Aseptic Vial Filling', 'Cold-Chain Serialisation'],
    metricValue: '100%',
    metricLabel: 'Global Inspection Track Record',
    complianceStandard: 'US FDA, EMA, PMDA Inspected',
    regulatorySummary: 'Continuous process verification and serialised packaging for worldwide patient distribution.',
    hotspots: [
      {
        id: 'h5',
        x: '28%',
        y: '42%',
        title: 'Commercial Reactor Train',
        detail: 'Distributed Control System (DCS) automated multi-ton API synthesis reactors',
        tag: 'cGMP Synthesis'
      },
      {
        id: 'h6',
        x: '64%',
        y: '54%',
        title: 'Quality Release Verification',
        detail: 'Batch release certifying global pharmacopeia compliance (USP/Ph. Eur./IP)',
        tag: 'Release Clearance'
      }
    ]
  }
];

export const Home: React.FC = () => {
  const [activeHeroStage, setActiveHeroStage] = useState<HeroStage>(HERO_STAGES[0]);
  const [activeHotspot, setActiveHotspot] = useState<HeroHotspot | null>(null);
  const [viewMode, setViewMode] = useState<'workstream' | 'compliance'>('workstream');
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  // Auto-progress pipeline with pause on hover/interaction
  useEffect(() => {
    if (isAutoplayPaused || activeHotspot !== null) return;

    const interval = 80; // update every 80ms
    const step = (interval / 7000) * 100; // 7 seconds per stage

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveHeroStage((curr) => {
            const nextIdx = (HERO_STAGES.findIndex((s) => s.id === curr.id) + 1) % HERO_STAGES.length;
            return HERO_STAGES[nextIdx];
          });
          return 0;
        }
        return prev + step;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [isAutoplayPaused, activeHotspot]);

  const handleStageSelect = (stage: HeroStage) => {
    setActiveHeroStage(stage);
    setActiveHotspot(null);
    setProgress(0);
  };

  return (
    <div className="pt-16 sm:pt-20 md:pt-24 pb-16 md:pb-20">
      
      {/* 1. HERO SECTION: Full-Viewport Focused Hero with Expanded Height */}
      <section 
        className="relative px-5 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] lg:min-h-[calc(100vh-6rem)] flex flex-col justify-center overflow-hidden bg-grid-subtle"
        onMouseEnter={() => setIsAutoplayPaused(true)}
        onMouseLeave={() => setIsAutoplayPaused(false)}
      >
        {/* Subtle Cursor-Reactive Pixel Color Reveal Overlay (behind content) */}
        <HeroPixelCanvas />

        <div className="max-w-7xl mx-auto w-full relative z-10 my-auto">
          
          {/* Main Grid: Left Column & Single Large Hero Showcase Container, matching wireframe scale & proportion */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
            
            {/* Left Column: Authoritative Editorial Typography, Mobile-Centered & Desktop Left-Aligned */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-5 lg:space-y-6 pt-0 text-center lg:text-left flex flex-col items-center lg:items-start">

              {/* Experiential Synchronized Live Value Chain Status Pill */}
              <motion.div
                key={activeHeroStage.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-100/90 border border-neutral-200/80 text-[11px] font-technical text-neutral-700 shadow-2xs backdrop-blur-sm"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1E5F2F] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1E5F2F]"></span>
                </span>
                <span className="font-semibold text-neutral-900">CRDMO Value Chain</span>
                <span className="text-neutral-300">|</span>
                <span className="text-neutral-600">Stage {activeHeroStage.num}: {activeHeroStage.title}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-neutral-900 leading-[1.12] sm:leading-[1.08] lg:leading-[1.06] max-w-sm sm:max-w-md lg:max-w-none mx-auto lg:mx-0 font-sans"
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

              {/* Experiential Interactive Telemetry HUD Grid */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2 }}
                className="grid grid-cols-3 gap-3 py-3 w-full max-w-md border-y border-neutral-200/80 font-technical text-left"
              >
                <div>
                  <div className="text-lg sm:text-xl font-bold text-neutral-900">15+</div>
                  <div className="text-[10px] text-neutral-500 uppercase tracking-wider">Premier CRDMOs</div>
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-bold text-[#1E5F2F]">100%</div>
                  <div className="text-[10px] text-neutral-500 uppercase tracking-wider">cGMP Audit Record</div>
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-bold text-[#F26522]">End-to-End</div>
                  <div className="text-[10px] text-neutral-500 uppercase tracking-wider">Discovery to API</div>
                </div>
              </motion.div>

              {/* Action Buttons: Side-by-side as shown in wireframe */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-3.5 pt-1 w-full sm:w-auto"
              >
                <Link
                  to="/ecosystem"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 rounded-lg text-xs sm:text-sm font-semibold bg-[#0D1117] text-white hover:bg-[#1E5F2F] shadow-xs sm:shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] group"
                >
                  <span>Explore CRDMO Ecosystem</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/about"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 rounded-lg text-xs sm:text-sm font-semibold bg-white text-neutral-800 hover:bg-neutral-50 hover:text-neutral-900 border border-neutral-300 shadow-xs sm:shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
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

            {/* Right Column: Single Large Hero Showcase Container (Matching Wireframe Scale & Proportion) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 w-full mt-2 sm:mt-0"
            >
              {/* Primary Interactive Stage Display Card - Expanded commanding height to fill viewport */}
              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl lg:rounded-3xl bg-neutral-950 border border-neutral-200/90 shadow-2xl group flex flex-col justify-between aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[510px] xl:h-[550px] 2xl:h-[590px]">
                
                {/* Visual Canvas with Smooth Crossfade */}
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeHeroStage.id}
                      src={activeHeroStage.image}
                      alt={activeHeroStage.title}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                    />
                  </AnimatePresence>
                  
                  {/* Subtle dark gradient overlay for text readability & HUD contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/30" />
                </div>
                
                {/* Interactive Telemetry Hotspots over the Facility Image */}
                {viewMode === 'workstream' && activeHeroStage.hotspots.map((h) => {
                  const isSelected = activeHotspot?.id === h.id;
                  return (
                    <div
                      key={h.id}
                      style={{ left: h.x, top: h.y }}
                      className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                    >
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveHotspot(isSelected ? null : h);
                        }}
                        onMouseEnter={() => setActiveHotspot(h)}
                        className="relative group/pin p-2 focus:outline-none"
                        aria-label={`Inspect ${h.title}`}
                      >
                        {/* Pulsing radar ring */}
                        <span className="absolute inset-0 m-auto w-6 h-6 rounded-full bg-[#72B164]/40 animate-ping pointer-events-none" />
                        {/* Outer glowing beacon */}
                        <span className={`relative flex items-center justify-center w-6 h-6 rounded-full bg-black/75 border shadow-xl text-white backdrop-blur-md transition-all ${
                          isSelected ? 'border-[#72B164] scale-125 ring-2 ring-[#72B164]/50' : 'border-white/70 group-hover/pin:scale-125'
                        }`}>
                          <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-[#72B164]' : 'bg-white'}`} />
                        </span>
                      </button>
                    </div>
                  );
                })}

                {/* Floating Hotspot Inspection Card Tooltip */}
                <AnimatePresence>
                  {activeHotspot && viewMode === 'workstream' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.97 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        left: activeHotspot.x,
                        top: parseInt(activeHotspot.y) > 48 ? 'auto' : `calc(${activeHotspot.y} + 18px)`,
                        bottom: parseInt(activeHotspot.y) > 48 ? `calc(100% - ${activeHotspot.y} + 18px)` : 'auto'
                      }}
                      className="absolute z-30 -translate-x-1/2 max-w-[220px] sm:max-w-[250px] p-3 rounded-xl bg-neutral-950/95 text-white backdrop-blur-xl border border-white/20 shadow-2xl pointer-events-auto"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#72B164] font-technical">
                          {activeHotspot.tag}
                        </span>
                        <button
                          onClick={() => setActiveHotspot(null)}
                          className="text-neutral-400 hover:text-white p-0.5"
                          aria-label="Close inspection"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <h5 className="text-xs font-bold text-white font-sans">{activeHotspot.title}</h5>
                      <p className="text-[11px] text-neutral-300 font-technical leading-relaxed mt-1">
                        {activeHotspot.detail}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Top Control Bar: Stage Label & Interactive View Lens Switcher */}
                <div className="relative z-10 p-4 sm:p-5 lg:p-6 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] sm:text-[11px] font-bold font-technical uppercase tracking-wider text-[#72B164] bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10 flex items-center gap-1.5 shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#72B164] animate-pulse" />
                      Stage {activeHeroStage.num}
                    </span>
                    <span className="hidden sm:inline-block text-[10px] sm:text-[11px] font-technical text-neutral-200 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10 shadow-sm">
                      {activeHeroStage.focus}
                    </span>
                  </div>

                  {/* Interactive View Lens Switcher & Autoplay Toggle */}
                  <div className="flex items-center gap-1 bg-black/70 backdrop-blur-md p-1 rounded-lg border border-white/15 shadow-md">
                    <button
                      onClick={() => {
                        setViewMode('workstream');
                        setActiveHotspot(null);
                      }}
                      className={`px-2 py-1 rounded-md text-[10px] sm:text-[11px] font-technical tracking-tight transition-all flex items-center gap-1.5 ${
                        viewMode === 'workstream'
                          ? 'bg-white/20 text-white font-semibold shadow-xs'
                          : 'text-neutral-400 hover:text-white'
                      }`}
                      title="Inspect laboratory workstreams & telemetry hotspots"
                    >
                      <Scan className="w-3 h-3 text-[#72B164]" />
                      <span>Inspect Workstream</span>
                    </button>
                    <button
                      onClick={() => {
                        setViewMode('compliance');
                        setActiveHotspot(null);
                      }}
                      className={`px-2 py-1 rounded-md text-[10px] sm:text-[11px] font-technical tracking-tight transition-all flex items-center gap-1.5 ${
                        viewMode === 'compliance'
                          ? 'bg-white/20 text-white font-semibold shadow-xs'
                          : 'text-neutral-400 hover:text-white'
                      }`}
                      title="View global health agency compliance telemetry"
                    >
                      <ShieldCheck className="w-3 h-3 text-[#F26522]" />
                      <span>Quality Standards</span>
                    </button>
                    <button
                      onClick={() => setIsAutoplayPaused((p) => !p)}
                      className="p-1 text-neutral-400 hover:text-white transition-colors"
                      title={isAutoplayPaused ? 'Resume pipeline cycle' : 'Pause pipeline cycle'}
                      aria-label={isAutoplayPaused ? 'Resume pipeline cycle' : 'Pause pipeline cycle'}
                    >
                      {isAutoplayPaused ? <Play className="w-3 h-3 text-neutral-200" /> : <Pause className="w-3 h-3 text-neutral-200" />}
                    </button>
                  </div>
                </div>

                {/* Overlaid Bottom Content & Integrated Stage Switcher Bar */}
                <div className="relative z-10 p-4 sm:p-5 lg:p-6 space-y-3 sm:space-y-4 text-white text-left">
                  
                  {/* Mode A: Scientific Workstream & Interactive Capabilities */}
                  {viewMode === 'workstream' ? (
                    <motion.div
                      key={`workstream-${activeHeroStage.id}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-2 max-w-xl"
                    >
                      <div>
                        <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-white font-sans">
                          {activeHeroStage.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-neutral-300 line-clamp-2 font-technical leading-relaxed mt-0.5">
                          {activeHeroStage.short}
                        </p>
                      </div>

                      {/* Interactive Capabilities Chips */}
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        {activeHeroStage.capabilities.map((cap) => (
                          <span
                            key={cap}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-technical bg-white/10 hover:bg-white/20 text-neutral-200 border border-white/10 transition-colors cursor-default"
                          >
                            <span className="w-1 h-1 rounded-full bg-[#72B164]" />
                            <span>{cap}</span>
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    /* Mode B: Global Standards & Regulatory Telemetry */
                    <motion.div
                      key={`compliance-${activeHeroStage.id}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-black/60 backdrop-blur-md border border-white/15 space-y-2 max-w-xl text-left"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-[#F26522]" />
                          <span className="text-xs font-bold text-white font-sans">{activeHeroStage.complianceStandard}</span>
                        </div>
                        <span className="text-[10px] font-technical uppercase text-[#72B164] bg-[#1E5F2F]/20 px-2 py-0.5 rounded border border-[#1E5F2F]/40">
                          {activeHeroStage.metricValue} {activeHeroStage.metricLabel}
                        </span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-neutral-200 font-technical leading-relaxed">
                        {activeHeroStage.regulatorySummary}
                      </p>
                    </motion.div>
                  )}

                  {/* Interactive Stage Switcher Bar with Auto-Cycle Progress Indicator */}
                  <div className="p-1 sm:p-1.5 bg-neutral-950/85 backdrop-blur-md rounded-xl sm:rounded-2xl border border-white/10 flex items-center justify-between gap-1 sm:gap-1.5 shadow-xl">
                    {HERO_STAGES.map((stg) => {
                      const isActive = activeHeroStage.id === stg.id;
                      return (
                        <button
                          key={stg.id}
                          onClick={() => handleStageSelect(stg)}
                          className={`relative flex-1 py-2 sm:py-2.5 px-2 sm:px-3 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-semibold tracking-tight transition-all text-center overflow-hidden ${
                            isActive
                              ? 'bg-white text-neutral-950 shadow-md font-bold'
                              : 'text-neutral-200 hover:text-white bg-white/5 hover:bg-white/10'
                          }`}
                        >
                          {/* Active stage progress line indicator */}
                          {isActive && (
                            <motion.div
                              className="absolute bottom-0 left-0 h-0.5 bg-[#1E5F2F]"
                              style={{ width: `${progress}%` }}
                              transition={{ ease: 'linear' }}
                            />
                          )}
                          <span className="truncate block">
                            <span className={`${isActive ? 'opacity-60 text-neutral-600' : 'text-neutral-400'} mr-1 sm:mr-1.5`}>{stg.num}</span>
                            {stg.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. WHY IPSO EXISTS (INSTITUTIONAL PURPOSE & INTERACTIVE COMPARISON) */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-28 bg-white border-y border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          
          <div className="max-w-5xl mb-10 sm:mb-14 md:mb-16 space-y-3 sm:space-y-4 text-center md:text-left flex flex-col items-center md:items-start">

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
