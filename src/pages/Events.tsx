import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, MapPin, ArrowRight, Mail } from 'lucide-react';
import { EVENTS_LIST, IPSO_OFFICES } from '../data/content';

type FilterTab = 'All' | 'Upcoming' | 'Past Convening';

export const Events: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<FilterTab>('All');

  const featuredEvent = EVENTS_LIST.find((e) => e.featured) ?? EVENTS_LIST[0];
  const filteredEvents = EVENTS_LIST.filter((ev) => {
    if (filter === 'All') return true;
    return ev.status === filter;
  });

  const tabs: { label: string; value: FilterTab }[] = [
    { label: 'All events', value: 'All' },
    { label: 'Upcoming', value: 'Upcoming' },
    { label: 'Past convenings', value: 'Past Convening' },
  ];

  return (
    <div className="pt-20 sm:pt-24 md:pt-28">
      {/* 1. EVENTS HEADER */}
      <section className="bg-grid-subtle pt-6 pb-8 md:pb-10 border-b border-black/[0.08]">
        <div className="px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="max-w-3xl space-y-4">
            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-900 leading-[1.1] font-sans"
            >
              Events
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg sm:text-xl text-neutral-700 leading-relaxed font-normal"
            >
              Roundtables, policy dialogues, regulatory working sessions and sector convenings across India’s CRDMO ecosystem.
            </motion.p>
          </div>
        </div>
      </section>

      {/* STICKY CAPSULE FILTER BAR */}
      <nav
        aria-label="Filter events"
        className="sticky top-[68px] lg:top-[72px] z-30 bg-white/[0.98] backdrop-blur-md border-b border-black/[0.08]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 shrink-0">
            {tabs.map((tab) => {
              const active = filter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setFilter(tab.value)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors font-technical cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#EAF3EC] text-[#1E5F2F] border-[#1E5F2F]'
                      : 'bg-white text-neutral-600 border-black/10 hover:text-[#1E5F2F] hover:border-[#1E5F2F]/50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <span className="hidden md:inline-block text-xs text-neutral-500 font-technical shrink-0">
            Showing {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'}
          </span>
        </div>
      </nav>

      {/* 2. FEATURED CONVENING BAND (Deep IPSO Green) */}
      {filter !== 'Past Convening' && featuredEvent && (
        <section className="py-10 md:py-14 bg-[#164422] text-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-block text-xs font-semibold text-white bg-white/15 px-3 py-1 rounded-full font-technical">
                    Featured · {featuredEvent.status}
                  </span>
                  <span className="inline-block text-xs font-semibold text-[#FBC8B4] bg-white/10 px-3 py-1 rounded-full font-technical">
                    {featuredEvent.category}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white font-sans leading-snug">
                  {featuredEvent.title}
                </h2>

                <p className="text-sm sm:text-base text-[#D4E8D9] font-technical leading-relaxed max-w-2xl">
                  {featuredEvent.summary}
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-5 text-xs sm:text-sm text-[#E3EFE6] font-technical">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#F08A4B]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{featuredEvent.date}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#F08A4B]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{featuredEvent.location}</span>
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 flex lg:justify-end">
                <a
                  href={`mailto:${IPSO_OFFICES.contact.email}?subject=${encodeURIComponent(`Event Enquiry: ${featuredEvent.title}`)}`}
                  className="w-full sm:w-auto h-11 px-5 rounded-xl border border-[#9FCAA9] text-white hover:bg-white/10 text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>Request invitation</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. PROGRAMME SCHEDULE & CONVENINGS GRID */}
      <section className="py-12 md:py-16 bg-[#F4F8F5] border-b border-[#1E5F2F]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
                Programme schedule
              </h2>
              <p className="text-sm text-neutral-600 font-technical mt-1">
                Sample IPSO programme view illustrating upcoming working group sessions, forums, and past sector convenings.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {filteredEvents.map((event) => {
              const isPast = event.status === 'Past Convening';
              return (
                <div
                  key={event.id}
                  className={`p-6 rounded-2xl bg-white border border-black/[0.08] border-t-2 ${
                    isPast ? 'border-t-[#F26522]/60' : 'border-t-[#1E5F2F]/60'
                  } shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                      <span
                        className={`inline-block text-xs font-semibold px-3 py-1 rounded-full font-technical ${
                          isPast
                            ? 'bg-[#FDF5F0] text-[#B83F0A]'
                            : 'bg-[#EAF3EC] text-[#1E5F2F]'
                        }`}
                      >
                        {event.status}
                      </span>
                      <span className="text-xs font-medium text-neutral-500 font-technical">
                        {event.category}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 font-sans leading-snug">
                      {event.title}
                    </h3>

                    <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-neutral-600 font-technical">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#1E5F2F]" strokeWidth={1.75} aria-hidden="true" />
                        <span>{event.date}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#B83F0A]" strokeWidth={1.75} aria-hidden="true" />
                        <span>{event.location}</span>
                      </span>
                    </div>

                    <p className="text-sm text-neutral-600 font-technical leading-relaxed mt-3">
                      {event.summary}
                    </p>
                  </div>

                  <div className="pt-4 mt-5 border-t border-black/[0.06]">
                    {event.link ? (
                      <Link
                        to={event.link}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5F2F] hover:text-[#B83F0A] transition-colors"
                      >
                        <span>Read convening summary</span>
                        <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    ) : (
                      <a
                        href={`mailto:${IPSO_OFFICES.contact.email}?subject=${encodeURIComponent(`Event Enquiry: ${event.title}`)}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5F2F] hover:text-[#B83F0A] transition-colors"
                      >
                        <span>Enquire with Secretariat</span>
                        <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SECRETARIAT EVENT ENQUIRIES BAND */}
      <section className="py-12 md:py-16 bg-[#FDF5F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-semibold text-neutral-900 font-sans">
              Propose a roundtable or sector dialogue
            </h2>
            <p className="text-sm text-neutral-600 font-technical">
              Member companies, regulators and academic institutions can coordinate programme enquiries directly with the IPSO Secretariat.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#1E5F2F] hover:bg-[#174A22] text-white text-sm font-semibold transition-colors shrink-0"
          >
            <span>Contact Secretariat</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
};
