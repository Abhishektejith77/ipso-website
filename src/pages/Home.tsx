import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  ArrowUpRight, 
  ShieldCheck, 
  FileText, 
  ExternalLink,
  ChevronRight,
  Microscope,
  Award,
  Users,
  Globe2,
  Building2,
  MapPin,
  Sparkles
} from 'lucide-react';
import { HeroPixelCanvas } from '../components/HeroPixelCanvas';
import { 
  BRAND_INFO, 
  HERO_CONTENT, 
  FOUNDING_MEMBERS, 
  FOCUS_AREAS, 
  NEWS_UPDATES 
} from '../data/content';

interface HeroStage {
  id: string;
  num: string;
  title: string;
  tagline: string;
  short: string;
  image: string;
  focus: string;
  capabilities: string[];
}

const HERO_STAGES: HeroStage[] = [
  {
    id: 'discovery',
    num: '01',
    title: 'Research & Discovery',
    tagline: 'From biological target to validated therapeutic lead',
    short: 'Target identification, medicinal chemistry, computational biology, and high-throughput screening assays.',
    image: '/brand-images/brand-img-3.jpg',
    focus: 'Medicinal Chemistry · Lead Optimization',
    capabilities: ['Target Biology Assays', 'AI Molecular Docking', 'Hit-to-Lead Screening', 'DMPK & ADME Profiling']
  },
  {
    id: 'development',
    num: '02',
    title: 'Development',
    tagline: 'Translating molecules into stable, compliant drug products',
    short: 'Pre-formulation, process chemistry route scouting, and analytical method validation for Phase I-III batches.',
    image: '/brand-images/brand-img-1.jpg',
    focus: 'Formulation Science · Phase I-III Batches',
    capabilities: ['Process Route Scouting', 'Solid-State Polymorphs', 'ICH Climatic Stability', 'Sterile Pilot CTM Batches']
  },
  {
    id: 'manufacturing',
    num: '03',
    title: 'Commercial Manufacturing',
    tagline: 'High-volume, global cGMP production supplying international health authorities',
    short: 'Commercial API scale-up, finished dosage sterile fill-finish, and continuous global cGMP release.',
    image: '/brand-images/brand-img-15.jpg',
    focus: 'Continuous Verification · cGMP Quality',
    capabilities: ['Multi-ton API Reactors', 'HPAPI Isolator Containment', 'Aseptic Vial Filling', 'Cold-Chain Serialisation']
  }
];

