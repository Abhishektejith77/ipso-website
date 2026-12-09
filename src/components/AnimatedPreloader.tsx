import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AnimatedPreloaderProps {
  onComplete: () => void;
}

export const AnimatedPreloader: React.FC<AnimatedPreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || sessionStorage.getItem('ipso_preloader_seen')) {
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
          }, 260);
          return 100;
        }
        const increment = Math.floor(Math.random() * 18) + 12;
        return Math.min(prev + increment, 100);
      });
    }, 80);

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
            y: -16,
            transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } 
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAFAFA] text-neutral-900 px-6"
        >
          <div className="relative z-10 flex flex-col items-center text-center max-w-md w-full">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8"
            >
              <img 
                src="/logos/ipso-navbar-logo.svg" 
                alt="IPSO" 
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </motion.div>

            {/* Progress bar */}
            <div className="w-56 h-1 bg-neutral-200 rounded-full overflow-hidden">
              <div
                className="h-full transition-[width] duration-150 ease-out"
                style={{
                  width: `${progress}%`,
                  backgroundColor: progress < 50 ? '#F26522' : '#1E5F2F',
                }}
              />
            </div>

            <div className="mt-3 flex items-center justify-end w-56 text-xs text-neutral-500 font-technical tabular-nums">
              <span>{progress}%</span>
            </div>
          </div>

          <button
            onClick={handleSkip}
            className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 text-xs font-medium text-neutral-600 hover:text-neutral-900 px-3 py-2 rounded-lg border border-black/10 bg-white transition-colors focus-visible:ring-2 focus-visible:ring-[#1E5F2F] font-technical"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
