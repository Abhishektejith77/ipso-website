import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Clock } from 'lucide-react';
import { BRAND_INFO, IPSO_OFFICES } from '../data/content';
import { RuixenGradientFooter, IPSO_WHITE_FOOTER_STOPS } from './ui/ruixen-gradient-footer';

const ORGANISATION_LINKS = [
  { name: 'About IPSO', to: '/about' },
  { name: 'Membership', to: '/membership' },
  { name: 'Events', to: '/events' },
  { name: 'Contact Us', to: '/contact' },
];

const WORK_LINKS = [
  { name: 'Home', to: '/' },
  { name: 'Focus Areas', to: '/focus-areas' },
  { name: 'Insights & Media', to: '/insights' },
];

export const Footer: React.FC = () => {
  return (
    <RuixenGradientFooter
      gradientHeight="22%"
      bars={13}
      blur={6}
      peak={0.94}
      valley={0.44}
      stops={IPSO_WHITE_FOOTER_STOPS}
      className="bg-[#FAFAFA] text-neutral-900 border-t border-black/[0.08] pt-14 sm:pt-16 pb-6 overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        {/* Main Structured Grid — 3 clear zones for zero cognitive load */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 sm:pb-16 border-b border-black/[0.08]">
          
          {/* Zone 1: Institutional Identity & Statutory Trust (Col 1-5) */}
          <div className="md:col-span-5 space-y-4">
            <Link 
              to="/" 
              className="inline-block transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-lg" 
              aria-label="IPSO Home"
            >
              <img
                src="/logos/ipso-navbar-logo.svg"
                alt="IPSO — Innovative Pharmaceutical Services Organisation"
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-neutral-600 leading-relaxed max-w-md font-technical">
              {BRAND_INFO.footerDescription}
            </p>

            <p className="text-xs text-neutral-500 font-technical pt-1">
              {BRAND_INFO.registration}
            </p>
          </div>

          {/* Zone 2: Grouped Navigation — Reduces vertical scan effort (Col 6-8) */}
          <div className="md:col-span-3 grid grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-neutral-900 font-sans">
                Organisation
              </h3>
              <ul className="space-y-2.5 text-sm font-technical">
                {ORGANISATION_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link 
                      to={link.to} 
                      className="text-neutral-600 hover:text-[#1E5F2F] transition-colors inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-medium text-neutral-900 font-sans">
                Sector Work
              </h3>
              <ul className="space-y-2.5 text-sm font-technical">
                {WORK_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link 
                      to={link.to} 
                      className="text-neutral-600 hover:text-[#1E5F2F] transition-colors inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Zone 3: Direct Contact & Verified Offices (Col 9-12) */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-medium text-neutral-900 font-sans">
              Secretariat
            </h3>
            <div className="p-5 rounded-xl bg-white border border-black/[0.08] space-y-3.5 text-sm">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#1E5F2F] shrink-0" strokeWidth={1.5} />
                <a 
                  href={`mailto:${IPSO_OFFICES.contact.email}`} 
                  className="text-neutral-900 font-medium hover:text-[#1E5F2F] transition-colors text-sm font-technical underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-xs"
                >
                  {IPSO_OFFICES.contact.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="text-neutral-600 text-xs leading-relaxed font-technical">
                  {IPSO_OFFICES.secretariat.address}
                </span>
              </div>

              <div className="pt-2.5 border-t border-black/[0.06] flex items-center gap-2 text-xs text-neutral-500 font-technical">
                <Clock className="w-3.5 h-3.5 text-neutral-400 shrink-0" strokeWidth={1.5} />
                <span>{IPSO_OFFICES.contact.responseTarget}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Trust Anchor Bar */}
        <div className="pt-8 pb-2 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs font-technical text-white text-center sm:text-left">
          <p className="text-white font-medium leading-relaxed">
            © {new Date().getFullYear()} IPSO — Innovative Pharmaceutical Services Organisation
          </p>
          <div className="flex items-center gap-6">
            <Link 
              to="/about" 
              className="py-2 text-white/90 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xs"
            >
              Governance
            </Link>
            <Link 
              to="/contact" 
              className="py-2 text-white hover:text-white/85 font-medium underline underline-offset-4 decoration-white/50 hover:decoration-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xs"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </RuixenGradientFooter>
  );
};
