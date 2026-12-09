import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { 
  ArrowRight, 
  Building2, 
  ChevronRight,
  Download,
  BookOpen
} from 'lucide-react';
import { HeroPixelCanvas } from '../components/HeroPixelCanvas';
import { 
  HERO_CONTENT, 
  FOUNDING_MEMBERS, 
  FOCUS_AREAS, 
  NEWS_UPDATES,
  BCG_REPORT_URL,
  IPSO_OFFICES,
  MEMBERSHIP_CONTENT
} from '../data/content';

interface HeroStage {
  id: string;
  num: string;
  title: string;
  image: string;
  accentColor: string;
  darkAccentColor: string;
}

const HERO_STAGES: HeroStage[] = [
  {
    id: 'discovery',
    num: '01',
    title: 'Research & Discovery',
    image: '/brand-images/brand-img-3.jpg',
    accentColor: '#F26522',
    darkAccentColor: '#F58357',
  },
  {
    id: 'development',
    num: '02',
    title: 'Development',
    image: '/brand-images/brand-img-1.jpg',
    accentColor: '#F58357',
    darkAccentColor: '#FBC8B4',
  },
  {
    id: 'manufacturing',
    num: '03',
    title: 'Manufacturing',
    image: '/brand-images/brand-img-15.jpg',
    accentColor: '#1E5F2F',
    darkAccentColor: '#72B164',
  }
];

