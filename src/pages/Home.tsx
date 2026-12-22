import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { 
  ArrowRight, 
  ChevronRight,
  Download
} from 'lucide-react';
import { HeroPixelCanvas } from '../components/HeroPixelCanvas';
import { 
  HERO_CONTENT, 
  CURRENT_INITIATIVES,
  FOUNDING_MEMBERS, 
  FOCUS_AREAS, 
  NEWS_UPDATES,
  BCG_REPORT_URL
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
    <div className="pt-16 sm:pt-20 md:pt-24">
      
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

      {/* 2. FOUNDING MEMBERS STRIP — Soft Sage Brand Canvas with Member Capsules */}
      <section className="py-14 sm:py-20 bg-[#F4F8F5] border-y border-[#1E5F2F]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 font-sans mb-6 sm:mb-7">
            Founded by India’s leading CRDMO companies
          </h2>

          <ul className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-7">
            {FOUNDING_MEMBERS.map((member) => (
              <li
                key={member.id}
                className="px-4 py-2.5 rounded-full bg-white border border-[#1E5F2F]/15 text-sm font-medium text-neutral-700 hover:border-[#1E5F2F] hover:text-[#1E5F2F] transition-colors font-sans shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
              >
                {member.name}
              </li>
            ))}
          </ul>

          <Link
            to="/membership#our-members"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E5F2F] hover:text-[#B83F0A] transition-colors cursor-pointer"
          >
            <span>View all members</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 3. CURRENT INITIATIVES — With Status Capsules */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/[0.08]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-3">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
                Current initiatives
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 font-technical mt-1.5">
                What IPSO and its members are working on now.
              </p>
            </div>
            <Link
              to="/insights#policy"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E5F2F] hover:text-[#B83F0A] transition-colors cursor-pointer shrink-0"
            >
              <span>Our work on policy</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {CURRENT_INITIATIVES.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col items-start"
              >
                <span className="inline-block text-xs font-semibold text-[#1E5F2F] bg-[#EAF3EC] px-3 py-1 rounded-full mb-3.5 font-technical">
                  {item.status}
                </span>
                <h3 className="text-lg font-semibold text-neutral-900 font-sans leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-600 font-technical leading-relaxed mt-2.5">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR FOCUS AREAS — Warm Grey Alt Band (5 Columns) */}
      <section id="focus-areas" className="py-14 sm:py-20 bg-[#F4F3EF] border-b border-black/[0.08]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-3">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
                Our focus areas
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 font-technical mt-1.5">
                Five areas of work, each led by members.
              </p>
            </div>
            <Link
              to="/focus-areas"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E5F2F] hover:text-[#B83F0A] transition-colors cursor-pointer shrink-0"
            >
              <span>All focus areas</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {FOCUS_AREAS.map((pillar) => {
              const style = getPillarStyle(pillar.id);
              return (
                <Link
                  key={pillar.id}
                  to={`/focus-areas#${pillar.id}`}
                  className={`p-5 rounded-2xl bg-white border border-black/[0.08] border-t-2 ${style.borderClass} hover:border-[#1E5F2F]/50 hover:shadow-[0_4px_16px_rgba(0,0,0,0.05)] transition-[colors,box-shadow] duration-150 flex flex-col justify-between group cursor-pointer`}
                >
                  <div>
                    <h3 className={`text-base font-semibold text-neutral-900 font-sans ${style.titleHoverClass} transition-colors leading-snug`}>
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-neutral-600 font-technical leading-relaxed mt-2.5">
                      {pillar.summary}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. THE FLAGSHIP REPORT — Deep IPSO Forest Green Band with Market Bar Chart */}
      <section className="py-14 sm:py-20 bg-[#164422] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <span className="inline-block text-xs font-semibold text-white bg-white/15 px-3.5 py-1 rounded-full mb-4 font-technical">
                Flagship report · BCG and IPSO, 2025
              </span>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white font-sans mb-4 leading-tight">
                Unleashing the Tiger: The Indian CRDMO Sector
              </h2>
              <p className="text-sm sm:text-base text-[#D4E8D9] font-technical leading-relaxed">
                Our report with Boston Consulting Group sets out the opportunity for India’s CRDMO sector and what it will take to realise it: investment, talent, supply-chain strength and enabling policy.
              </p>
              <div className="mt-6">
                <a
                  href={BCG_REPORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 inline-flex items-center justify-center gap-2 px-5 rounded-xl text-sm font-semibold border border-[#9FCAA9] text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>Download the report (PDF)</span>
                </a>
              </div>
            </div>

            <div>
              <div className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-sans leading-none">
                USD 22–25 bn
              </div>
              <p className="text-sm sm:text-base text-[#CFE2D4] font-technical mt-2 mb-6">
                potential size of India’s CRDMO sector by 2035, about 15% growth a year
              </p>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-3 text-sm text-[#E3EFE6] mb-1.5 font-technical">
                    <span>India’s CRDMO sector today</span>
                    <strong className="text-white font-semibold whitespace-nowrap">~USD 3–3.5 bn</strong>
                  </div>
                  <div className="h-8 rounded-lg bg-white/10 relative overflow-hidden">
                    <div className="absolute inset-y-0 left-0 bg-[#F08A4B] rounded-l-lg" style={{ width: '12.4%' }} />
                    <div
                      className="absolute inset-y-0"
                      style={{
                        left: '12%',
                        width: '2%',
                        background: 'repeating-linear-gradient(135deg, #F08A4B 0 6px, rgba(240,138,75,0.4) 6px 12px)',
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-3 text-sm text-[#E3EFE6] mb-1.5 font-technical">
                    <span>Potential by 2035</span>
                    <strong className="text-white font-semibold whitespace-nowrap">USD 22–25 bn</strong>
                  </div>
                  <div className="h-8 rounded-lg bg-white/10 relative overflow-hidden">
                    <div className="absolute inset-y-0 left-0 bg-[#F08A4B] rounded-l-lg" style={{ width: '88%' }} />
                    <div
                      className="absolute inset-y-0"
                      style={{
                        left: '88%',
                        width: '12%',
                        background: 'repeating-linear-gradient(135deg, #F08A4B 0 6px, rgba(240,138,75,0.4) 6px 12px)',
                      }}
                    />
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#B9D2BF] font-technical mt-4">
                Shaded ends show the range. Source: BCG–IPSO, “Unleashing the Tiger” (2025).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LATEST UPDATES — Soft Warm Peach Brand Band */}
      <section className="py-14 sm:py-20 bg-[#FDF5F0] border-t border-[#FBC8B4]/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-3">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
              Latest updates
            </h2>
            <Link
              to="/insights#news"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E5F2F] hover:text-[#B83F0A] transition-colors cursor-pointer"
            >
              <span>All news</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {NEWS_UPDATES.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-2xl bg-white border border-[#FBC8B4]/70 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-semibold text-[#B83F0A] font-technical mb-2">
                    {item.date}
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900 font-sans leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-600 font-technical leading-relaxed mt-2.5">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-black/[0.06]">
                  <Link
                    to={`/insights#${item.id}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#1E5F2F] hover:text-[#B83F0A] transition-colors cursor-pointer"
                  >
                    <span>Read more</span>
                    <ChevronRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
