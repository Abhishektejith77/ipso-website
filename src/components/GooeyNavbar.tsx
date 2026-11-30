import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { IconSwap, IconSwapItem } from './ui/IconSwap';

// Six primary navigation links, with Contact serving as the primary right-aligned CTA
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
  const [scrollProgress, setScrollProgress] = useState(0); // 0 at top, 1 when scrolled >= 100px

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Track scroll position for smooth progressive fade of the logo
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          // Progress from 0 (at 0px) to 1 (at 90px)
          const p = Math.min(Math.max(y / 90, 0), 1);
          setScrollProgress(p);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const isContactActive = location.pathname === '/contact';

  // Logo opacity: 1 at top, fades to 0 at scrollProgress = 1
  const logoOpacity = Math.max(0, 1 - scrollProgress * 1.25);
  // Logo width collapse: starts collapsing after 20% scroll, down to 0 at 100%
  const logoWidthScale = Math.max(0, 1 - scrollProgress);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none transition-all duration-300">

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4 pb-3 flex items-center justify-between pointer-events-auto">
        
        {/* LEFT-ALIGNED: Clean Official IPSO Logo with progressive scroll-fade */}
        <div
          className="transition-all duration-300 ease-out overflow-hidden flex items-center"
          style={{
            opacity: logoOpacity,
            maxWidth: scrollProgress >= 0.99 ? '0px' : `${Math.round(240 * logoWidthScale)}px`,
            pointerEvents: logoOpacity < 0.1 ? 'none' : 'auto',
            transform: `scale(${0.92 + 0.08 * (1 - scrollProgress)}) translateY(${scrollProgress * -4}px)`,
            transformOrigin: 'left center',
          }}
          aria-hidden={logoOpacity < 0.1}
        >
          <Link
            to="/"
            tabIndex={logoOpacity < 0.1 ? -1 : 0}
            className="flex items-center py-1 transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-lg shrink-0"
            aria-label="IPSO Home"
          >
            <img
              src="/logos/Full Color 1.svg"
              alt="IPSO - Innovative Pharmaceutical Services Organisation"
              className="h-8 sm:h-9 w-auto object-contain hidden sm:block"
            />
            <img
              src="/logos/Main Color 0.svg"
              alt="IPSO Mark"
              className="h-7 w-auto object-contain sm:hidden"
            />
          </Link>
        </div>

        {/* If logo has completely faded away, add an empty placeholder or let right-group stay anchored */}
        {scrollProgress >= 0.99 && <div className="hidden sm:block" aria-hidden="true" />}

        {/* RIGHT-ALIGNED GROUP: Navigation Links + Single Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-3 ml-auto">
          
          {/* Desktop Navigation Links — Matching Contact CTA corner radius (rounded-lg / 8px) */}
          <nav
            className={`hidden md:flex items-center p-1.5 rounded-lg bg-white/95 backdrop-blur-xl border transition-all duration-300 ${
              scrollProgress > 0.2
                ? 'shadow-md border-neutral-300/80 bg-white/98' 
                : 'shadow-[0_2px_12px_rgba(0,0,0,0.03)] border-neutral-200/90'
            }`}
            aria-label="Primary Navigation"
          >
            <ul className="flex items-center gap-1 relative">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isActive = location.pathname === item.path;

                return (
                  <li key={item.path} className="relative">
                    <Link
                      to={item.path}
                      className={`relative z-10 px-4 py-2 text-sm font-medium tracking-tight rounded-md transition-colors duration-150 flex items-center gap-1.5 ${
                        isActive
                          ? 'text-white font-semibold'
                          : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100/80'
                      }`}
                    >
                      {item.name}
                    </Link>

                    {/* Active Fluid Spring Indicator (Matching rounded-md within rounded-lg strip) */}
                    {isActive && (
                      <motion.div
                        layoutId="active-nav-pill"
                        className="absolute inset-0 bg-[#1E5F2F] rounded-md shadow-xs -z-0"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* SINGLE RIGHT-ALIGNED CTA: Contact IPSO (Contemporary Architectural Rounded Rectangle) */}
          <Link
            to="/contact"
            className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] ${
              isContactActive
                ? 'bg-[#1E5F2F] text-white shadow-md'
                : 'bg-[#0D1117] text-white hover:bg-[#1E5F2F] border border-neutral-800'
            }`}
          >
            <span>Contact IPSO</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl bg-white/95 backdrop-blur-md border border-neutral-200/90 text-neutral-800 hover:text-[#1E5F2F] shadow-sm transition-colors focus-visible:ring-2 focus-visible:ring-[#1E5F2F]"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <IconSwap>
              <IconSwapItem key={mobileMenuOpen ? 'close' : 'open'}>
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </IconSwapItem>
            </IconSwap>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay / Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-50 pointer-events-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Slide-Down Sheet */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-3 sm:mx-4 mt-3 sm:mt-4 p-5 sm:p-6 bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-neutral-200/90 max-h-[88vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 sm:pb-6 border-b border-neutral-100">
                <img
                  src="/logos/Full Color 1.svg"
                  alt="IPSO"
                  className="h-7 sm:h-8 w-auto object-contain"
                />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-xl text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100 transition-colors focus-visible:ring-2 focus-visible:ring-[#1E5F2F]"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <ul className="py-4 sm:py-6 space-y-1.5 sm:space-y-2">
                {[...PRIMARY_NAV_ITEMS, { name: 'Contact IPSO', path: '/contact' }].map((item, index) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <motion.li
                      key={item.path}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04, duration: 0.2 }}
                    >
                      <Link
                        to={item.path}
                        className={`flex items-center justify-between px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl text-sm sm:text-base font-semibold transition-colors ${
                          isActive
                            ? 'bg-[#1E5F2F] text-white shadow-xs'
                            : 'text-neutral-800 hover:bg-neutral-50 hover:text-[#1E5F2F]'
                        }`}
                      >
                        <span>{item.name}</span>
                        {isActive && <span className="w-2 h-2 rounded-full bg-white" />}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              {/* Bottom Quick Info */}
              <div className="pt-4 sm:pt-6 border-t border-neutral-100 bg-[#FBFBFB] -mx-5 -mb-5 p-5 sm:-mx-6 sm:-mb-6 sm:p-6 rounded-b-2xl sm:rounded-b-3xl space-y-2">
                <p className="text-[11px] uppercase tracking-wider text-neutral-400 font-semibold font-technical">
                  Indian Science. Global Impact.
                </p>
                <p className="text-xs text-neutral-600 font-technical leading-relaxed">
                  Innovative Pharmaceutical Services Organisation representing India's CRDMO ecosystem.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
};
