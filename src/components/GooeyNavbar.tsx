import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { IconSwap, IconSwapItem } from './ui/IconSwap';

const PRIMARY_NAV_ITEMS = [
  { name: 'Home', path: '/' },
  { name: 'About IPSO', path: '/about' },
  { name: 'Membership', path: '/membership' },
  { name: 'Focus Areas', path: '/focus-areas' },
  { name: 'Insights & Media', path: '/insights' },
  { name: 'Events', path: '/events' },
];

export const GooeyNavbar: React.FC = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
          const p = Math.min(Math.max(y / 90, 0), 1);
          setScrollProgress(p);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('scroll', handleScroll, { passive: true, capture: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('scroll', handleScroll, { capture: true });
    };
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const isContactActive = location.pathname === '/contact';
  const isHome = location.pathname === '/';
  const isHeaderOpaque = !isHome || scrollProgress > 0.02;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-150 ${
        isHeaderOpaque
          ? 'bg-white border-b border-black/[0.08] pointer-events-auto'
          : 'pointer-events-none'
      }`}
      style={{ backgroundColor: isHeaderOpaque ? '#ffffff' : 'transparent' }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] lg:h-[72px] flex items-center justify-between pointer-events-auto">
        
        {/* Left: Official IPSO Logo */}
        <div className="flex items-center shrink-0">
          <Link
            to="/"
            className="flex items-center py-1 transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-lg shrink-0"
            aria-label="IPSO Home"
          >
            <img
              src="/logos/ipso-navbar-logo.svg"
              alt="IPSO — Innovative Pharmaceutical Services Organisation"
              className="h-7 xl:h-8 w-auto object-contain hidden lg:block"
            />
            <img
              src="/logos/Main Color 0.svg"
              alt="IPSO"
              className="h-7 w-auto object-contain lg:hidden"
            />
          </Link>
        </div>

        {/* Right: Quiet Navigation + Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-3 ml-auto">
          <nav
            className={`hidden lg:flex items-center p-1 rounded-lg bg-white/95 backdrop-blur-md border transition-colors duration-200 ${
              scrollProgress > 0.2
                ? 'border-black/15 shadow-[0_8px_24px_rgba(0,0,0,0.06)]'
                : 'border-black/10 shadow-[0_1px_2px_rgba(0,0,0,0.04)]'
            }`}
            aria-label="Primary Navigation"
          >
            <ul className="flex items-center gap-0.5 xl:gap-1 relative">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isActive = location.pathname === item.path;

                return (
                  <li key={item.path} className="relative">
                    <Link
                      to={item.path}
                      className={`relative z-10 px-2.5 xl:px-3.5 py-2 text-xs xl:text-sm font-medium rounded-md transition-colors duration-150 flex items-center whitespace-nowrap ${
                        isActive
                          ? 'text-white'
                          : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100/80'
                      }`}
                    >
                      {item.name}
                    </Link>

                    {isActive && (
                      <motion.div
                        layoutId="active-nav-pill"
                        className="absolute inset-0 bg-[#1E5F2F] rounded-md -z-0"
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link
            to="/contact"
            className={`hidden lg:inline-flex items-center gap-2 px-3.5 xl:px-4 py-2 xl:py-2.5 rounded-lg text-xs xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] cursor-pointer ${
              isContactActive
                ? 'bg-[#C94A0F] text-white'
                : 'bg-[#171717] text-white hover:bg-[#C94A0F]'
            }`}
          >
            <span>Contact Us</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-white/95 border border-black/10 text-neutral-800 hover:text-[#1E5F2F] shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-colors focus-visible:ring-2 focus-visible:ring-[#1E5F2F] cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <IconSwap>
              <IconSwapItem key={mobileMenuOpen ? 'close' : 'open'}>
                {mobileMenuOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
              </IconSwapItem>
            </IconSwap>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 pointer-events-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-neutral-950/50 backdrop-blur-xs"
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-4 mt-4 p-6 bg-white rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] border border-black/10 max-h-[88vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
                <img
                  src="/logos/ipso-navbar-logo.svg"
                  alt="IPSO"
                  className="h-7 w-auto object-contain"
                />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors focus-visible:ring-2 focus-visible:ring-[#1E5F2F]"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              <ul className="py-4 space-y-1.5">
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className={`flex items-center justify-between min-h-[48px] px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-[#1E5F2F] text-white'
                            : 'text-neutral-800 hover:bg-neutral-50 hover:text-[#1E5F2F]'
                        }`}
                      >
                        <span>{item.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-3 border-t border-black/[0.06]">
                <Link
                  to="/contact"
                  className={`flex items-center justify-center gap-2 w-full h-12 rounded-lg text-sm font-medium transition-colors ${
                    isContactActive
                      ? 'bg-[#C94A0F] text-white'
                      : 'bg-[#171717] text-white hover:bg-[#C94A0F]'
                  }`}
                >
                  <span>Contact Us</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
};
