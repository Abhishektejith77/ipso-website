import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_INFO, IPSO_OFFICES } from '../data/content';

const ORGANISATION_LINKS = [
  { name: 'About IPSO', to: '/about' },
  { name: 'Leadership', to: '/about#leadership' },
  { name: 'Membership', to: '/membership' },
  { name: 'Events', to: '/events' },
  { name: 'Contact Us', to: '/contact' },
];

const WORK_LINKS = [
  { name: 'Focus Areas', to: '/focus-areas' },
  { name: 'Policy engagement', to: '/insights#policy' },
  { name: 'Publications', to: '/insights#publications' },
  { name: 'News', to: '/insights#news' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#164422] text-[#D4E8D9]">
      {/* Two-tone IPSO brand ribbon */}
      <div
        className="h-1.5 w-full"
        style={{ background: 'linear-gradient(90deg, #F26522 0% 30%, #1E5F2F 30% 100%)' }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Column 1: Identity & Registration */}
          <div className="lg:col-span-5 space-y-4">
            <Link
              to="/"
              className="inline-block bg-white rounded-xl px-3.5 py-2.5 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="IPSO Home"
            >
              <img
                src="/logos/ipso-navbar-logo.svg"
                alt="IPSO — Innovative Pharmaceutical Services Organisation"
                className="h-8 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-[#D4E8D9] leading-relaxed max-w-md font-technical">
              {BRAND_INFO.footerDescription}
            </p>

            <p className="text-xs text-[#B9D2BF] font-technical">
              {BRAND_INFO.registration}
            </p>
          </div>

          {/* Column 2: Organisation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white font-sans">Organisation</h3>
            <ul className="space-y-1.5 text-sm font-technical">
              {ORGANISATION_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-block py-0.5 text-[#D4E8D9] hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our work */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white font-sans">Our work</h3>
            <ul className="space-y-1.5 text-sm font-technical">
              {WORK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-block py-0.5 text-[#D4E8D9] hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Secretariat */}
          <div className="lg:col-span-3 space-y-2.5 text-sm font-technical">
            <h3 className="text-sm font-semibold text-white font-sans">Secretariat</h3>
            <a
              href={`mailto:${IPSO_OFFICES.contact.email}`}
              className="inline-block font-medium text-white hover:text-[#FBC8B4] transition-colors underline underline-offset-4 decoration-white/30"
            >
              {IPSO_OFFICES.contact.email}
            </a>
            <p className="text-xs text-[#D4E8D9] leading-relaxed">
              #347, 3rd Floor, ALT.F Coworking, Mayur Marg, Begumpet, Hyderabad 500016
            </p>
            <p className="text-xs text-[#B9D2BF]">
              {IPSO_OFFICES.contact.responseTarget}
            </p>
          </div>
        </div>

        {/* Legal bottom bar */}
        <div className="mt-10 pt-5 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#B9D2BF] font-technical text-center sm:text-left pr-0 sm:pr-14 lg:pr-0">
          <span>© {new Date().getFullYear()} {BRAND_INFO.name} — {BRAND_INFO.fullName}</span>
          <div className="flex items-center gap-5">
            <Link to="/about#governance" className="hover:text-white transition-colors">
              Governance
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
