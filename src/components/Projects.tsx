import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, MapPin, User, ChevronRight, LayoutGrid, CheckCircle2, Quote, Scaling } from 'lucide-react';
import { Project } from '../types';

// Image paths
const HERO_LIVING = '/src/assets/images/hero_living_1779694208548.png';
const KITCHEN_BEFORE = '/src/assets/images/kitchen_before_1779694233974.png';
const KITCHEN_AFTER = '/src/assets/images/kitchen_after_1779694255368.png';
const PENTHOUSE_BEDROOM = '/src/assets/images/penthouse_bedroom_1779694282353.png';

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState('ALL');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const projectsData: Project[] = [
    {
      id: 'calcite-oasis',
      title: 'The Calcite Oasis Kitchen',
      category: 'REMODELLING',
      description: 'A structural overhaul converting a cluttered dark 1980s kitchen layout into a highly streamlined culinary laboratory crafted from premium natural marble and local white oak.',
      year: '2026',
      location: 'Hamptons, New York',
      client: 'Vanderbilt Estates Ltd.',
      heroImage: KITCHEN_AFTER,
      accentColor: 'from-amber-500/10 to-transparent',
      images: [
        KITCHEN_AFTER,
        PENTHOUSE_BEDROOM,
        'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1200&auto=format&fit=crop',
      ],
      beforeImage: KITCHEN_BEFORE,
      afterImage: KITCHEN_AFTER,
      quote: 'The level of execution inside the Calcite Oasis is legendary. It has completely transformed our morning experience.'
    },
    {
      id: 'gion-zen',
      title: 'The Gion Zen Penthouse',
      category: 'RESIDENTIAL',
      description: 'A master sanctuary in Kyoto prioritizing shadow, silence, and natural wood grain. Highly influenced by Japanese Sukiya-zukuri architecture paired with modern Western layouts.',
      year: '2025',
      location: 'Kyoto, Japan',
      client: 'The Hiroshi Group',
      heroImage: PENTHOUSE_BEDROOM,
      accentColor: 'from-amber-500/10 to-neutral-900/40',
      images: [
        PENTHOUSE_BEDROOM,
        HERO_LIVING,
        'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
      ],
      quote: 'To sleep inside this room feels like suspended animation. The wood fibers radiate a fragrant, peaceful forest aura.'
    },
    {
      id: 'brutal-elegance',
      title: 'The Brutal Resonance Hall',
      category: 'RESIDENTIAL',
      description: 'A double-height living room utilizing premium poured travertine walls, raw Boucle sofas, and textured plaster ceilings. Light is sculpted to fall in sharp, sensory slashes.',
      year: '2026',
      location: 'Cheltenham, United Kingdom',
      client: 'Dr. Arthur Sterling',
      heroImage: HERO_LIVING,
      accentColor: 'from-yellow-500/15 to-transparent',
      images: [
        HERO_LIVING,
        KITCHEN_AFTER,
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop',
      ],
      quote: 'A masterpiece of volume and physical mass. Every piece of raw concrete seems to breathe in the English afternoon.'
    },
    {
      id: 'onyx-haute',
      title: 'The Onyx Haute Dining Room',
      category: 'HOSPITALITY',
      description: 'A private dining establishment displaying customized backlit translucent onyx slabs, leather-clad acoustic wall panels, and bespoke brass chandeliers crafted by French metalsmiths.',
      year: '2025',
      location: 'Paris, France',
      client: 'Maison Noir Michelin Club',
      heroImage: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1200&auto=format&fit=crop',
      accentColor: 'from-amber-500/10 to-transparent',
      images: [
        'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1200&auto=format&fit=crop',
        HERO_LIVING,
        KITCHEN_AFTER
      ],
      quote: 'Our VIP diners are continually spellbound by the amber glow. It holds the luxury and intimacy of a candlelit cavern.'
    },
    {
      id: 'belgravia-atrium',
      title: 'Belgravia Light Atrium',
      category: 'COMMERCIAL',
      description: 'A multi-level office lobby renovation centered around an monumental helix staircase in hand-polished steel, balanced by acoustic floating wall slats made of sustainable forest ash.',
      year: '2024',
      location: 'London, United Kingdom',
      client: 'Vanguard Realty Partners',
      heroImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
      accentColor: 'from-amber-500/10 to-transparent',
      images: [
        'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
        HERO_LIVING,
      ],
      quote: 'The design elevated employee satisfaction and clients are immediately awed upon crossing our threshold.'
    }
  ];

  const categories = ['ALL', 'RESIDENTIAL', 'REMODELLING', 'HOSPITALITY', 'COMMERCIAL'];

  const filteredProjects = selectedFilter === 'ALL'
    ? projectsData
    : projectsData.filter(p => p.category === selectedFilter);

  return (
    <div className="bg-neutral-950 text-white min-h-screen pt-32 pb-24 relative">
      {/* Structural margins decorations */}
      <div className="absolute left-[8%] top-0 bottom-0 w-[1px] bg-white/2 pointer-events-none hidden lg:block" />
      <div className="absolute right-[8%] top-0 bottom-0 w-[1px] bg-white/2 pointer-events-none hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 md:px-16">
        
        {/* Header Section */}
        <div className="max-w-3xl flex flex-col gap-4 mb-20">
          <span className="text-amber-400 text-xs tracking-[0.25em] font-mono uppercase bg-amber-500/10 border border-amber-400/20 px-3.5 py-1.5 rounded self-start">
            CREATIVE MONUMENTS
          </span>
          <h1 className="text-4xl sm:text-6xl font-sans font-light tracking-tight text-white leading-tight">
            Selected Design Commissions
          </h1>
          <p className="text-neutral-400 text-sm md:text-base font-light leading-relaxed">
            Our portfolio captures private architectural developments and interior restyling campaigns built with artisan structural joinery, custom-sourced stones, and curated European design partnerships.
          </p>
        </div>

        {/* Filter Navigation Options */}
        <div className="flex flex-wrap items-center gap-2 border-b border-white/5 pb-6 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`px-5 py-2 rounded-full text-[10px] tracking-widest font-mono uppercase transition-all duration-300 cursor-pointer ${
                selectedFilter === cat
                  ? 'bg-amber-400 text-neutral-950 font-semibold'
                  : 'bg-neutral-900 text-neutral-400 border border-white/5 hover:border-amber-400/20 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto text-[10px] text-neutral-500 font-mono tracking-widest hidden sm:inline">
            SHOWING {filteredProjects.length} OF {projectsData.length} PORTFOLIO ITEMS
          </span>
        </div>

        {/* Projects Grid Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActiveProject(project)}
              className="group cursor-pointer flex flex-col gap-4 bg-neutral-900/10 border border-white/5 p-4 rounded-3xl hover:border-amber-400/20 hover:bg-neutral-900/30 transition-all duration-500"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-neutral-900">
                <div className="absolute inset-0 bg-neutral-950/20 group-hover:bg-neutral-950/0 transition-colors duration-500 z-10" />
                
                {/* Accent glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60 z-10" />
                
                <img
                  src={project.heroImage}
                  alt={project.title}
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-1000 ease-[0.16, 1, 0.3, 1]"
                  referrerPolicy="no-referrer"
                />

                {/* Floating tags */}
                <div className="absolute top-4 left-4 z-20 bg-black/50 backdrop-blur-md border border-white/10 px-3.5 py-1 text-[9px] tracking-widest text-neutral-300 font-mono rounded">
                  {project.category}
                </div>
                <div className="absolute bottom-4 left-4 z-20 flex items-center gap-1.5 text-[11px] font-mono text-neutral-300">
                  <MapPin className="w-3.5 h-3.5 text-amber-500" />
                  {project.location}
                </div>
              </div>

              <div className="flex justify-between items-start px-2 mt-1">
                <div className="flex flex-col gap-1.5">
                  <span className="text-amber-500 text-[10px] font-mono tracking-widest">{project.year} // COMMISSION</span>
                  <h3 className="text-xl font-sans font-light text-white group-hover:text-amber-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-neutral-400 text-xs font-light line-clamp-2 max-w-md">
                    {project.description}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-neutral-400 group-hover:text-amber-400 group-hover:border-amber-400/40 transition-colors shrink-0">
                  <ChevronRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Dynamic Slide-out Project Details Drawer/Modal Overlay */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex justify-end"
            onClick={() => setActiveProject(null)}
          >
            {/* Drawer Body content */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 200 }}
              className="w-full max-w-2xl bg-[#090909] h-full overflow-y-auto border-l border-white/5 flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Drawer Sticky Header */}
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-[#090909]/90 sticky top-0 z-30 backdrop-blur-md">
                <div className="flex flex-col">
                  <span className="text-[10px] text-amber-500 font-mono tracking-widest uppercase">DETAILED SPECIFICATION</span>
                  <span className="text-white text-base tracking-wider font-light uppercase">{activeProject.title}</span>
                </div>
                <button
                  onClick={() => setActiveProject(null)}
                  className="w-10 h-10 rounded-full border border-white/10 hover:border-amber-400/30 hover:bg-neutral-900 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Drawer Scrollable Body Content */}
              <div className="p-8 md:p-12 flex flex-col gap-8 flex-grow">
                {/* Project Hero Layout */}
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-neutral-900">
                  <img
                    src={activeProject.heroImage}
                    alt={activeProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Technical Overview metadata Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-neutral-900/40 p-6 rounded-2xl border border-white/5 font-mono text-xs">
                  <div className="flex flex-col gap-1">
                    <span className="text-neutral-500 uppercase tracking-widest text-[9px]">CLIENT</span>
                    <span className="text-neutral-200 mt-1 flex items-center gap-1.5 font-sans leading-tight">
                      <User className="w-3.5 h-3.5 text-amber-400" />
                      {activeProject.client}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-neutral-500 uppercase tracking-widest text-[9px]">LOCATION</span>
                    <span className="text-neutral-200 mt-1 flex items-center gap-1.5 font-sans leading-tight">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      {activeProject.location}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-neutral-500 uppercase tracking-widest text-[9px]">TIMELINE</span>
                    <span className="text-neutral-200 mt-1 flex items-center gap-1.5 font-sans leading-tight">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      {activeProject.year}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-neutral-500 uppercase tracking-widest text-[9px]">SERVICE</span>
                    <span className="text-neutral-200 mt-1 flex items-center gap-1.5 font-sans leading-tight">
                      <Scaling className="w-3.5 h-3.5 text-amber-400" />
                      {activeProject.category}
                    </span>
                  </div>
                </div>

                {/* Narrative Description segment */}
                <div className="flex flex-col gap-4 text-sm font-light leading-relaxed text-neutral-300">
                  <h4 className="text-white text-base font-normal tracking-wide">Design Intent & Core Concept</h4>
                  <p>{activeProject.description}</p>
                </div>

                {/* Bespoke Quote segment */}
                {activeProject.quote && (
                  <div className="border-l-2 border-amber-400/40 pl-6 my-2 py-1 flex flex-col gap-2 bg-neutral-900/10 rounded-r-xl p-4">
                    <Quote className="w-6 h-6 text-amber-500 opacity-60" />
                    <p className="text-neutral-200 text-sm font-extralight italic leading-relaxed">
                      "{activeProject.quote}"
                    </p>
                    <span className="text-[10px] uppercase tracking-wider font-mono text-neutral-500 mt-1">
                      — Verified Studio Client Statement
                    </span>
                  </div>
                )}

                {/* Subgallery of Project details */}
                <div className="flex flex-col gap-5 mt-4">
                  <h4 className="text-white text-base font-normal tracking-wide flex items-center gap-1.5">
                    <LayoutGrid className="w-4 h-4 text-amber-400" />
                    Commission Detail Snapshots
                  </h4>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {activeProject.images.map((img, i) => (
                      <div key={i} className="relative aspect-video w-full overflow-hidden rounded-xl bg-neutral-900">
                        <img
                          src={img}
                          alt="Bespoke furniture detail zoom"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Solid construction guarantee tags */}
                <div className="mt-4 pt-6 border-t border-white/5 flex flex-wrap gap-4 text-[10px] tracking-widest font-mono text-neutral-500">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    STRICT SUSTAINABILITY METRICS
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    CERTIFIED EUROPEAN LUMBER
                  </span>
                </div>
              </div>

              {/* Drawer bottom request actions */}
              <div className="p-6 border-t border-white/5 bg-black/40 sticky bottom-0 z-10 backdrop-blur-md flex justify-between items-center">
                <span className="text-xs text-neutral-400 font-sans font-light">Inspired by this case layout?</span>
                <button
                  onClick={() => {
                    setActiveProject(null);
                    // Locate custom actions
                    window.location.hash = '#contact'; 
                  }}
                  className="px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-500 text-neutral-950 text-xs tracking-wider font-semibold transition-colors duration-300"
                >
                  REPLICATE CONCEPT SECTIONS
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
