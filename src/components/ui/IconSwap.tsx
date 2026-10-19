import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IconSwapProps {
  children: React.ReactNode;
  className?: string;
}

export const IconSwap: React.FC<IconSwapProps> = ({ children, className = '' }) => {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        {children}
      </AnimatePresence>
    </div>
  );
};

export const IconSwapItem: React.FC<{ children: React.ReactNode; key: string }> = ({
  children,
  key,
}) => {
  return (
    <motion.div
      key={key}
      initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      exit={{ opacity: 0, scale: 0.8, rotate: 10 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-center justify-center"
    >
      {children}
    </motion.div>
  );
};
