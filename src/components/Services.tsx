import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Compass, Star, Sun, Shield, Layers, HelpCircle, Sparkles, ChevronDown } from 'lucide-react';
import { Service } from '../types';

export default function Services() {
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);

  const servicesData: Service[] = [
    {
      id: 'spatial-architecture',
      title: 'Structural Architecture & Volumetrics',
      subtitle: 'GEOMETRIC COHERENCE AND AIRFLOW',
      description: 'We restructure internal walls to sculpt spatial light channels, elevating sightlines, ceiling proportions, and the layout circulation flow of your home.',
      features: [
        'Demolition layout planning & structural load audits',
        'Custom lightwells and architectural shadow-gap profiles',
        'Sightline optimization & customized layout vistas',
        'Multi-room structural flow restructuring'
      ],
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 'furniture-curation',
      title: 'Bespoke Millwork & Furniture Design',
      subtitle: 'ITALIAN AND FRENCH COUTURE FURNISHING',
      description: 'We sketch and engineer custom-engineered solid hardwood credenzas, fluted panels, brass handles, and custom sofas loomed directly with raw white boucle textile.',
      features: [
        'Bespoke walk-in wardrobe and kitchen millwork design',
        'Custom table and lounge seating fabrication',
        'Premium natural leather upholstery and custom brass handles',
        'Material integration audits for fine stones and exotic timber'
      ],
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 'lighting-scenography',
      title: 'Lighting Scenography & Luminescence',
      subtitle: 'ATMOSPHERE CONTROL AND RAY SHAPING',
      description: 'We orchestrate hidden architectural light-emitting diodes, warm custom sculptural chandeliers, and smart scene matrices corresponding to human circadian rhythms.',
      features: [
        'Sub-beam indirect LED channel integration plans',
        'Circadian-synchronized lutron lighting landscapes',
        'Decorative bespoke brass and alabaster fixture sourcing',
        'Reflective material ray audits for smooth matte finishes'
      ],
      image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 'curated-sourcing',
      title: 'Noble Material Sourcing Strategy',
      subtitle: 'GLOBAL RAW SPECIMENS SOURCING',
      description: 'We travel directly to Carrara and London stone yards to select specific marble slabs that align with your custom color palette and aesthetic vision.',
      features: [
        'Quarry-direct slab inspections and selection audits',
        'Vetted supplier coordinates in Milan and Paris ateliers',
        'Detailed moisture-reading and density reports of wood blocks',
        'Custom-dyed artisan silk carpet collaborations'
      ],
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop'
    }
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'Sensory discovery',
      description: 'We begin with an in-depth analytical interview at your estate or digital office. Rather than asking for styles, we test your tactile affinity for specific stones, woods, fabric thickness, and light densities to generate a sensory profile.'
    },
    {
      step: '02',
      title: 'Precision blueprinting',
      description: 'Our drafting floor generates comprehensive millwork and volumetric schematics. We create fully rendered spatial walkthroughs paired with custom timber samples sent directly to your residence for real-world atmospheric analysis.'
    },
    {
      step: '03',
      title: 'Material excise & calibration',
      description: 'We travel directly to regional processing houses to oversee wood sawing and coordinate block cuts. Every piece of travertine, oak, and brass is labeled with your commission signature before shipping to the design site.'
    },
    {
      step: '04',
      title: 'Artisanal union & handover',
      description: 'A dedicated site technician stands beside specialized stone joiners and furniture builders during the structural integration. We micromanage tolerances to the fraction of a millimeter, completing full bespoke setup and white-glove handover.'
    }
  ];

  const faqs = [
    {
      q: "Where do you fabricate your custom furniture modules?",
      a: "Our custom millwork, furniture, and metal parts are fabricated in long-term partner ateliers in Brianza, Italy, and Faubourg Saint-Antoine, Paris. These facilities utilize ancestral joinery and metal polishing methods combined with modern high-precision laser-cutting tooling."
    },
    {
      q: "Can you collaborate with our pre-selected building contractor?",
      a: "Yes. While we have a vetted cadre of ultra-premium general contractors, we routinely collaborate with our clients' existing luxury builders, supplying them with millimetric interior CAD files, material data sheets, and daily on-site architectural supervision."
    },
    {
      q: "What is your standard project execution timeline?",
      a: "Because of our focus on elite manual craft and quarry-direct procurement, a comprehensive estate remodeling campaign typically requires between 16 and 26 weeks. Minor single-sector commissions, such as private kitchen transformations, span 12 to 14 weeks."
    },
    {
      q: "Do you offer international consultation and remote planning?",
      a: "Yes. Our design division handles private real estate layouts globally. We travel directly for initial site metrics, structural analysis, and final key handover, maintaining secured digital design interfaces for spatial reviews during the interval."
    }
  ];

  return (
    <div className="bg-neutral-950 text-white min-h-screen pt-32 pb-24 relative">
      {/* Decorative architectural layout lines */}
      <div className="absolute left-[8%] top-0 bottom-0 w-[1px] bg-white/2 pointer-events-none hidden lg:block" />
      <div className="absolute right-[8%] top-0 bottom-0 w-[1px] bg-white/2 pointer-events-none hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 md:px-16">
        
        {/* Head Intro information section */}
        <div className="max-w-3xl flex flex-col gap-4 mb-24">
          <span className="text-amber-400 text-xs tracking-[0.25em] font-mono uppercase bg-amber-500/10 border border-amber-400/20 px-3.5 py-1.5 rounded self-start">
            SERVICES SCOPE
          </span>
          <h1 className="text-4xl sm:text-6xl font-sans font-light tracking-tight text-white leading-tight">
            Interior Architecture & Artistry
          </h1>
          <p className="text-neutral-400 text-sm md:text-base font-light leading-relaxed">
            Our luxury studio operates at the nexus of high engineering and visceral luxury. We serve as the sole architect, furniture curator, lighting director, and procurement executive for your residential development.
          </p>
        </div>

        {/* Core Services Detailed layouts */}
        <div className="flex flex-col gap-20 lg:gap-28 mb-32">
          {servicesData.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={service.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center`}
              >
                {/* Text Block */}
                <div className={`lg:col-span-6 flex flex-col gap-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <span className="text-amber-500 text-[10px] font-mono tracking-[0.25em] font-semibold">
                    {service.subtitle}
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-light text-white tracking-tight leading-snug">
                    {service.title}
                  </h2>
                  <p className="text-neutral-400 text-sm font-light leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Bullet Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                    {service.features.map((feat, idx) => (
                      <div key={idx} className="flex gap-2.5 items-start text-xs font-light text-neutral-300">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Cover representation Graphic */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-neutral-900 border border-white/5 shadow-2xl">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-60 pointer-events-none" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4-Step Curated Artisan Workflow */}
        <div className="border-t border-white/5 pt-24 mb-32">
          <div className="max-w-2xl flex flex-col gap-3 mb-16">
            <span className="text-neutral-500 text-xs tracking-widest font-mono uppercase">THE HANDOVER METRIC</span>
            <h2 className="text-3xl sm:text-4xl font-sans font-light text-white tracking-tight">
              Meticulous Lifecycle Strategy
            </h2>
            <p className="text-neutral-400 text-sm font-light">
              True bespoke crafting demands an absolute rejection of compromises. Here is how we manage each step of your residential interior transformation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {workflowSteps.map((ws) => (
              <div key={ws.step} className="bg-neutral-900/30 border border-white/5 p-8 rounded-2xl flex flex-col gap-5 relative hover:border-amber-400/20 transition-all duration-300">
                <span className="text-4xl font-sans font-extrabold text-amber-500/10 font-mono absolute top-4 right-6 select-none">
                  {ws.step}
                </span>
                <span className="text-xs text-amber-400 font-mono tracking-widest">PHASE {ws.step}</span>
                <h3 className="text-lg font-sans font-semibold text-white capitalize">{ws.title}</h3>
                <p className="text-neutral-400 text-xs leading-relaxed font-light">
                  {ws.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* VIP FAQ Accordion segment */}
        <div className="border-t border-white/5 pt-24 max-w-4xl mx-auto">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <HelpCircle className="w-6 h-6 text-amber-500" />
            <span className="text-neutral-500 text-xs tracking-widest font-mono uppercase">FREQUENT INQUIRIES</span>
            <h2 className="text-3xl font-sans font-light text-white tracking-tight">
              Curated Client FAQ
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, index) => {
              const isOpen = activeAccordion === index;
              return (
                <div
                  key={index}
                  className="bg-neutral-900/20 border border-white/5 rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setActiveAccordion(isOpen ? null : index)}
                    className="w-full p-6 text-left flex justify-between items-center bg-transparent cursor-pointer hover:bg-neutral-900/40"
                  >
                    <span className="text-sm font-sans font-medium text-neutral-100 pr-4">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-amber-400 shrink-0 transform transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <motion.div
                    initial={false}
                    animate={{ height: isOpen ? 'auto' : 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 border-t border-white/2 text-xs leading-relaxed font-light text-neutral-400">
                      {faq.a}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
