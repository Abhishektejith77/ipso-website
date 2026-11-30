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

// Scroll to top upon navigating to a new destination
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [pathname]);

  return null;
};

export const App: React.FC = () => {
  const [preloaderDone, setPreloaderDone] = useState(false);

  return (
    <BrowserRouter>
      {/* Preloader */}
      <AnimatedPreloader onComplete={() => setPreloaderDone(true)} />

      {/* Main Website Wrapper */}
      <div className={`min-h-screen flex flex-col transition-opacity duration-500 ${
        preloaderDone ? 'opacity-100' : 'opacity-95'
      }`}>
        <ScrollToTop />
        <GooeyNavbar />

        {/* Dynamic Route Content */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/focus-areas" element={<FocusAreas />} />
            {/* Backward compatibility alias for /ecosystem */}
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