export const Home: React.FC = () => {
  const [activeHeroStage, setActiveHeroStage] = useState<HeroStage>(HERO_STAGES[0]);
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  // Auto-progress pipeline with pause on hover
  useEffect(() => {
    if (isAutoplayPaused) return;

    const interval = 80;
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
  }, [isAutoplayPaused]);

  const handleStageSelect = (stage: HeroStage) => {
    setActiveHeroStage(stage);
    setProgress(0);
  };

  return (
    <div className="pt-16 sm:pt-20 md:pt-24 pb-16 md:pb-20">
      
      {/* 1. HERO SECTION: Full-Viewport Focused Hero matching wireframe scale */}
      <section 
        className="relative px-5 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] lg:min-h-[calc(100vh-6rem)] flex flex-col justify-center overflow-hidden bg-grid-subtle"
        onMouseEnter={() => setIsAutoplayPaused(true)}
        onMouseLeave={() => setIsAutoplayPaused(false)}
      >
        {/* Subtle Cursor-Reactive Pixel Color Reveal Overlay (behind content) */}
        <HeroPixelCanvas />

        <div className="max-w-7xl mx-auto w-full relative z-10 my-auto">
          
          {/* Main Grid: Left Column & Single Large Hero Showcase Container */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
            
            {/* Left Column: Authoritative Editorial Typography */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-5 lg:space-y-6 pt-0 text-center lg:text-left flex flex-col items-center lg:items-start">

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-neutral-900 leading-[1.12] sm:leading-[1.08] lg:leading-[1.06] max-w-sm sm:max-w-md lg:max-w-none mx-auto lg:mx-0 font-sans"
              >
                {HERO_CONTENT.headline}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm sm:text-base md:text-lg text-neutral-800 font-medium leading-relaxed max-w-md sm:max-w-lg lg:max-w-none mx-auto lg:mx-0 font-sans"
              >
                {HERO_CONTENT.subline}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal max-w-md sm:max-w-lg lg:max-w-none mx-auto lg:mx-0 font-technical"
              >
                {HERO_CONTENT.introParagraph}
              </motion.p>

              {/* Action Buttons: Side-by-side as shown in wireframe */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-3.5 pt-2 w-full sm:w-auto"
              >
                <Link
                  to={HERO_CONTENT.buttons.primaryLink}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 rounded-lg text-xs sm:text-sm font-semibold bg-[#0D1117] text-white hover:bg-[#1E5F2F] shadow-xs sm:shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] group"
                >
                  <span>{HERO_CONTENT.buttons.primary}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to={HERO_CONTENT.buttons.secondaryLink}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 rounded-lg text-xs sm:text-sm font-semibold bg-white text-neutral-800 hover:bg-neutral-50 hover:text-neutral-900 border border-neutral-300 shadow-xs sm:shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
                >
                  <span>{HERO_CONTENT.buttons.secondary}</span>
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
              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl lg:rounded-3xl bg-neutral-950 border border-neutral-200/90 shadow-2xl group flex flex-col justify-end aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[510px] xl:h-[550px] 2xl:h-[590px]">
                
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
                  
                  {/* Subtle dark gradient overlay for text readability & contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
                </div>

                {/* Overlaid Bottom Content & Integrated Stage Switcher Bar */}
                <div className="relative z-10 p-5 sm:p-6 lg:p-7 space-y-3 sm:space-y-4 text-white text-left">
                  <div className="space-y-1.5 sm:space-y-2 max-w-xl">
                    <h3 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold tracking-tight text-white font-sans">
                      {activeHeroStage.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-300 line-clamp-2 font-technical leading-relaxed">
                      {activeHeroStage.short}
                    </p>
                  </div>

                  {/* Capabilities Chips */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                    {activeHeroStage.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-technical bg-white/10 text-neutral-200 border border-white/10"
                      >
                        <span className="w-1 h-1 rounded-full bg-[#72B164]" />
                        <span>{cap}</span>
                      </span>
                    ))}
                  </div>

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

      {/* 2. FOCUS AREAS: The Five Pillars as Cards */}
      <section id="focus-areas" className="py-16 sm:py-20 md:py-24 bg-white border-y border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-12 sm:mb-16 text-center md:text-left space-y-3">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 font-sans">
              Our Focus Areas
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-neutral-600 font-technical leading-relaxed">
              IPSO’s five areas of work — driving policy, competitiveness, talent, infrastructure, and international trust across India’s CRDMO capability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {FOCUS_AREAS.map((pillar, idx) => (
              <div 
                key={pillar.id}
                className="p-6 sm:p-7 rounded-2xl bg-[#FBFBFB] border border-neutral-200/90 hover:border-[#1E5F2F]/40 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold font-technical text-[#1E5F2F] tracking-wider uppercase">
                      Pillar 0{idx + 1}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#1E5F2F]/30 group-hover:bg-[#1E5F2F] transition-colors" />
                  </div>

                  <h3 className="text-xl font-bold text-neutral-900 font-sans group-hover:text-[#1E5F2F] transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-600 font-technical leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-neutral-200/70 flex items-center justify-between">
                  <Link 
                    to="/focus-areas" 
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors"
                  >
                    <span>View Initiatives</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}

            {/* Quick Link Card to Policy Work */}
            <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-[#0D1117] to-neutral-900 text-white border border-neutral-800 shadow-md flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-xs font-bold font-technical text-[#72B164] tracking-wider uppercase">
                  Policy Engagements
                </span>
                <h3 className="text-xl font-bold font-sans">
                  Pragmatic proposals for sector growth.
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 font-technical leading-relaxed">
                  Translating operating experience into active inter-ministerial representations on precious metals, sanitary imports, and load-based environmental consents.
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10">
                <Link
                  to="/insights"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-[#72B164] transition-colors"
                >
                  <span>Explore Policy Representations</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. FOUNDING MEMBERS: Logo Strip of all 11 Member Companies */}
      <section className="py-16 sm:py-20 md:py-24 bg-[#FBFBFB] border-b border-neutral-200/90">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-12 sm:mb-16 text-center md:text-left space-y-3">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 font-sans">
              Founding Member Companies
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-neutral-600 font-technical leading-relaxed">
              IPSO was founded by eleven of India’s leading CRDMO companies and launched at BioAsia 2025 in Hyderabad to give the country’s capability a collective voice.
            </p>
          </div>

          {/* 11 Member Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {FOUNDING_MEMBERS.map((member) => (
              <a
                key={member.id}
                href={member.website}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-xl sm:rounded-2xl bg-white border border-neutral-200/90 hover:border-[#1E5F2F]/40 shadow-2xs hover:shadow-sm transition-all duration-200 flex flex-col justify-between group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#1E5F2F] font-technical">
                      Founding Member
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#1E5F2F] transition-colors" />
                  </div>
                  
                  <h4 className="text-base font-bold text-neutral-900 font-sans group-hover:text-[#1E5F2F] transition-colors">
                    {member.name}
                  </h4>

                  <p className="text-xs text-neutral-600 font-technical leading-relaxed line-clamp-2">
                    {member.description}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-neutral-100 flex items-center gap-1.5 text-[11px] text-neutral-500 font-technical">
                  <MapPin className="w-3 h-3 text-[#F26522] shrink-0" />
                  <span className="truncate">{member.headquarters}</span>
                </div>
              </a>
            ))}

            {/* Become a Member Invitation Card */}
            <div className="p-5 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#1E5F2F]/5 via-transparent to-[#F26522]/5 border border-dashed border-[#1E5F2F]/30 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#F26522] font-technical">
                  Join the Alliance
                </span>
                <h4 className="text-base font-bold text-neutral-900 font-sans">
                  Shape the Operating Environment Together
                </h4>
                <p className="text-xs text-neutral-600 font-technical leading-relaxed">
                  Open to organizations working in the CRDMO sector across Core and Associate categories.
                </p>
              </div>

              <div className="pt-3 mt-3">
                <Link
                  to="/membership"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E5F2F] hover:text-neutral-900 transition-colors"
                >
                  <span>Explore Membership</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. THE FLAGSHIP REPORT: BCG x IPSO White Paper Banner */}
      <section className="py-14 sm:py-18 md:py-20 px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-neutral-900 text-white p-7 sm:p-10 md:p-14 border border-neutral-800 shadow-xl">
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-[420px] h-[420px] bg-gradient-to-bl from-[#1E5F2F]/30 via-[#72B164]/10 to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-gradient-to-tr from-[#F26522]/20 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-3 sm:space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#72B164] font-technical">
                Flagship Research & Strategy Report
              </span>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white font-sans">
                Unleashing the Tiger: The Indian CRDMO Sector
              </h2>

              <p className="text-xs sm:text-sm md:text-base text-neutral-300 font-technical leading-relaxed max-w-2xl">
                Produced in partnership with the Boston Consulting Group (BCG), this definitive white paper projects the Indian CRDMO industry has the potential to grow from around USD 3–3.5 billion today to <strong className="text-white font-semibold">USD 22–25 billion by 2035</strong> (~15% CAGR), positioning India as an indispensable global engine in pharmaceutical research and manufacturing.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-neutral-400 font-technical">
                <div>Source: BCG × IPSO Report (BioAsia 2025)</div>
                <div>·</div>
                <div>Authoritative Market Baseline</div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <Link
                to="/insights"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-xs sm:text-sm font-semibold bg-[#1E5F2F] text-white hover:bg-[#72B164] transition-colors shadow-sm text-center"
              >
                <span>Read & Download White Paper</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-xs sm:text-sm font-semibold bg-white/10 text-white hover:bg-white/20 border border-white/15 transition-colors text-center"
              >
                <span>About the CRDMO Ecosystem</span>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* 5. LATEST UPDATES: Newest Entries from News & Updates */}
      <section className="py-12 sm:py-16 md:py-20 bg-white border-t border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
                Latest News & Updates
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 font-technical">
                Official announcements, sector milestones, and policy engagements
              </p>
            </div>

            <Link
              to="/insights"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1E5F2F] hover:text-neutral-900 transition-colors"
            >
              <span>View All Insights & Media</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {NEWS_UPDATES.map((item) => (
              <div
                key={item.id}
                className="p-6 sm:p-7 rounded-2xl bg-[#FBFBFB] border border-neutral-200/90 shadow-2xs hover:shadow-xs hover:border-[#1E5F2F]/30 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-technical text-neutral-500">
                    <span className="font-semibold text-[#1E5F2F]">{item.source}</span>
                    <span>{item.date}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-neutral-900 font-sans">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-600 font-technical leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-neutral-200/60">
                  <Link
                    to="/insights"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-900 hover:text-[#1E5F2F] transition-colors"
                  >
                    <span>{item.linkText || 'Read More'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. CLOSING CALL TO ACTION: Official Engagement */}
      <section className="py-12 sm:py-16 md:py-20 px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-white/95 via-[#FFF8F5]/90 to-[#FFF0EA]/85 backdrop-blur-xl p-6 sm:p-10 md:p-14 border border-white/80 shadow-[0_20px_50px_rgba(242,101,34,0.08),0_1px_3px_rgba(0,0,0,0.04)]">
          
          <div className="relative z-10 max-w-3xl space-y-4 sm:space-y-5 text-center md:text-left flex flex-col items-center md:items-start">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 font-sans">
              Connect with the IPSO Secretariat
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-neutral-600 leading-relaxed font-technical max-w-xl md:max-w-none">
              For membership, partnership, Government or media enquiries, connect with the organisation through its official channels.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 sm:gap-4 w-full sm:w-auto">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-xs sm:text-sm font-semibold bg-[#0D1117] text-white hover:bg-[#F26522] transition-colors"
              >
                <span>Contact Secretariat</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/membership"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-xs sm:text-sm font-semibold bg-white text-neutral-800 hover:bg-neutral-50 border border-neutral-300 transition-colors"
              >
                <span>Membership Details</span>
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
