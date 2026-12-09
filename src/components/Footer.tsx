import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { BRAND_INFO, IPSO_OFFICES } from '../data/content';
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
      className="bg-[#FAFAFA] text-neutral-900 border-t border-black/[0.08] pt-16 pb-6 overflow-hidden relative"
    >
      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
        <div className="absolute inset-0 bg-grid-subtle opacity-40" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#FAFAFA] via-[#FAFAFA]/95 to-transparent z-1" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 pb-16 sm:pb-24 border-b border-black/[0.08]">
          
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <Link 
              to="/" 
              className="inline-block transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-lg" 
              aria-label="IPSO Home"
            >
              <img
                src="/logos/ipso-navbar-logo.svg"
                alt="IPSO — Innovative Pharmaceutical Services Organisation"
                className="h-9 sm:h-10 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-neutral-600 leading-relaxed max-w-md font-technical">
              {BRAND_INFO.footerDescription}
            </p>
          </div>

          {/* Site Directory */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-sm font-medium text-neutral-900 font-sans">
              Pages
            </h3>
            <ul className="space-y-3 text-sm font-technical">
              {[
                { name: 'Home', to: '/' },
                { name: 'About IPSO', to: '/about' },
                { name: 'Membership', to: '/membership' },
                { name: 'Focus Areas', to: '/focus-areas' },
                { name: 'Insights & Media', to: '/insights' },
                { name: 'Events', to: '/events' },
                { name: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link 
                    to={link.to} 
                    className="text-neutral-600 hover:text-[#1E5F2F] transition-colors inline-flex items-center gap-1.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-sm"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#1E5F2F] transition-colors" strokeWidth={1.5} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-sm font-medium text-neutral-900 font-sans">
              Secretariat
            </h3>
            <div className="p-5 rounded-xl bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.04)] space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="text-neutral-600 text-xs leading-relaxed font-technical">
                  {IPSO_OFFICES.secretariat.address}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-neutral-500 shrink-0" strokeWidth={1.5} />
                <a 
                  href={`mailto:${IPSO_OFFICES.contact.email}`} 
                  className="text-neutral-700 hover:text-[#1E5F2F] transition-colors text-xs font-technical underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-xs"
                >
                  {IPSO_OFFICES.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-8 pb-2 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-technical text-white">
          <p className="text-white font-medium">
            © {new Date().getFullYear()} IPSO — Innovative Pharmaceutical Services Organisation
          </p>
          <Link 
            to="/contact" 
            className="text-white hover:text-white/80 font-medium underline underline-offset-4 decoration-white/50 hover:decoration-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xs"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </RuixenGradientFooter>
  );
};
