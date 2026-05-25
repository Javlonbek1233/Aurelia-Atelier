import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, Award } from 'lucide-react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems: { page: Page; label: string }[] = [
    { page: 'home', label: 'HOME' },
    { page: 'projects', label: 'PROJECTS' },
    { page: 'services', label: 'SERVICES' },
    { page: 'gallery', label: 'GALLERY' },
    { page: 'contact', label: 'CONTACT' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-neutral-950/80 backdrop-blur-xl border-b border-white/5 py-4 shadow-xl'
            : 'bg-transparent py-6 md:py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo / Brand Wordmark */}
          <button
            onClick={() => {
              setCurrentPage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-full border border-amber-400/30 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
              <Award className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform duration-500" />
            </div>
            <span className="font-sans text-lg font-medium tracking-[0.25em] text-white">
              AURELIA
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-10">
            {menuItems.map((item) => (
              <button
                key={item.page}
                onClick={() => setCurrentPage(item.page)}
                className="relative text-xs tracking-[0.2em] font-medium transition-colors duration-300 py-2 cursor-pointer col-span-1"
                style={{
                  color: currentPage === item.page ? '#F59E0B' : '#D4D4D4',
                }}
              >
                <span className="hover:text-white transition-colors duration-300">
                  {item.label}
                </span>
                
                {currentPage === item.page && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-amber-400"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Elite Call to Action */}
          <div className="hidden md:block">
            <button
              onClick={() => setCurrentPage('contact')}
              className="group flex items-center gap-2 px-5 py-2.5 rounded-full border border-amber-400/20 hover:border-amber-400/50 hover:bg-amber-400/10 text-white text-[11px] tracking-widest transition-all duration-300 cursor-pointer"
            >
              BOOK CONSULTATION
              <ArrowUpRight className="w-3.5 h-3.5 text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </button>
          </div>

          {/* Mobile Menu Trigger button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden text-white hover:text-amber-400 transition-colors cursor-pointer"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 bg-neutral-950/98 backdrop-blur-2xl md:hidden overflow-hidden flex flex-col justify-between"
          >
            <div className="p-6 flex justify-between items-center border-b border-white/5">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                <span className="font-sans text-base font-semibold tracking-[0.2em] text-white">
                  AURELIA
                </span>
              </div>
              
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-white hover:text-amber-400 transition-colors p-2"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="px-10 py-16 flex flex-col gap-8 justify-center items-center">
              {menuItems.map((item, index) => (
                <motion.button
                  key={item.page}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                  onClick={() => {
                    setCurrentPage(item.page);
                    setMobileMenuOpen(false);
                  }}
                  className="text-xl tracking-[0.25em] font-light hover:text-amber-400 transition-colors w-full text-center py-2"
                  style={{
                    color: currentPage === item.page ? '#F59E0B' : '#E5E5E5',
                  }}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>

            <div className="p-8 border-t border-white/5 flex flex-col gap-4 text-center items-center">
              <span className="text-[10px] tracking-widest text-neutral-500 font-mono">
                AURELIA INTERIOR ARCHITECTURE STUDIO
              </span>
              <button
                onClick={() => {
                  setCurrentPage('contact');
                  setMobileMenuOpen(false);
                }}
                className="w-full max-w-xs py-3.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-white text-xs tracking-widest font-medium transition-all duration-300"
              >
                BOOK CONSULTATION
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
