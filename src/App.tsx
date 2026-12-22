import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { GooeyNavbar } from './components/GooeyNavbar';
import { Footer } from './components/Footer';
import { FloatingScrollToTop } from './components/FloatingScrollToTop';
import { AnimatedPreloader } from './components/AnimatedPreloader';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Membership } from './pages/Membership';
import { FocusAreas } from './pages/FocusAreas';
import { Insights } from './pages/Insights';
import { Events } from './pages/Events';
import { Contact } from './pages/Contact';

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (hash) {
      const targetId = hash.slice(1);
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
        }
      });
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [pathname, hash]);

  return null;
};

export const App: React.FC = () => {
  const [preloaderDone, setPreloaderDone] = useState(false);

  return (
    <BrowserRouter>
      {/* Keyboard accessibility skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#1E5F2F] focus:text-white focus:text-sm focus:font-medium focus:shadow-lg"
      >
        Skip to main content
      </a>

      <AnimatedPreloader onComplete={() => setPreloaderDone(true)} />

      <div className={`min-h-screen flex flex-col transition-opacity duration-300 ${
        preloaderDone ? 'opacity-100' : 'opacity-95'
      }`}>
        <ScrollToTop />
        <GooeyNavbar />

        <main id="main-content" className="flex-1" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/focus-areas" element={<FocusAreas />} />
            <Route path="/ecosystem" element={<Navigate to="/focus-areas" replace />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/events" element={<Events />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <FloatingScrollToTop />
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
