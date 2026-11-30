import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck, Mail, MapPin } from 'lucide-react';
import { BRAND_INFO } from '../data/content';
import { RuixenGradientFooter, IPSO_WHITE_FOOTER_STOPS } from './ui/ruixen-gradient-footer';

export const Footer: React.FC = () => {
  return (
    <RuixenGradientFooter
      gradientHeight="42%"
      bars={13}
      blur={6}
      peak={0.94}
      valley={0.44}
      stops={IPSO_WHITE_FOOTER_STOPS}
      className="bg-[#FBFBFB] text-neutral-900 border-t border-neutral-200/90 pt-12 sm:pt-16 pb-6 overflow-hidden relative"
    >
      {/* Light Protective Layer & Fine Grid (Cleaned: Unverified decorative shape completely removed) */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
        {/* Architectural Subtle Grid */}
        <div className="absolute inset-0 bg-grid-subtle opacity-40" />

        {/* Soft top blend ensuring seamless transition from preceding page section */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#FBFBFB] via-[#FBFBFB]/95 to-transparent z-1" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 
          Top Grid — Moved upward with reduced top whitespace (pt-12 sm:pt-16).
          Clear horizontal gutters (gap-12 lg:gap-16) and breathing room above the lower gradient (pb-16 sm:pb-24).
        */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 pb-16 sm:pb-24 border-b border-neutral-200/80">
          
          {/* Brand Column (Col 1-5) */}
          <div className="md:col-span-5 space-y-6">
            <Link 
              to="/" 
              className="inline-block transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-lg" 
              aria-label="IPSO Home"
            >
              <img
                src="/logos/Full Color 1.svg"
                alt="IPSO - Innovative Pharmaceutical Services Organisation"
                className="h-9 sm:h-11 w-auto object-contain"
              />
            </Link>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#1E5F2F]/5 border border-[#1E5F2F]/15 text-xs font-semibold tracking-wider text-[#1E5F2F] font-technical">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1E5F2F]" />
              <span>{BRAND_INFO.brandLine}</span>
            </div>

            <p className="text-sm text-neutral-600 leading-relaxed max-w-md font-technical">
              {BRAND_INFO.footerDescription}
            </p>
          </div>

          {/* Site Directory (Col 6-8) */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-neutral-800 font-bold font-sans">
              Explore Destinations
            </h3>
            <ul className="space-y-3.5 text-sm font-technical">
              <li>
                <Link 
                  to="/" 
                  className="text-neutral-600 hover:text-[#1E5F2F] transition-colors flex items-center gap-1.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-sm"
                >
                  <span className="font-medium">Home</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#1E5F2F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/about" 
                  className="text-neutral-600 hover:text-[#1E5F2F] transition-colors flex items-center gap-1.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-sm"
                >
                  <span className="font-medium">About IPSO</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#1E5F2F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/membership" 
                  className="text-neutral-600 hover:text-[#1E5F2F] transition-colors flex items-center gap-1.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-sm"
                >
                  <span className="font-medium">Membership</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#1E5F2F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/focus-areas" 
                  className="text-neutral-600 hover:text-[#1E5F2F] transition-colors flex items-center gap-1.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-sm"
                >
                  <span className="font-medium">Focus Areas</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#1E5F2F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/insights" 
                  className="text-neutral-600 hover:text-[#1E5F2F] transition-colors flex items-center gap-1.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-sm"
                >
                  <span className="font-medium">Insights & Media</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#1E5F2F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/events" 
                  className="text-neutral-600 hover:text-[#1E5F2F] transition-colors flex items-center gap-1.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-sm"
                >
                  <span className="font-medium">Events</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#1E5F2F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className="text-neutral-600 hover:text-[#1E5F2F] transition-colors flex items-center gap-1.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-sm"
                >
                  <span className="font-medium">Contact Organisation</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#1E5F2F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Institutional Contact & Verification (Col 9-12) */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-neutral-800 font-bold font-sans">
              Official Engagement
            </h3>
            <div className="p-4 rounded-xl bg-white/95 border border-neutral-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.03)] space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#1E5F2F] shrink-0 mt-0.5" />
                <span className="text-neutral-700 text-xs font-technical">
                  IPSO Secretariat · Begumpet, Hyderabad, India
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#1E5F2F] shrink-0 mt-0.5" />
                <a 
                  href="mailto:director@ipso.in" 
                  className="text-neutral-700 hover:text-[#1E5F2F] transition-colors text-xs font-technical underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-xs"
                >
                  director@ipso.in
                </a>
              </div>
              <div className="pt-2 border-t border-neutral-100 flex items-center gap-2 text-xs text-neutral-600 font-technical">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1E5F2F]" />
                <span>Evidence-conscious industry body</span>
              </div>
            </div>

            <p className="text-xs text-neutral-500 leading-relaxed font-technical">
              IPSO is an industry representative body for India's CRDMO ecosystem, not a direct commercial service provider.
            </p>
          </div>
        </div>

        {/* 
          Bottom Copyright Strip:
          - Entire row rendered in 100% white (#FFFFFF) text for maximum crisp contrast over the lower foundation gradient.
          - Ample breathing room with pt-8 sm:pt-10 and pb-2.
        */}
        <div className="pt-8 sm:pt-10 pb-2 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-technical text-white">
          <p className="text-white font-medium drop-shadow-xs">
            © {new Date().getFullYear()} IPSO — Innovative Pharmaceutical Services Organisation. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-white/90 font-medium drop-shadow-xs">Indian Science. Global Impact.</span>
            <Link 
              to="/contact" 
              className="text-white hover:text-white/80 font-semibold underline underline-offset-4 decoration-white/50 hover:decoration-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xs"
            >
              Enquiries
            </Link>
          </div>
        </div>
      </div>
    </RuixenGradientFooter>
  );
};
