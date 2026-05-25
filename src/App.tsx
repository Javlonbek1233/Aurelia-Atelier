import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowUp } from 'lucide-react';
import { Page } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import Projects from './components/Projects';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Contact from './components/Contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor layout hashing for direct deep-linking clicks (like replicate concepts)
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#contact') {
        setCurrentPage('contact');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (window.location.hash === '#projects') {
        setCurrentPage('projects');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Runs on initial load too if hash is already present
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Monitor scroll height to conditionally reveal back-to-top buttons
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll back to top when page changes
  const changePage = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderActivePage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={changePage} />;
      case 'projects':
        return <Projects />;
      case 'services':
        return <Services />;
      case 'gallery':
        return <Gallery />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setCurrentPage={changePage} />;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col font-sans selection:bg-amber-400 selection:text-neutral-900 overflow-x-hidden">
      
      {/* 1. Global Translucent Nav Header */}
      <Navbar currentPage={currentPage} setCurrentPage={changePage} />

      {/* 2. Main content container wrapped inside exit/entrance motion states */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderActivePage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Global Signature Footer */}
      <Footer setCurrentPage={changePage} />

      {/* 4. Elegant Scrolling Top Hover circle */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-40 w-11 h-11 rounded-full bg-neutral-900 border border-white/10 hover:border-amber-400 text-amber-400 flex items-center justify-center cursor-pointer shadow-2xl backdrop-blur-md hover:scale-105 transition-transform"
            aria-label="Scroll to top of page"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Ambient luxury particle or watermark for luxury alignment */}
      <div className="fixed bottom-4 left-6 z-40 pointer-events-none hidden sm:flex items-center gap-1.5 text-[8.5px] font-mono text-neutral-600 uppercase tracking-widest bg-neutral-950/20 backdrop-blur-sm px-2.5 py-1 rounded border border-white/2">
        <Sparkles className="w-3 h-3 text-amber-500 animate-pulse" />
        <span>Vanguard Layout // Grid Stable</span>
      </div>

    </div>
  );
}