export const Home: React.FC = () => {
  const [activeHeroStage, setActiveHeroStage] = useState<HeroStage>(HERO_STAGES[0]);
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (isAutoplayPaused || shouldReduceMotion) return;

    const interval = 80;
    const step = (interval / 7000) * 100;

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
  }, [isAutoplayPaused, shouldReduceMotion]);

  const handleStageSelect = (stage: HeroStage) => {
    setActiveHeroStage(stage);
    setProgress(0);
  };

  // Semantic accent per Focus Area pillar:
  // Policy/Competitiveness/Global = Institutional Green (#1E5F2F)
  // Talent/Ecosystem = Growth & Collaboration Orange (#F26522 / #C94A0F)
  const getPillarStyle = (id: string) => {
    const isWarm = id === 'talent-capability' || id === 'ecosystem-collaboration';
    return {
      borderClass: isWarm
        ? 'border-t-[#F26522]/45 hover:border-t-[#F26522]'
        : 'border-t-[#1E5F2F]/40 hover:border-t-[#1E5F2F]',
      numClass: isWarm ? 'text-[#C94A0F]' : 'text-[#1E5F2F]',
      titleHoverClass: isWarm ? 'group-hover:text-[#C94A0F]' : 'group-hover:text-[#1E5F2F]',
      arrowHoverClass: isWarm ? 'group-hover:text-[#C94A0F]' : 'group-hover:text-[#1E5F2F]',
    };
  };

  return (
    <div className="pt-16 sm:pt-20 md:pt-24 pb-16 md:pb-20">
      
      {/* 1. HERO SECTION */}
      <section 
        className="relative px-5 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 min-h-[calc(100dvh-4rem)] sm:min-h-[calc(100dvh-5rem)] lg:min-h-[calc(100dvh-6rem)] flex flex-col justify-center overflow-hidden bg-grid-subtle"
        onMouseEnter={() => setIsAutoplayPaused(true)}
        onMouseLeave={() => setIsAutoplayPaused(false)}
        onFocus={() => setIsAutoplayPaused(true)}
        onBlur={() => setIsAutoplayPaused(false)}
      >
        <HeroPixelCanvas />

        <div className="max-w-7xl mx-auto w-full relative z-10 my-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
            
            {/* Left Column */}
            <div className="lg:col-span-5 text-left flex flex-col items-start">
              <motion.h1
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="text-[28px] sm:text-[32px] lg:text-[34px] xl:text-[38px] font-semibold tracking-[-0.02em] text-neutral-900 leading-[1.2] [text-wrap:balance] font-sans"
              >
                {HERO_CONTENT.headline}
              </motion.h1>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 text-base sm:text-[17px] text-neutral-800 font-normal leading-[1.55] max-w-[46ch] font-sans"
              >
                {HERO_CONTENT.subline}
              </motion.p>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 text-sm sm:text-[15px] text-neutral-600 leading-[1.6] font-normal max-w-[48ch] font-technical"
              >
                {HERO_CONTENT.introParagraph}
              </motion.p>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto"
              >
                <Link
                  to={HERO_CONTENT.buttons.primaryLink}
                  className="w-full sm:w-auto h-12 sm:h-11 inline-flex items-center justify-center gap-2 px-5 rounded-lg text-sm font-medium bg-[#1E5F2F] text-white hover:bg-[#174A24] shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] cursor-pointer group"
                >
                  <span>{HERO_CONTENT.buttons.primary}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
                </Link>

                <Link
                  to={HERO_CONTENT.buttons.secondaryLink}
                  className="w-full sm:w-auto h-12 sm:h-11 inline-flex items-center justify-center gap-2 px-5 rounded-lg text-sm font-medium bg-white text-neutral-900 hover:bg-[#FFF8F5] hover:text-[#C94A0F] border border-black/15 hover:border-[#F26522]/45 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] cursor-pointer"
                >
                  <span>{HERO_CONTENT.buttons.secondary}</span>
                </Link>
              </motion.div>
            </div>

            {/* Right Column: Interactive Showcase Container */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 w-full mt-2 sm:mt-0"
            >
              <div className="relative overflow-hidden rounded-2xl bg-neutral-950 border border-black/10 shadow-[0_12px_32px_rgba(0,0,0,0.10)] flex flex-col justify-end min-h-[380px] sm:aspect-[16/10] lg:aspect-auto lg:h-[460px] xl:h-[500px] 2xl:h-[540px]">
                
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeHeroStage.id}
                      src={activeHeroStage.image}
                      alt={activeHeroStage.title}
                      decoding="async"
                      initial={shouldReduceMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                </div>

                <div className="relative z-10 p-4 sm:p-6 lg:p-8 space-y-3 sm:space-y-4 text-white text-left">
                  <div className="flex items-baseline gap-3">
                    <span
                      className="text-xs font-medium font-technical tabular-nums transition-colors duration-300"
                      style={{ color: activeHeroStage.darkAccentColor }}
                    >
                      {activeHeroStage.num}
                    </span>
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium tracking-tight text-white font-sans">
                      {activeHeroStage.title}
                    </h2>
                  </div>

                  {/* Mobile: full-width vertical list (no truncated tabs); Tablet/Desktop: 3-column bar */}
                  <div 
                    role="tablist" 
                    aria-label="CRDMO value chain stages"
                    className="p-1.5 bg-neutral-950/90 backdrop-blur-md rounded-xl border border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-1.5"
                  >
                    {HERO_STAGES.map((stg) => {
                      const isActive = activeHeroStage.id === stg.id;
                      return (
                        <button
                          key={stg.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => handleStageSelect(stg)}
                          className={`relative min-h-[44px] sm:min-h-[40px] py-2 px-3 rounded-lg text-xs font-medium transition-colors duration-150 text-left sm:text-center overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                            isActive
                              ? 'bg-white text-neutral-950'
                              : 'text-neutral-300 hover:text-white bg-white/5 hover:bg-white/10'
                          }`}
                        >
                          {isActive && !shouldReduceMotion && (
                            <div
                              className="absolute bottom-0 left-0 h-0.5"
                              style={{ width: `${progress}%`, backgroundColor: stg.accentColor }}
                            />
                          )}
                          <span className="block tabular-nums">
                            <span className={`${isActive ? 'text-neutral-500' : 'text-neutral-400'} mr-1.5`}>{stg.num}</span>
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

      {/* 2. FOCUS AREAS */}
      <section id="focus-areas" className="py-16 sm:py-24 bg-[#F4F8F5] border-y border-[#1E5F2F]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-900 font-sans">
              Focus Areas
            </h2>
            <Link
              to="/focus-areas"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1E5F2F] hover:text-[#C94A0F] transition-colors cursor-pointer"
            >
              <span>All Focus Areas</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FOCUS_AREAS.map((pillar, idx) => {
              const style = getPillarStyle(pillar.id);
              return (
                <Link
                  key={pillar.id}
                  to={`/focus-areas#${pillar.id}`}
                  className={`p-6 rounded-xl bg-white border border-black/[0.08] border-t-2 ${style.borderClass} hover:border-black/15 hover:shadow-[0_4px_16px_rgba(0,0,0,0.05)] transition-[colors,box-shadow] duration-150 flex flex-col justify-between group cursor-pointer`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-medium font-technical tabular-nums ${style.numClass}`}>
                        0{idx + 1}
                      </span>
                      <ArrowRight className={`w-4 h-4 text-neutral-400 ${style.arrowHoverClass} group-hover:translate-x-0.5 transition-[color,transform] duration-150`} strokeWidth={1.5} aria-hidden="true" />
                    </div>

                    <h3 className={`text-lg font-medium text-neutral-900 font-sans ${style.titleHoverClass} transition-colors`}>
                      {pillar.title}
                    </h3>

                    <p className="text-sm text-neutral-600 font-technical leading-relaxed">
                      {pillar.summary}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. FOUNDING MEMBERS — Rich IPSO Forest Green Brand Band */}
      <section className="py-16 sm:py-24 bg-[#164422] text-white border-b border-[#1E5F2F]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white font-sans">
                Founding Members
              </h2>
              <p className="text-sm sm:text-base text-[#D4E8D9] font-technical leading-relaxed">
                {MEMBERSHIP_CONTENT.membersIntro}
              </p>
            </div>
            <Link
              to="/membership"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#FBC8B4] hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <span>Explore Membership</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {FOUNDING_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="p-4 sm:p-6 rounded-xl bg-white border border-white/15 flex flex-col items-center justify-center text-center gap-3 sm:gap-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
              >
                <div className="w-full h-12 sm:h-16 rounded-lg bg-[#F5F5F4] border border-black/[0.05] flex items-center justify-center text-neutral-400">
                  <Building2 className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.5} aria-hidden="true" />
                </div>

                <h3 className="text-xs sm:text-base font-medium text-neutral-900 font-sans leading-snug">
                  {member.name}
                </h3>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. THE FLAGSHIP REPORT (Editorial Orange spine + Green action) */}
      <section className="py-16 sm:py-20 px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl bg-[#161816] text-white p-8 sm:p-10 md:p-12 border border-white/10 border-l-[3px] border-l-[#F26522]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2 text-[#F58357] text-xs font-medium font-technical">
                <BookOpen className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>BCG × IPSO, 2025</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white font-sans">
                Unleashing the Tiger: The Indian CRDMO Sector
              </h2>

              <p className="text-sm sm:text-base text-neutral-300 font-technical leading-relaxed max-w-2xl">
                IPSO publishes research and analysis to inform the sector and the policy conversation around it. Our flagship report, produced with Boston Consulting Group (BCG), sets out the opportunity and the agenda for India’s CRDMO sector.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col justify-end gap-3">
              <a
                href={BCG_REPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 sm:h-11 inline-flex items-center justify-center gap-2 px-5 rounded-lg text-sm font-medium bg-[#1E5F2F] text-white hover:bg-[#267339] transition-colors text-center cursor-pointer"
              >
                <Download className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Download PDF</span>
              </a>
              <Link
                to="/about"
                className="h-12 sm:h-11 inline-flex items-center justify-center gap-2 px-5 rounded-lg text-sm font-medium bg-white/10 text-white hover:bg-white/15 border border-white/15 transition-colors text-center cursor-pointer"
              >
                <span>About IPSO</span>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* 5. LATEST UPDATES — Soft Peach Warm Brand Band */}
      <section className="py-16 sm:py-20 bg-[#FDF5F0] border-y border-[#FBC8B4]/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-900 font-sans">
              Latest Updates
            </h2>

            <Link
              to="/insights"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#B83F0A] hover:text-[#1E5F2F] transition-colors cursor-pointer"
            >
              <span>Insights & Media</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {NEWS_UPDATES.map((item, idx) => (
              <div
                key={item.id}
                className={`p-6 rounded-xl bg-white border border-black/[0.08] border-t-2 ${
                  idx === 0 ? 'border-t-[#F26522]/60' : 'border-t-[#1E5F2F]/55'
                } flex flex-col justify-between shadow-[0_1px_2px_rgba(0,0,0,0.03)]`}
              >
                <div className="space-y-3">
                  <h3 className="text-lg font-medium text-neutral-900 font-sans">
                    {item.title}
                  </h3>

                  <p className="text-sm text-neutral-600 font-technical leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-black/[0.06]">
                  <Link
                    to="/insights"
                    className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                      idx === 0 ? 'text-[#B83F0A]' : 'text-[#1E5F2F]'
                    } hover:text-neutral-900 transition-colors cursor-pointer`}
                  >
                    <span>Insights & Media</span>
                    <ChevronRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. CLOSING CONTACT CTA (Warm Peach surface for human outreach) */}
      <section className="py-16 px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-2xl bg-[#FFF8F5] p-6 sm:p-12 border border-[#FBC8B4]/80 border-l-[3px] border-l-[#F26522]">
          <div className="max-w-3xl space-y-5 text-left flex flex-col items-start">
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-900 font-sans">
              Contact Us
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
              {IPSO_OFFICES.contact.intro}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <Link
                to="/contact"
                className="w-full sm:w-auto h-12 sm:h-11 inline-flex items-center justify-center gap-2 px-5 rounded-lg text-sm font-medium bg-[#171717] text-white hover:bg-[#C94A0F] transition-colors cursor-pointer"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <Link
                to="/membership"
                className="w-full sm:w-auto h-12 sm:h-11 inline-flex items-center justify-center gap-2 px-5 rounded-lg text-sm font-medium bg-white text-neutral-900 hover:border-[#1E5F2F]/50 hover:text-[#1E5F2F] border border-black/15 transition-colors cursor-pointer"
              >
                <span>Explore Membership</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
