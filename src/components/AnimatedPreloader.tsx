import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AnimatedPreloaderProps {
  onComplete: () => void;
}

export const AnimatedPreloader: React.FC<AnimatedPreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Check reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(false);
      onComplete();
      return;
    }

    // Check if already displayed in this tab session
    if (sessionStorage.getItem('ipso_preloader_seen')) {
      setIsVisible(false);
      onComplete();
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            sessionStorage.setItem('ipso_preloader_seen', 'true');
            setIsVisible(false);
            onComplete();
          }, 300);
          return 100;
        }
        // Swift organic progression
        const increment = Math.floor(Math.random() * 18) + 12;
        return Math.min(prev + increment, 100);
      });
    }, 90);

    return () => clearInterval(interval);
  }, [onComplete]);

  const handleSkip = () => {
    sessionStorage.setItem('ipso_preloader_seen', 'true');
    setIsVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            y: -30,
            transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0D1117] text-white px-6"
        >
          {/* Subtle background glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(242,101,34,0.12),transparent_65%)] pointer-events-none" />

          {/* Center Brand Group */}
          <div className="relative z-10 flex flex-col items-center text-center max-w-md w-full">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8"
            >
              <img 
                src="/logos/Main Color 0.svg" 
                alt="IPSO Logo" 
                className="h-14 sm:h-16 w-auto"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="space-y-2 mb-8"
            >
              <p className="text-xs uppercase tracking-[0.25em] text-[#F58357] font-semibold">
                INNOVATIVE PHARMACEUTICAL SERVICES ORGANISATION
              </p>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                One industry. A shared voice.
              </h2>
            </motion.div>

            {/* Progress bar */}
            <div className="w-56 h-1 bg-white/10 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-[#F26522] via-[#F58357] to-[#72B164]"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeInOut" }}
              />
            </div>

            <div className="mt-4 flex items-center justify-between w-56 text-xs text-neutral-400 font-technical">
              <span>CRDMO Ecosystem</span>
              <span>{progress}%</span>
            </div>
          </div>

          {/* Skip button for immediate accessible entry */}
          <button
            onClick={handleSkip}
            className="absolute bottom-8 right-8 text-xs tracking-wider uppercase text-neutral-400 hover:text-white px-3 py-1.5 rounded-md border border-neutral-700/60 hover:border-neutral-500 transition-colors focus-visible:ring-2 focus-visible:ring-[#F26522] font-technical"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
