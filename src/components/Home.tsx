import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Award, Compass, Eye, ShieldCheck, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Page } from '../types';
import BeforeAfter from './BeforeAfter';

// Image paths we retrieved from the generator
const HERO_LIVING = '/src/assets/images/hero_living_1779694208548.png';
const KITCHEN_BEFORE = '/src/assets/images/kitchen_before_1779694233974.png';
const KITCHEN_AFTER = '/src/assets/images/kitchen_after_1779694255368.png';
const PENTHOUSE_BEDROOM = '/src/assets/images/penthouse_bedroom_1779694282353.png';

interface HomeProps {
  setCurrentPage: (page: Page) => void;
}

export default function Home({ setCurrentPage }: HomeProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      image: HERO_LIVING,
      subtitle: 'VOL. I — LIVING SPACES',
      title: 'Warm Sanctuary of Natural Resonance',
      description: 'An architectural union of double-height travertine flutes, curved raw boucle linen, and radiant natural light filtered through custom-loomed silks.',
      accent: 'TRAVERTINE & BRASS',
    },
    {
      image: PENTHOUSE_BEDROOM,
      subtitle: 'VOL. II — PRIVATE RETREATS',
      title: 'Solitude Over the Floating Horizon',
      description: 'A master penthouse bedroom anchored by bespoke fluted oak paneling, woven fine cashmere sheets, and a foggy skyline framed with quiet structural lines.',
      accent: 'WHITE OAK & SILK',
    },
    {
      image: KITCHEN_AFTER,
      subtitle: 'VOL. III — CULINARY ARCHITECTURE',
      title: 'Symmetry of Modern Gastronomy',
      description: 'A fully integrated kitchen with white calcite marble waterfall islands, minimal handleless oak storage, and warm atmospheric luminescent strips.',
      accent: 'CALCITE MARBLE',
    },
  ];

  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 8500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemFade = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <div className="bg-neutral-950 text-white overflow-hidden">
      {/* 1. Large Parallax Hero Section */}
      <section className="relative h-screen w-full overflow-hidden bg-neutral-900 flex items-center">
        {/* Background slide view with smooth animations */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.98, opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Ambient vignette overlay for luxury text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/10 z-10" />
            <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-neutral-950 to-transparent z-10" />
            
            <img
              src={slides[activeSlide].image}
              alt={slides[activeSlide].title}
              className="w-full h-full object-cover origin-center"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>

        {/* Floating slider indicators */}
        <div className="absolute bottom-16 left-6 md:left-12 z-20 flex items-center gap-4">
          <div className="flex gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`h-[3px] rounded-full transition-all duration-500 cursor-pointer ${
                  activeSlide === idx ? 'w-10 bg-amber-400' : 'w-4 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
          <span className="text-[10px] font-mono text-neutral-400 tracking-widest pl-2">
            0{activeSlide + 1} / 0{slides.length}
          </span>
        </div>

        {/* Carousel slide controls */}
        <div className="absolute bottom-12 right-6 md:right-12 z-20 flex items-center gap-3">
          <button
            onClick={prevSlide}
            className="w-12 h-12 rounded-full border border-white/10 hover:border-amber-400/50 hover:bg-amber-400/10 text-white hover:text-amber-400 flex items-center justify-center transition-all duration-300 backdrop-blur-sm cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="w-12 h-12 rounded-full border border-white/10 hover:border-amber-400/50 hover:bg-amber-400/10 text-white hover:text-amber-400 flex items-center justify-center transition-all duration-300 backdrop-blur-sm cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Main Hero texts aligned with luxury grid */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full mt-16">
          <div className="max-w-2xl lg:max-w-3xl flex flex-col items-start gap-4 md:gap-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="flex flex-col items-start gap-3 md:gap-5"
              >
                <span className="text-amber-400 text-xs md:text-sm tracking-[0.3em] font-mono uppercase bg-amber-500/10 border border-amber-400/20 px-3.5 py-1.5 rounded">
                  {slides[activeSlide].subtitle}
                </span>

                <h1 className="text-4xl sm:text-5xl md:text-7xl font-sans font-light tracking-tight text-white leading-[1.1]">
                  {slides[activeSlide].title}
                </h1>

                <p className="text-neutral-300 text-sm md:text-base font-light leading-relaxed max-w-xl">
                  {slides[activeSlide].description}
                </p>

                <div className="flex flex-wrap items-center gap-6 mt-2 pt-2 border-t border-white/10 w-full">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-neutral-500 font-mono tracking-widest uppercase">ACCENT PALETTE</span>
                    <span className="text-xs text-amber-200 font-medium tracking-wider">{slides[activeSlide].accent}</span>
                  </div>
                  
                  <button
                    onClick={() => setCurrentPage('projects')}
                    className="ml-auto group flex items-center gap-2.5 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-neutral-950 font-medium py-3 px-6 rounded-full text-xs tracking-[0.2em] transition-all duration-300 cursor-pointer shadow-lg hover:shadow-amber-500/15"
                  >
                    EXPLORE ESTATE PORTFOLIO
                    <ArrowRight className="w-4 h-4 text-neutral-950 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 2. Bespoke Studio Values (Brand Pillars) */}
      <section className="py-24 bg-neutral-950 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-32">
            <span className="text-neutral-500 text-xs tracking-widest font-mono uppercase">THE CREATIVE DOGMA</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-light tracking-tight text-white leading-tight">
              Honoring the Silent Rhythm of Architecture
            </h2>
            <div className="w-16 h-0.5 bg-amber-400" />
            <p className="text-neutral-400 text-sm font-light leading-relaxed">
              We do not decorate rooms; we orchestrate structures. We reject fleeting aesthetics to compose spaces that develop character with age, focusing on original materials, architectural precision, and the bespoke design details of your residence.
            </p>
            <div className="mt-4">
              <button
                onClick={() => setCurrentPage('services')}
                className="group inline-flex items-center gap-2 text-xs text-amber-400 uppercase tracking-widest font-mono border-b border-amber-400/20 hover:border-amber-400/80 pb-1.5 transition-all"
              >
                OUR TAILORED WORK PROCESS
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-neutral-900/40 border border-white/5 p-8 rounded-2xl flex flex-col gap-5 hover:border-amber-400/10 transition-colors duration-300">
              <div className="w-12 h-12 rounded-full border border-amber-400/20 bg-amber-400/5 flex items-center justify-center text-amber-400">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-sans font-normal text-white tracking-wide">Bespoke Curation</h3>
              <p className="text-neutral-400 text-xs leading-relaxed font-light">
                Compositions curated exclusively for you. Every light fixture, hand-woven carpet, and marble slab is handpicked or fabricated by craft masters in Milan and Paris.
              </p>
            </div>

            <div className="bg-neutral-900/40 border border-white/5 p-8 rounded-2xl flex flex-col gap-5 hover:border-amber-400/10 transition-colors duration-300">
              <div className="w-12 h-12 rounded-full border border-amber-400/20 bg-amber-400/5 flex items-center justify-center text-amber-400">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-sans font-normal text-white tracking-wide">Architectural Integrity</h3>
              <p className="text-neutral-400 text-xs leading-relaxed font-light">
                We study natural light patterns, ceiling dimensions, and wind movement. Spatial geometries are micro-calibrated to deliver balance, openness, and easy motion.
              </p>
            </div>

            <div className="bg-neutral-900/40 border border-white/5 p-8 rounded-2xl flex flex-col gap-5 hover:border-amber-400/10 transition-colors duration-300">
              <div className="w-12 h-12 rounded-full border border-amber-400/20 bg-amber-400/5 flex items-center justify-center text-amber-400">
                <Eye className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-sans font-normal text-white tracking-wide">Sartorial Detail</h3>
              <p className="text-neutral-400 text-xs leading-relaxed font-light">
                Meticulous attention to unseen edges, shadow gaps, fluted textures, leather trims, and joinery lines. True luxury is whispered, felt upon second glance.
              </p>
            </div>

            <div className="bg-neutral-900/40 border border-white/5 p-8 rounded-2xl flex flex-col gap-5 hover:border-amber-400/10 transition-colors duration-300">
              <div className="w-12 h-12 rounded-full border border-amber-400/20 bg-amber-400/5 flex items-center justify-center text-amber-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-sans font-normal text-white tracking-wide">Noble Permanence</h3>
              <p className="text-neutral-400 text-xs leading-relaxed font-light">
                Utilizing ancient natural stones, full-grain leathers, solid brass, and sustainably sourced white oak that oxidize beautifully, creating a patina of high distinction.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Immersive Before/After Renovations Component Section */}
      <section className="py-24 bg-neutral-900/40 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-neutral-500 text-xs tracking-widest font-mono uppercase">RESTORATIONS & REMODELS</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-light tracking-tight text-white leading-tight">
                Case Study: The Calcite Oasis
              </h2>
            </div>
            
            <p className="text-neutral-400 text-sm font-light leading-relaxed max-w-md">
              Witness the bespoke transformation of an outdated dark 1980s kitchen design into a stunningly sleek, highly operational kitchen masterpiece centered on custom white oak and calcite countertops.
            </p>
          </div>

          {/* Mount Before/After Slider */}
          <div className="w-full">
            <BeforeAfter
              beforeImage={KITCHEN_BEFORE}
              afterImage={KITCHEN_AFTER}
              beforeLabel="OUTDATED CABIN REMODEL — 1983"
              afterLabel="AURELIA COMPLETED WORK — 2026"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-neutral-400 border-t border-white/5 pt-10">
            <div className="flex flex-col gap-1 text-sm font-light">
              <span className="text-white font-medium text-xs font-mono tracking-wider text-amber-400">CLIENT</span>
              <span>Private Resident, Hamptons Estate</span>
            </div>
            <div className="flex flex-col gap-1 text-sm font-light">
              <span className="text-white font-medium text-xs font-mono tracking-wider text-amber-400">COMPLETION DETAILS</span>
              <span>18-Week Full Architecture, Demolition, and Furnishing</span>
            </div>
            <div className="flex flex-col gap-1 text-sm font-light">
              <span className="text-white font-medium text-xs font-mono tracking-wider text-amber-400">DESIGN FOCUS</span>
              <span>White Calcite Marble, Fluted Oak Joinery, Gaggenau Suite</span>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Large Premium Testimonial of the Month */}
      <section className="py-28 bg-neutral-950 relative flex items-center justify-center text-center">
        {/* Decorative background blur overlay */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col gap-8 items-center">
          <span className="text-neutral-500 text-xs tracking-[0.25em] font-mono uppercase bg-neutral-900 border border-white/5 px-4 py-1.5 rounded-full">
            ESTATE VERDICT
          </span>
          
          <blockquote className="text-2xl sm:text-3xl md:text-4xl font-sans font-extralight text-neutral-100 leading-normal tracking-wide">
            "Aurelia did not just redesign our coastal estate—they redefined how we experience the passage of the day. The play of sunrise on the sand-textured walls and the absolute purity of the timber connections is a masterpiece of quiet luxury."
          </blockquote>
          
          <div className="flex flex-col gap-1">
            <cite className="text-sm font-normal text-white not-italic tracking-wider uppercase">Alexandra & Luc von Bergmann</cite>
            <span className="text-xs text-neutral-500 font-mono">BEL GRAVIA PENTHOUSE, LONDON</span>
          </div>
        </div>
      </section>

      {/* 5. Minimal CTA to initiate Contact / Consultation */}
      <section className="py-24 bg-gradient-to-t from-black to-neutral-950 border-t border-white/5 text-center relative">
        <div className="max-w-4xl mx-auto px-6 flex flex-col items-center gap-8">
          <span className="text-amber-400 text-xs tracking-widest font-mono">CURATED INVITATION</span>
          <h2 className="text-3xl sm:text-5xl font-sans font-light tracking-tight text-white leading-tight">
            Interested in Transforming Your Residence?
          </h2>
          <p className="text-neutral-400 text-sm md:text-base font-light max-w-xl leading-relaxed">
            We accept a limited portfolio of commissions annually to maintain our strict standard of bespoke artisan detailing and executive architectural management.
          </p>
          <button
            onClick={() => setCurrentPage('contact')}
            className="group mt-2 px-8 py-4 rounded-full bg-white hover:bg-neutral-100 text-neutral-950 text-xs tracking-[0.25em] font-semibold transition-all duration-300 cursor-pointer flex items-center gap-2"
          >
            REQUEST INTRODUCTORY DESIGN REASSESSMENT
            <ArrowUpRight className="w-4 h-4 text-neutral-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </button>
        </div>
      </section>
    </div>
  );
}
