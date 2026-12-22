import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ABOUT_CONTENT, LEADERSHIP, SECRETARIAT } from '../data/content';
import { PageCapsules, CapsuleNavItem } from '../components/PageCapsules';

const ABOUT_CAPSULES: CapsuleNavItem[] = [
  { id: 'who-we-are', label: 'Who we are' },
  { id: 'our-story', label: 'Our story' },
  { id: 'purpose', label: 'Purpose, Vision & Mission' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'governance', label: 'Governance' },
  { id: 'ecosystem', label: 'The CRDMO Ecosystem' },
];

export const About: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const allPeople = [
    ...LEADERSHIP.map((m) => ({ ...m, isSecretariat: false })),
    ...SECRETARIAT.map((m) => ({ ...m, isSecretariat: true })),
  ];

  return (
    <div className="pt-20 sm:pt-24 md:pt-28">
      {/* Page Head */}
      <section className="pt-6 pb-8 md:pb-10 bg-grid-subtle border-b border-black/[0.08]">
        <div className="px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="max-w-3xl space-y-4">
            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-900 leading-[1.1] font-sans"
            >
              About IPSO
            </motion.h1>
            <p className="text-lg sm:text-xl text-neutral-700 leading-relaxed font-normal">
              {ABOUT_CONTENT.pageLead}
            </p>
          </div>
        </div>
      </section>

      {/* Sticky Section Capsules */}
      <PageCapsules items={ABOUT_CAPSULES} />

      {/* 1. WHO WE ARE */}
      <section id="who-we-are" className="py-12 md:py-16 bg-white scroll-mt-36">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
              Who we are
            </h2>
            <div className="space-y-4 text-base text-neutral-700 leading-relaxed font-normal">
              {ABOUT_CONTENT.opening.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          <dl className="lg:col-span-5 border-t border-black/[0.08] divide-y divide-black/[0.08]">
            {ABOUT_CONTENT.facts.map((fact) => (
              <div key={fact.label} className="py-3.5">
                <dt className="text-xs sm:text-sm text-neutral-500 font-technical">
                  {fact.label}
                </dt>
                <dd className="text-sm sm:text-base font-semibold text-neutral-900 font-sans mt-0.5">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. OUR STORY — Deep IPSO Green Narrative Band */}
      <section id="our-story" className="py-14 md:py-20 bg-[#164422] text-white scroll-mt-36">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <h2 className="lg:col-span-6 text-2xl sm:text-3xl font-semibold tracking-tight text-white font-sans leading-snug">
            {ABOUT_CONTENT.storyHeadline}
          </h2>
          <div className="lg:col-span-6 space-y-4 text-base text-[#D4E8D9] leading-relaxed font-normal">
            {ABOUT_CONTENT.story.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PURPOSE, VISION & MISSION + VALUES STRIP */}
      <section id="purpose" className="py-14 md:py-20 bg-[#F4F8F5] border-b border-[#1E5F2F]/15 scroll-mt-36">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans mb-7">
            Purpose, Vision & Mission
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-2.5">
              <h3 className="text-lg font-semibold text-[#1E5F2F] font-sans">Purpose</h3>
              <p className="text-sm sm:text-base text-neutral-800 leading-relaxed font-technical">
                {ABOUT_CONTENT.purpose}
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-2.5">
              <h3 className="text-lg font-semibold text-[#1E5F2F] font-sans">Vision</h3>
              <p className="text-sm sm:text-base text-neutral-800 leading-relaxed font-technical">
                {ABOUT_CONTENT.vision}
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-2.5">
              <h3 className="text-lg font-semibold text-[#1E5F2F] font-sans">Mission</h3>
              <p className="text-sm sm:text-base text-neutral-800 leading-relaxed font-technical">
                {ABOUT_CONTENT.mission}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {ABOUT_CONTENT.values.map((val) => (
              <div key={val.title} className="border-t-2 border-black/[0.1] pt-3.5">
                <b className="block text-sm sm:text-base font-semibold text-neutral-900 font-sans mb-1">
                  {val.title}
                </b>
                <span className="text-sm text-neutral-600 font-technical leading-relaxed">
                  {val.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LEADERSHIP & SECRETARIAT */}
      <section id="leadership" className="py-14 md:py-20 bg-[#F4F3EF] border-b border-black/[0.08] scroll-mt-36">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
              Leadership
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 font-technical">
              IPSO is led by an Executive Committee drawn from its member companies, and supported by a full-time Secretariat.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {allPeople.map((person) => (
              <div
                key={person.name}
                className={`relative flex flex-col ${
                  person.isSecretariat
                    ? "lg:before:content-[''] lg:before:absolute lg:before:-left-2.5 lg:before:top-0 lg:before:bottom-0 lg:before:w-px lg:before:bg-black/10"
                    : ''
                }`}
              >
                <div>
                  <span
                    className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full mb-2.5 font-technical ${
                      person.isSecretariat
                        ? 'bg-[#FDF5F0] text-[#B83F0A] border border-[#FBC8B4]/70'
                        : 'bg-[#EAF3EC] text-[#1E5F2F]'
                    }`}
                  >
                    {person.isSecretariat ? 'Secretariat' : 'Executive Committee'}
                  </span>
                </div>

                <div
                  className={`aspect-[4/5] rounded-xl mb-3 flex items-center justify-center overflow-hidden ${
                    person.isSecretariat
                      ? 'bg-gradient-to-br from-[#FDF5F0] to-[#FBC8B4]/35 text-[#B83F0A]'
                      : 'bg-gradient-to-br from-[#EAF3EC] to-[#D4E8D9] text-[#1E5F2F]'
                  }`}
                  aria-hidden={!person.image}
                >
                  {person.image ? (
                    <img
                      src={person.image}
                      alt={person.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl sm:text-3xl font-bold font-sans tracking-tight">
                      {person.initials}
                    </span>
                  )}
                </div>

                <div className="space-y-0.5">
                  <div className="text-sm sm:text-base font-semibold text-neutral-900 font-sans">
                    {person.name}
                  </div>
                  <div
                    className={`text-xs sm:text-sm font-semibold font-technical ${
                      person.isSecretariat ? 'text-[#B83F0A]' : 'text-[#1E5F2F]'
                    }`}
                  >
                    {person.role}
                  </div>
                  <div className="text-xs sm:text-sm text-neutral-600 font-technical">
                    {person.company}
                  </div>
                  {person.email && (
                    <a
                      href={`mailto:${person.email}`}
                      className="inline-block text-xs sm:text-sm text-[#1E5F2F] hover:underline font-technical pt-0.5"
                    >
                      {person.email}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. GOVERNANCE */}
      <section id="governance" className="py-14 md:py-20 bg-white border-b border-black/[0.08] scroll-mt-36">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
              Governance
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
              {ABOUT_CONTENT.governance.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-6 rounded-2xl bg-[#FAFAFA] border border-black/[0.08]">
            <h3 className="text-lg font-semibold text-neutral-900 font-sans mb-3">
              How IPSO is run
            </h3>
            <dl className="divide-y divide-black/[0.08]">
              {ABOUT_CONTENT.governanceFacts.map((item) => (
                <div key={item.label} className="py-3">
                  <dt className="text-xs text-neutral-500 font-technical">{item.label}</dt>
                  <dd className="text-sm font-semibold text-neutral-900 font-sans mt-0.5">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 6. THE CRDMO ECOSYSTEM — Soft Warm Peach Band */}
      <section id="ecosystem" className="py-14 md:py-20 bg-[#FDF5F0] scroll-mt-36">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
              The CRDMO Ecosystem
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
              {ABOUT_CONTENT.ecosystem.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {ABOUT_CONTENT.ecosystemMetrics.map((metric) => (
              <div
                key={metric.label}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-[#FBC8B4]/70 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
              >
                <div
                  className={`text-2xl sm:text-3xl font-bold font-sans tracking-tight ${
                    metric.accent === 'orange' ? 'text-[#B83F0A]' : 'text-[#1E5F2F]'
                  }`}
                >
                  {metric.value}
                </div>
                <p className="text-xs sm:text-sm text-neutral-600 font-technical mt-1.5">
                  {metric.label}
                </p>
              </div>
            ))}
            <p className="col-span-2 text-xs text-neutral-500 font-technical mt-1">
              Source: BCG–IPSO, “Unleashing the Tiger” (2025).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
