import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Globe, 
  FileText, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Scale,
  GraduationCap,
  Building2,
  Truck,
  ChevronRight,
  ExternalLink,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { DnaWatermark } from '../components/DnaWatermark';
import { MembersAccordion } from '../components/MembersAccordion';
import { MANDATE_PILLARS, PRIORITIES } from '../data/content';

export const About: React.FC = () => {
  const [activePriorityId, setActivePriorityId] = useState<string>(PRIORITIES[0].id);

  const activePriority = PRIORITIES.find(p => p.id === activePriorityId) || PRIORITIES[0];

  return (
    <div className="pt-24 sm:pt-28 md:pt-32 pb-20">
      
      {/* 1. PAGE INTRODUCTION & MANDATE RIBBON */}
      <section className="px-4 sm:px-6 lg:px-8 pt-6 pb-16 md:pb-24 max-w-7xl mx-auto">
        <div className="max-w-4xl space-y-6">
          <Badge variant="green">About the Organisation</Badge>
          <motion.h1 
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl font-bold tracking-tight text-neutral-900 leading-[1.08]"
          >
            A shared voice for India's CRDMO ecosystem.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl sm:text-2xl text-neutral-600 leading-relaxed font-light"
          >
            The Innovative Pharmaceutical Services Organisation (IPSO) is an industry body focused on strengthening the collective visibility and representation of India's CRDMO ecosystem. It brings shared industry interests into focus and supports constructive dialogue on issues relevant to the sector.
          </motion.p>
        </div>

        {/* Identity & Campus Ribbon */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center p-6 sm:p-8 rounded-3xl bg-[#FBFBFB] border border-neutral-200/90 shadow-sm">
          <div className="md:col-span-8 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1E5F2F] font-technical">
              <ShieldCheck className="w-4 h-4" />
              <span>Official Representative Mandate</span>
            </div>
            <p className="text-sm sm:text-base text-neutral-700 font-technical">
              IPSO connects, represents, and strengthens India's research, development, and manufacturing organisations across domestic and international stakeholder forums.
            </p>
          </div>
          <div className="md:col-span-4 flex items-center md:justify-end">
            <span className="text-xs text-neutral-600 font-technical font-semibold px-3 py-1.5 rounded-md bg-white border border-neutral-200 shadow-xs">
              INDIAN SCIENCE. GLOBAL IMPACT.
            </span>
          </div>
        </div>
      </section>

      {/* 2. CONTEXT AND NEED (WHY IPSO EXISTS - MOVED TO DIRECTLY FOLLOW ABOUT THE ORGANISATION) */}
      <section className="py-20 sm:py-28 bg-white border-y border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-5 space-y-4">
              <Badge variant="green">Context & Need</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 leading-tight">
                A collective voice for shared challenges.
              </h2>
              <p className="text-neutral-500 font-technical text-sm">
                Navigating systemic opportunities that extend beyond the purview of individual commercial entities.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6 text-neutral-600 leading-relaxed text-base sm:text-lg">
              <p>
                The CRDMO ecosystem includes organisations with different capabilities and areas of expertise. Some conditions shaping the sector—such as policy, regulation, talent, infrastructure, investment, and supply-chain resilience—extend beyond any one organisation.
              </p>
              <p>
                IPSO exists to bring shared priorities into a common industry conversation. Rather than each organisation navigating macro-level questions independently, IPSO provides a credible, cohesive platform where common issues can be evaluated, discussed, and articulated with one authoritative voice.
              </p>

              <div className="p-6 sm:p-8 rounded-3xl bg-[#FBFBFB] border border-neutral-200/80 space-y-4 text-sm shadow-sm">
                <h4 className="font-bold text-neutral-900 flex items-center gap-2 text-base">
                  <CheckCircle2 className="w-5 h-5 text-[#1E5F2F]" />
                  <span>What IPSO Distinctly Represents:</span>
                </h4>
                <ul className="space-y-3 text-neutral-600 font-technical text-sm">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1E5F2F] mt-2 shrink-0" />
                    <span><strong>Sector-Wide Representation:</strong> Focuses on structural, sector-wide priorities rather than individual commercial contracting.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1E5F2F] mt-2 shrink-0" />
                    <span><strong>Multi-Stakeholder Convening:</strong> Convenes dialogue across innovator biopharma, academia, national regulators, and global policy bodies.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1E5F2F] mt-2 shrink-0" />
                    <span><strong>Evidence & Quality Rigour:</strong> Emphasizes scientific precision, data governance, and international regulatory harmonisation.</span>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CORE PILLARS (DISPLAYED SIDE BY SIDE IN 3 COLUMNS ON DESKTOP) */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="max-w-4xl mb-12 sm:mb-16 space-y-4 text-left">
          <Badge variant="green">Core Pillars</Badge>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-neutral-900 leading-tight">
            Represent shared interests. Strengthen sector visibility. Enable dialogue.
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-normal">
            IPSO's role is centred on collective industry representation, raising awareness of India's CRDMO ecosystem, and supporting constructive dialogue on issues relevant to the sector.
          </p>
        </div>

        {/* 3 Pillars Showcase: 3 Columns on Desktop, 2 or 3 on Tablet, 1 on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {MANDATE_PILLARS.map((pillar, idx) => {
            const icons = [Users, Globe, FileText];
            const Icon = icons[idx];

            return (
              <div
                key={pillar.id}
                className="p-8 sm:p-9 lg:p-10 rounded-3xl bg-white border border-neutral-200/90 shadow-sm hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-5 text-left">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-neutral-100 text-[#1E5F2F] flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold font-technical text-neutral-400">
                      Pillar 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors leading-snug">
                    {pillar.title}
                  </h3>

                  <p className="text-sm font-semibold text-[#1E5F2F] leading-snug">
                    {pillar.summary}
                  </p>

                  <p className="text-sm text-neutral-600 leading-relaxed font-technical">
                    {pillar.detail}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-neutral-100 flex items-center justify-between text-xs font-technical text-neutral-400">
                  <span>Non-commercial mandate</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1E5F2F]" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. ADVOCACY FRAMEWORK (PLACED DIRECTLY AFTER CORE PILLARS) */}
      <section id="priorities" className="py-20 sm:py-28 bg-[#F4F5F6] border-y border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-4xl mb-12 sm:mb-16 space-y-4 text-left">
            <Badge variant="green">Advocacy Framework</Badge>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-neutral-900 leading-tight">
              The conditions that shape a stronger ecosystem.
            </h2>
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-normal">
              A competitive CRDMO ecosystem depends on more than individual company capabilities. Policy, regulation, talent, infrastructure, investment, and supply-chain resilience collectively shape the sector's long-term development.
            </p>
          </div>

          {/* Interactive Connected Framework Explorer: Selector Stack (Left) + Detail Stage (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column (Cols 1-5): Domain Selector Stack */}
            <div className="lg:col-span-5 space-y-3" role="tablist" aria-label="Advocacy Domains">
              {PRIORITIES.map((priority, index) => {
                const isSelected = activePriorityId === priority.id;
                const icons = [Scale, GraduationCap, Building2, Truck];
                const PriorityIcon = icons[index];

                return (
                  <button
                    key={priority.id}
                    role="tab"
                    tabIndex={0}
                    aria-selected={isSelected}
                    onClick={() => setActivePriorityId(priority.id)}
                    className={`w-full p-5 sm:p-6 rounded-2xl sm:rounded-3xl text-left transition-all duration-200 flex items-center justify-between gap-4 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] ${
                      isSelected
                        ? 'bg-white border-[#1E5F2F] shadow-md -translate-x-0.5'
                        : 'bg-white/60 border-neutral-200/80 hover:bg-white hover:border-neutral-300'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center font-bold shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-[#1E5F2F] text-white'
                            : 'bg-neutral-100 text-neutral-600'
                        }`}
                      >
                        <PriorityIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 font-technical block">
                          Priority 0{index + 1} · {priority.category}
                        </span>
                        <h3 className={`text-base sm:text-lg font-bold leading-snug mt-0.5 ${
                          isSelected ? 'text-neutral-900' : 'text-neutral-700'
                        }`}>
                          {priority.title}
                        </h3>
                      </div>
                    </div>

                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isSelected ? 'bg-[#1E5F2F]/10 text-[#1E5F2F]' : 'text-neutral-400'
                    }`}>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column (Cols 6-12): Active Priority Detail Stage */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePriority.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="p-8 sm:p-10 rounded-3xl bg-white border border-neutral-200/90 shadow-md space-y-6"
                >
                  {/* Stage Header */}
                  <div className="space-y-2 pb-6 border-b border-neutral-100">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1E5F2F] font-technical">
                      {activePriority.category}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 leading-snug">
                      {activePriority.title}
                    </h3>
                    <p className="text-sm font-semibold text-neutral-700 pt-1">
                      {activePriority.shortDesc}
                    </p>
                  </div>

                  {/* Full Editorial Description */}
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-technical">
                    {activePriority.fullDesc}
                  </p>

                  {/* Strategic Focus Areas */}
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs uppercase tracking-wider font-bold text-neutral-900 font-technical">
                      Strategic Focus Areas:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-technical">
                      {activePriority.keyAspects.map((aspect, aIdx) => (
                        <div
                          key={aIdx}
                          className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#FBFBFB] border border-neutral-100 text-xs text-neutral-700"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1E5F2F] mt-2 shrink-0" />
                          <span>{aspect}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Ecosystem Relevance Callout */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-[#1E5F2F]/5 border border-[#1E5F2F]/15 flex items-start gap-3">
                    <div className="text-xs text-neutral-700 leading-relaxed font-technical">
                      <strong className="text-[#1E5F2F] font-bold block mb-1">
                        Ecosystem Relevance:
                      </strong>
                      {activePriority.stakeholderRelevance}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Bottom Insight Link */}
              <div className="mt-6 flex items-center justify-between px-2">
                <span className="text-xs text-neutral-500 font-technical">
                  Derived from approved strategic consultations
                </span>
                <Link
                  to="/insights"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-900 hover:text-[#1E5F2F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-lg"
                >
                  <span>Explore related policy publications</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 5. ECOSYSTEM ALLIANCES / MEMBERS OF IPSO (ANIMATED MEMBER TICKER) */}
      <MembersAccordion />

      {/* 6. INSTITUTIONAL GOVERNANCE (EDITORIAL ARCHITECTURAL BLUEPRINT) */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="max-w-4xl mb-12 sm:mb-16 space-y-4 text-left">
          <Badge variant="neutral">Institutional Governance</Badge>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-neutral-900 leading-tight">
            Leadership and governance.
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-normal">
            IPSO operates through a transparent secretariat and specialized working groups. In adherence to strict factual verification, individual leadership profiles and formal committee registers are published upon official gazette ratification.
          </p>
        </div>

        {/* Multi-Tier Architectural Governance Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Foundational Secretariat Box (Cols 1-5) */}
          <div className="lg:col-span-5 p-8 sm:p-10 rounded-3xl bg-neutral-900 text-white shadow-xl space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#72B164] font-technical">
                <ShieldCheck className="w-4 h-4" />
                Executive Tier
              </span>
              <h3 className="text-2xl font-bold text-white tracking-tight">
                IPSO Secretariat
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed font-technical">
                The permanent executive organ responsible for day-to-day operations, cross-stakeholder liaison, government submissions, and international representation of India's CRDMO ecosystem.
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3 font-technical text-xs text-neutral-300">
              <div className="flex items-center justify-between">
                <span>Secretariat Location:</span>
                <span className="text-white font-medium">Begumpet, Hyderabad, India</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Registered Office:</span>
                <span className="text-white font-medium">Genome Valley, Hyderabad</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Governance Protocol:</span>
                <span className="text-[#72B164] font-medium">Non-commercial mandate</span>
              </div>
            </div>
          </div>

          {/* Connected Framework Columns: Working Groups & Advisory Council (Cols 6-12) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Working Groups Tier */}
            <div className="p-8 rounded-3xl bg-white border border-neutral-200/90 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1E5F2F] font-technical">
                  Deliberative Tier
                </span>
                <span className="text-xs font-technical text-neutral-400">
                  4 Subject-Matter Panels
                </span>
              </div>
              <h4 className="text-xl font-bold text-neutral-900">
                Specialist Working Groups
              </h4>
              <p className="text-sm text-neutral-600 leading-relaxed font-technical">
                Domain-specific committees comprising technical and regulatory leaders from across member organisations. These working groups formulate policy inputs and establish industry benchmarks:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 font-technical text-xs">
                <div className="p-3.5 rounded-2xl bg-[#FBFBFB] border border-neutral-100 space-y-1">
                  <span className="font-bold text-neutral-900 block">Policy & Regulatory Group</span>
                  <span className="text-neutral-500">Statutory clearances & health authority liaison</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#FBFBFB] border border-neutral-100 space-y-1">
                  <span className="font-bold text-neutral-900 block">Talent & Workforce Group</span>
                  <span className="text-neutral-500">Curricula development & specialized training</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#FBFBFB] border border-neutral-100 space-y-1">
                  <span className="font-bold text-neutral-900 block">Infrastructure & Tech Group</span>
                  <span className="text-neutral-500">Bio-process clusters & shared analytical assets</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#FBFBFB] border border-neutral-100 space-y-1">
                  <span className="font-bold text-neutral-900 block">Supply-Chain Resilience Group</span>
                  <span className="text-neutral-500">Upstream raw material and intermediate continuity</span>
                </div>
              </div>
            </div>

            {/* Advisory Council & Transparency Reassurance */}
            <div className="p-8 rounded-3xl bg-white border border-neutral-200/90 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 font-technical">
                  Advisory & Standards Tier
                </span>
                <span className="text-xs font-technical text-neutral-400">
                  Senior Scientific Council
                </span>
              </div>
              <h4 className="text-xl font-bold text-neutral-900">
                Senior Advisory Council
              </h4>
              <p className="text-sm text-neutral-600 leading-relaxed font-technical">
                Distinguished scientific leaders, former regulatory officials, and academic fellows providing independent counsel and ensuring evidence-based integrity in all IPSO initiatives.
              </p>

              <div className="p-4 rounded-2xl bg-[#FBFBFB] border border-neutral-200/80 flex items-center justify-between text-xs font-technical text-neutral-600">
                <span>Formal committee registers published upon official ratification</span>
                <span className="text-[#1E5F2F] font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Register</span>
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 7. CLOSING CTA: Luminous White & Orange Glassmorphic Feature */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl sm:rounded-4xl bg-gradient-to-br from-white/95 via-[#FFF8F5]/90 to-[#FFF0EA]/85 backdrop-blur-xl p-8 sm:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border border-white/80 shadow-[0_20px_50px_rgba(242,101,34,0.08),0_1px_3px_rgba(0,0,0,0.04)]">
          
          {/* Subtle Ambient Lighting Highlights */}
          <div className="absolute top-0 right-0 w-[420px] h-[420px] bg-gradient-to-bl from-[#F26522]/15 via-[#F58357]/10 to-transparent rounded-full blur-2xl pointer-events-none -mr-24 -mt-24" />
          <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-gradient-to-tr from-[#FBC8B4]/25 via-[#F58357]/10 to-transparent rounded-full blur-2xl pointer-events-none -ml-20 -mb-20" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />

          <div className="relative z-10 space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[5px] text-[11px] font-semibold uppercase tracking-wider bg-white/90 text-[#F26522] border border-[#F26522]/20 shadow-xs backdrop-blur-md font-technical">
              <span className="w-1.5 h-1.5 rounded-sm bg-[#F26522]" />
              <span>Secretariat Engagement</span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 leading-tight">
              Continue the conversation.
            </h3>
            <p className="text-neutral-600 text-base sm:text-lg font-normal leading-relaxed">
              For enquiries about IPSO's mandate, working group participation, and the Indian CRDMO ecosystem, connect through the official secretariat.
            </p>
          </div>

          <Link
            to="/contact"
            className="relative z-10 px-7 py-3.5 rounded-lg text-sm sm:text-base font-semibold bg-[#0D1117] text-white hover:bg-[#F26522] shadow-md hover:shadow-lg transition-all duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]"
          >
            <span>Contact IPSO</span>
          </Link>
        </div>
      </section>

    </div>
  );
};
