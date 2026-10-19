import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export const FloatingScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Reset visibility immediately upon route transition
    setVisible(false);

    let ticking = false;
    let observer: IntersectionObserver | null = null;

    // Helper to evaluate scroll depth
    const checkScrollFallback = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      // Fallback threshold: if scrolled past 420px, reveal button
      setVisible(scrollY > 420);
    };

    // Locate the first major content section or hero section on the current page
    // (Every page in the IPSO codebase begins with a main header/hero section)
    const topHeroSection = document.querySelector('main section:first-of-type') || 
                           document.querySelector('main > div:first-child');

    if (topHeroSection && 'IntersectionObserver' in window) {
      // Observe the bottom edge of the top/hero section:
      // When the top section is intersecting with the top portion of the viewport, the user is still in the hero -> hide button.
      // Once the top section has scrolled completely past the top of the viewport -> reveal button.
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          // When the hero/top section is no longer visible in viewport (or scrolled past), show button
          const isPastHero = !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
          setVisible(isPastHero);
        },
        {
          root: null,
          threshold: 0,
        }
      );

      observer.observe(topHeroSection);
    } else {
      // Reliable scroll listener fallback
      const handleScroll = () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            checkScrollFallback();
            ticking = false;
          });
          ticking = true;
        }
      };

      window.addEventListener('scroll', handleScroll, { passive: true });
      checkScrollFallback();

      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }

    // Also attach a lightweight scroll listener to handle scrolling back up to top smoothly
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY || document.documentElement.scrollTop;
          if (scrollY <= 120) {
            setVisible(false);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [pathname]);

  const scrollToTop = () => {
    // Check user preference for reduced motion
    const prefersReducedMotion = 
      typeof window !== 'undefined' && 
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="scroll-to-top"
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.95 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-6 sm:bottom-7 sm:right-7 z-40"
          style={{
            // Respect mobile safe-area insets
            marginBottom: 'env(safe-area-inset-bottom, 0px)',
            marginRight: 'env(safe-area-inset-right, 0px)',
          }}
        >
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="group relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/95 text-neutral-800 hover:text-[#1E5F2F] border border-neutral-200/90 hover:border-[#1E5F2F]/40 shadow-[0_4px_16px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_20px_rgba(30,95,47,0.12),0_2px_6px_rgba(0,0,0,0.04)] backdrop-blur-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] focus-visible:ring-offset-2"
          >
            <ArrowUp className="w-5 h-5 text-neutral-700 group-hover:text-[#1E5F2F] transition-transform duration-200 group-hover:-translate-y-0.5" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
