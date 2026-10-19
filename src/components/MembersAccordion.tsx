import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ShieldCheck, Sparkles, Building2, MapPin } from 'lucide-react';
import { IPSO_MEMBERS, Ipsomember } from '../data/content';
import { Badge } from './ui/Badge';

export const MembersAccordion: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Calm, readable auto-ticker speed: ~38 seconds for a complete loop
  const TICKER_DURATION = 38;

  return (
    <section 
      aria-labelledby="members-section-heading"
      className="py-12 sm:py-16 md:py-20 lg:py-28 bg-[#FBFBFB] border-t border-b border-neutral-200/90 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Centred Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12 md:mb-16 space-y-3 sm:space-y-4">
          <div className="flex justify-center">
            <Badge variant="green">Ecosystem Alliance</Badge>
          </div>
          
          <h2 
            id="members-section-heading"
            className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 leading-snug sm:leading-tight font-sans"
          >
            Ecosystem Alliances.
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-neutral-600 leading-relaxed font-technical font-normal max-w-2xl mx-auto">
            A collaborative alliance of scientific leadership and manufacturing capabilities across India’s premier CRDMO institutions—powering therapeutics from target discovery to global cGMP commercialization.
          </p>
        </div>
      </div>

      {/* Marquee Showcase Container with Soft Edge Fades — Strictly no internal scrollbar */}
      <div 
        className="relative w-full overflow-hidden select-none"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Soft Edge Gradient Masks (Left & Right) */}
        <div 
          aria-hidden="true" 
          className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-24 lg:w-48 z-20 bg-gradient-to-r from-[#FBFBFB] via-[#FBFBFB]/80 to-transparent" 
        />
        <div 
          aria-hidden="true" 
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-24 lg:w-48 z-20 bg-gradient-to-l from-[#FBFBFB] via-[#FBFBFB]/80 to-transparent" 
        />

        {/* Marquee Track: Seamless horizontal flow without scrollbars */}
        <div className="w-full flex py-3 sm:py-4 overflow-hidden">
          <motion.div
            className="flex gap-4 sm:gap-6 shrink-0 will-change-transform"
            animate={
              isPaused
                ? {}
                : { x: ['0%', '-50%'] }
            }
            transition={{
              repeat: Infinity,
              repeatType: 'loop',
              duration: shouldReduceMotion ? 60 : TICKER_DURATION, // Slower, calmer speed if reduced motion
              ease: 'linear',
            }}
          >
            {/* Primary Track (Accessible to Screen Readers & Keyboard Focus) */}
            <div className="flex gap-4 sm:gap-6 shrink-0" role="list" aria-label="IPSO Member Alliance Profiles">
              {IPSO_MEMBERS.map((member: Ipsomember) => {
                const displayName = member.representativeName || member.title;
                const displayRole = member.designation || member.roleSpecialization;
                const displayOrg = member.organizationName || 'Charter Member Entity';

                return (
                  <article
                    key={`primary-${member.id}`}
                    role="listitem"
                    tabIndex={0}
                    onFocus={() => setIsPaused(true)}
                    onBlur={() => setIsPaused(false)}
                    className="group relative w-[220px] sm:w-[280px] lg:w-[300px] h-[320px] sm:h-[400px] lg:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden shrink-0 bg-neutral-900 border border-neutral-200/80 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.18)] hover:border-[#1E5F2F]/40 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:outline-none"
                    aria-label={`${displayName}, ${displayRole} at ${displayOrg}`}
                  >
                    {/* Portrait Image with Grayscale-to-Color Smooth Hover Transition */}
                    <img
                      src={member.image}
                      alt={displayName}
                      loading="lazy"
                      className="w-full h-full object-cover grayscale contrast-110 brightness-95 group-hover:grayscale-0 group-hover:scale-105 group-hover:brightness-100 group-focus-visible:grayscale-0 group-focus-visible:scale-105 transition-all duration-500 ease-out"
                    />

                    {/* Gradient Scrim & Shading */}
                    <div 
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/5 group-hover:from-black/90 group-hover:via-black/35 transition-colors duration-300"
                    />

                    {/* Top Floating Badge (Slot & Verification) */}
                    <div className="absolute top-3 left-3 right-3 sm:top-3.5 sm:left-3.5 sm:right-3.5 flex items-center justify-between pointer-events-none z-10">
                      <span className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-semibold font-technical tracking-wide bg-black/40 backdrop-blur-md text-white/90 border border-white/15">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#72B164]" />
                        <span>Charter Member</span>
                      </span>

                      {member.location && (
                        <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium font-technical bg-white/15 backdrop-blur-md text-neutral-200 border border-white/10">
                          <MapPin className="w-3 h-3 text-[#F26522]" />
                          <span>{member.location.split(',')[0]}</span>
                        </span>
                      )}
                    </div>

                    {/* Bottom Persona & Role Details Overlaid on Translucent Frosted Plaque */}
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3 z-10">
                      <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/90 group-hover:bg-white/95 backdrop-blur-md border border-white/60 shadow-lg transition-colors duration-300 text-left">
                        {/* Name */}
                        <h3 className="text-xs sm:text-base font-bold text-neutral-900 tracking-tight leading-snug font-sans group-hover:text-[#1E5F2F] transition-colors">
                          {displayName}
                        </h3>

                        {/* Professional Designation */}
                        <p className="text-[11px] sm:text-xs font-medium text-neutral-700 font-technical leading-tight mt-0.5 line-clamp-1">
                          {displayRole}
                        </p>

                        {/* Organization Name & Domain */}
                        <div className="mt-1.5 sm:mt-2 pt-1.5 sm:pt-2 border-t border-neutral-200/80 flex items-center justify-between text-[10px] sm:text-[11px] font-technical text-neutral-500">
                          <span className="truncate max-w-[140px] sm:max-w-[190px] font-medium text-neutral-600 flex items-center gap-1">
                            <Building2 className="w-3 h-3 text-[#1E5F2F] shrink-0" />
                            <span className="truncate">{displayOrg}</span>
                          </span>
                          <span className="text-[9px] sm:text-[10px] uppercase font-bold text-[#F26522] tracking-wider shrink-0">
                            Charter
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Duplicated Loop Track (Visually Identical, Hidden from Screen Readers to Avoid Double Announcements) */}
            <div className="flex gap-4 sm:gap-6 shrink-0" aria-hidden="true">
              {IPSO_MEMBERS.map((member: Ipsomember) => {
                const displayName = member.representativeName || member.title;
                const displayRole = member.designation || member.roleSpecialization;
                const displayOrg = member.organizationName || 'Charter Member Entity';

                return (
                  <div
                    key={`duplicate-${member.id}`}
                    tabIndex={-1}
                    className="group relative w-[220px] sm:w-[280px] lg:w-[300px] h-[320px] sm:h-[400px] lg:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden shrink-0 bg-neutral-900 border border-neutral-200/80 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.18)] hover:border-[#1E5F2F]/40 transition-all duration-300 pointer-events-none"
                  >
                    <img
                      src={member.image}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover grayscale contrast-110 brightness-95"
                    />

                    <div 
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/5"
                    />

                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none z-10">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold font-technical tracking-wide bg-black/40 backdrop-blur-md text-white/90 border border-white/15">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#72B164]" />
                        <span>Charter Member</span>
                      </span>

                      {member.location && (
                        <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium font-technical bg-white/15 backdrop-blur-md text-neutral-200 border border-white/10">
                          <MapPin className="w-3 h-3 text-[#F26522]" />
                          <span>{member.location.split(',')[0]}</span>
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 z-10">
                      <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/90 backdrop-blur-md border border-white/60 shadow-lg text-left">
                        <h3 className="text-sm sm:text-base font-bold text-neutral-900 tracking-tight leading-snug font-sans">
                          {displayName}
                        </h3>

                        <p className="text-xs font-medium text-neutral-700 font-technical leading-tight mt-0.5 line-clamp-1">
                          {displayRole}
                        </p>

                        <div className="mt-2 pt-2 border-t border-neutral-200/80 flex items-center justify-between text-[11px] font-technical text-neutral-500">
                          <span className="truncate max-w-[170px] sm:max-w-[190px] font-medium text-neutral-600 flex items-center gap-1">
                            <Building2 className="w-3 h-3 text-[#1E5F2F] shrink-0" />
                            <span className="truncate">{displayOrg}</span>
                          </span>
                          <span className="text-[10px] uppercase font-bold text-[#F26522] tracking-wider shrink-0">
                            Charter
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Closing Statement & Verification Badge Below the Gallery */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16">
        <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-neutral-600 font-technical shadow-sm">
          <div className="flex items-center gap-3 text-neutral-700">
            <div className="w-8 h-8 rounded-xl bg-[#1E5F2F]/10 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-[#1E5F2F]" />
            </div>
            <div>
              <p className="font-medium text-neutral-900 leading-snug">
                Charter Ratification & Ecosystem Transparency
              </p>
              <p className="text-xs text-neutral-500 mt-0.5">
                Demonstration profiles represent accredited leadership slots across discovery, translational toxicology, API synthesis, sterile fill-finish, and global CMC governance.
              </p>
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#1E5F2F]/10 text-[#1E5F2F] border border-[#1E5F2F]/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Foundation Alliance Representation</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
