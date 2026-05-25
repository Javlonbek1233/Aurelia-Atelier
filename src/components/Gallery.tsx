import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Eye, SlidersHorizontal, MapPin } from 'lucide-react';
import { GalleryItem } from '../types';

// Sourced images
const HERO_LIVING = '/src/assets/images/hero_living_1779694208548.png';
const KITCHEN_AFTER = '/src/assets/images/kitchen_after_1779694255368.png';
const PENTHOUSE_BEDROOM = '/src/assets/images/penthouse_bedroom_1779694282353.png';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'residential' | 'commercial' | 'lighting' | 'furniture'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 'gal-1',
      image: HERO_LIVING,
      title: 'Bespoke Travertine Sanctuary',
      category: 'residential',
      location: 'Cheltenham, UK'
    },
    {
      id: 'gal-2',
      image: KITCHEN_AFTER,
      title: 'The Calcite Waterfall Island',
      category: 'residential',
      location: 'Hamptons, New York'
    },
    {
      id: 'gal-3',
      image: PENTHOUSE_BEDROOM,
      title: 'Minimalist Woven Bed Retreat',
      category: 'residential',
      location: 'Kyoto, Japan'
    },
    {
      id: 'gal-4',
      image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1200&auto=format&fit=crop',
      title: 'Acoustic Suede Dining Panel',
      category: 'furniture',
      location: 'Paris, France'
    },
    {
      id: 'gal-5',
      image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=1200&auto=format&fit=crop',
      title: 'Luminescent Gilded Pillar',
      category: 'lighting',
      location: 'Milan, Italy'
    },
    {
      id: 'gal-6',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
      title: 'Vanguard Glass Helical Staircase',
      category: 'commercial',
      location: 'London, UK'
    },
    {
      id: 'gal-7',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop',
      title: 'Sunlit Oak Library Shelving',
      category: 'furniture',
      location: 'Geneva, Switzerland'
    },
    {
      id: 'gal-8',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop',
      title: 'Sculptural Marble Vanity Basin',
      category: 'residential',
      location: 'Beverly Hills, California'
    },
    {
      id: 'gal-9',
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
      title: 'Matte Plaster Floating Fireplace',
      category: 'furniture',
      location: 'St. Moritz, Switzerland'
    }
  ];

  const filteredItems = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  const openLightbox = (id: string) => {
    const idx = galleryItems.findIndex(item => item.id === id);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % galleryItems.length);
    }
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + galleryItems.length) % galleryItems.length);
    }
  };

  const categories: { key: typeof activeCategory; label: string }[] = [
    { key: 'all', label: 'ALL VISUALS' },
    { key: 'residential', label: 'RESIDENCES' },
    { key: 'commercial', label: 'SPATIAL LOBBIES' },
    { key: 'lighting', label: 'LIGHTING MATRIX' },
    { key: 'furniture', label: 'HANDCRAFTED FURNITURE' }
  ];

  return (
    <div className="bg-neutral-950 text-white min-h-screen pt-32 pb-24 relative">
      {/* Structural layout outlines */}
      <div className="absolute left-[8%] top-0 bottom-0 w-[1px] bg-white/2 pointer-events-none hidden lg:block" />
      <div className="absolute right-[8%] top-0 bottom-0 w-[1px] bg-white/2 pointer-events-none hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 md:px-16">
        
        {/* Gallery introductory paragraph */}
        <div className="max-w-3xl flex flex-col gap-4 mb-20">
          <span className="text-amber-400 text-xs tracking-[0.25em] font-mono uppercase bg-amber-500/10 border border-amber-400/20 px-3.5 py-1.5 rounded self-start">
            STUDIO ATELIER ARCHIVE
          </span>
          <h1 className="text-4xl sm:text-6xl font-sans font-light tracking-tight text-white leading-tight">
            Premium Design Gallery
          </h1>
          <p className="text-neutral-400 text-sm md:text-base font-light leading-relaxed">
            A high-definition canvas demonstrating the interplay of raw travertine grains, ambient warm light emitters, custom brass casting, and curated materials across various global projects.
          </p>
        </div>

        {/* Categories filtration interface */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/5 pb-8 mb-12">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-5 py-2 rounded-full text-[10px] tracking-widest font-mono uppercase transition-all duration-300 cursor-pointer ${
                  activeCategory === cat.key
                    ? 'bg-amber-400 text-neutral-950 font-bold'
                    : 'bg-neutral-900 text-neutral-400 border border-white/5 hover:border-amber-400/20 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-neutral-500">
            <SlidersHorizontal className="w-4 h-4 text-amber-500" />
            <span>PORTFOLIO SHUFFLE FILTERED</span>
          </div>
        </div>

        {/* Masonry-like dynamic grids */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 auto-rows-auto">
          {filteredItems.map((item, index) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: index * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => openLightbox(item.id)}
              className="group relative overflow-hidden rounded-2xl bg-neutral-900 border border-white/5 cursor-pointer flex flex-col gap-3 p-3 hover:border-amber-400/20 transition-all duration-500"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-neutral-950">
                <div className="absolute inset-0 bg-neutral-950/20 group-hover:bg-neutral-950/0 transition-colors duration-300 z-10" />
                
                {/* Visual magnifier overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-amber-400 text-neutral-950 flex items-center justify-center scale-75 group-hover:scale-100 transition-all duration-500 shadow-2xl">
                    <Eye className="w-5 h-5 text-neutral-950" />
                  </div>
                </div>

                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-1000 ease-out"
                  referrerPolicy="no-referrer"
                />

                <div className="absolute top-3 left-3 z-20 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1 text-[8px] tracking-widest text-neutral-300 font-mono rounded">
                  {item.category.toUpperCase()}
                </div>
              </div>

              {/* Grid Label texts */}
              <div className="flex justify-between items-center px-1 mt-1">
                <div className="flex flex-col gap-1">
                  <h3 className="font-sans font-normal text-sm text-neutral-100 group-hover:text-amber-400 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1 text-[11px] font-mono text-neutral-500">
                    <MapPin className="w-3 h-3 text-amber-500" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal display */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-neutral-950/95 backdrop-blur-2xl flex flex-col justify-between p-6"
            onClick={closeLightbox}
          >
            {/* Upper control layout */}
            <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-20">
              <div className="flex flex-col text-neutral-300">
                <span className="text-[10px] text-amber-400 font-mono tracking-widest uppercase bg-amber-500/10 border border-amber-400/20 px-2.5 py-1 rounded-md self-start">
                  ATELIER ARCHIVE {lightboxIndex + 1} / {galleryItems.length}
                </span>
              </div>
              
              <button
                onClick={closeLightbox}
                className="w-12 h-12 rounded-full bg-neutral-900 border border-white/10 hover:border-amber-400/40 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Carousel image segment */}
            <div className="flex-grow flex items-center justify-center relative max-w-5xl mx-auto w-full group/box">
              
              {/* Left Arrow */}
              <button
                onClick={prevImage}
                className="absolute left-4 md:-left-12 z-20 w-12 h-12 rounded-full bg-neutral-900/60 hover:bg-neutral-900 border border-white/10 hover:border-amber-400/50 text-white flex items-center justify-center transition-all cursor-pointer shadow-xl"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="relative max-h-[70vh] w-full rounded-2xl overflow-hidden border border-white/5 shadow-2xl" onClick={e => e.stopPropagation()}>
                <img
                  src={galleryItems[lightboxIndex].image}
                  alt={galleryItems[lightboxIndex].title}
                  className="w-full h-full max-h-[70vh] object-contain bg-neutral-950"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Right Arrow */}
              <button
                onClick={nextImage}
                className="absolute right-4 md:-right-12 z-20 w-12 h-12 rounded-full bg-neutral-900/60 hover:bg-neutral-900 border border-white/10 hover:border-amber-400/50 text-white flex items-center justify-center transition-all cursor-pointer shadow-xl"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Lower Meta texts */}
            <div className="text-center flex flex-col items-center gap-2 z-10 text-neutral-300">
              <h4 className="text-white text-lg font-sans font-light tracking-wide uppercase">
                {galleryItems[lightboxIndex].title}
              </h4>
              <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-mono">
                <MapPin className="w-4 h-4 text-amber-500" />
                <span>{galleryItems[lightboxIndex].location}</span>
                <span className="mx-2 text-neutral-600">|</span>
                <span className="uppercase text-amber-400 font-medium">{galleryItems[lightboxIndex].category} division</span>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
