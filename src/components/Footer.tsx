import React, { useState } from 'react';
import { Award, Mail, Phone, MapPin, Instagram, ArrowRight, CornerDownRight, Shield, Heart } from 'lucide-react';
import { Page } from '../types';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-[#050505] text-neutral-400 border-t border-white/5 font-sans relative overflow-hidden">
      {/* Decorative vertical divider line style */}
      <div className="absolute left-[8%] top-0 bottom-0 w-[1px] bg-white/2 pointer-events-none hidden lg:block" />
      <div className="absolute right-[8%] top-0 bottom-0 w-[1px] bg-white/2 pointer-events-none hidden lg:block" />

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-6 py-20 lg:px-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Brand Description Column */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-full border border-amber-400/30">
              <Award className="w-4.5 h-4.5 text-amber-400" />
            </div>
            <span className="font-sans text-xl font-medium tracking-[0.2em] text-white">
              AURELIA
            </span>
          </div>
          
          <p className="text-neutral-400 text-sm font-light leading-relaxed">
            Crafting architectural narratives and sculptural spaces that balance bespoke luxury with quiet, sensory elegance. Our pursuit of perfection shapes some of the world's most distinguished private enclosures.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-3 mt-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/5 hover:border-amber-400/40 hover:bg-amber-400/5 text-neutral-300 hover:text-amber-400 flex items-center justify-center transition-all duration-300 group"
            >
              <Instagram className="w-4.5 h-4.5 group-hover:rotate-6 transition-transform" />
            </a>
            <a
              href="mailto:studio@aureliadesign.com"
              className="w-10 h-10 rounded-full border border-white/5 hover:border-amber-400/40 hover:bg-amber-400/5 text-neutral-300 hover:text-amber-400 flex items-center justify-center transition-all duration-300"
            >
              <Mail className="w-4.5 h-4.5" />
            </a>
            <a
              href="tel:+13234567890"
              className="w-10 h-10 rounded-full border border-white/5 hover:border-amber-400/40 hover:bg-amber-400/5 text-neutral-300 hover:text-amber-400 flex items-center justify-center transition-all duration-300"
            >
              <Phone className="w-4.5 h-4.5" />
            </a>
          </div>
        </div>

        {/* Global Showrooms Column */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="text-xs font-semibold tracking-[0.2em] text-neutral-100 font-mono flex items-center gap-2">
            <CornerDownRight className="w-4 h-4 text-amber-400" />
            GLOBAL SHOWROOMS
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-1.5 text-sm font-light">
              <span className="text-white font-medium text-xs tracking-wider">MAYFAIR STUDIO</span>
              <span className="text-xs text-neutral-500 font-mono">LONDON</span>
              <p className="text-neutral-400 text-xs leading-relaxed">
                24 Bruton Place, Mayfair<br />London W1J 6NP
              </p>
            </div>
            
            <div className="flex flex-col gap-1.5 text-sm font-light">
              <span className="text-white font-medium text-xs tracking-wider">TRIBECA ATELIER</span>
              <span className="text-xs text-neutral-500 font-mono">NEW YORK</span>
              <p className="text-neutral-400 text-xs leading-relaxed">
                420 Greenwich Street<br />New York, NY 10013
              </p>
            </div>

            <div className="flex flex-col gap-1.5 text-sm font-light sm:col-span-2">
              <span className="text-white font-medium text-xs tracking-wider">KYOTO SALON</span>
              <span className="text-xs text-neutral-500 font-mono">KYOTO</span>
              <p className="text-neutral-400 text-xs leading-relaxed">
                12 Gionmachi Minamigawa, Higashiyama-ku<br />Kyoto 605-0074
              </p>
            </div>
          </div>
        </div>

        {/* Elite Newsletter Form Column */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="text-xs font-semibold tracking-[0.2em] text-neutral-100 font-mono flex items-center gap-2">
            <CornerDownRight className="w-4 h-4 text-amber-400" />
            STUDIO GAZETTE
          </div>

          <p className="text-neutral-400 text-sm font-light leading-relaxed">
            Subscribe to receive private invitations to regional exhibition layouts, luxury home collections, and trend forecasts from our direct design partners.
          </p>

          <form onSubmit={handleSubscribe} className="relative mt-2">
            <div className="flex items-center border border-white/10 hover:border-amber-400/30 rounded-full p-1 bg-neutral-900/60 focus-within:border-amber-400/50 transition-colors duration-300">
              <input
                type="email"
                required
                placeholder="Enter email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent text-sm font-light text-white placeholder-neutral-600 focus:outline-none flex-grow px-4"
              />
              <button
                type="submit"
                className="w-8 h-8 rounded-full bg-amber-400 hover:bg-amber-500 text-neutral-900 flex items-center justify-center transition-all duration-300 focus:outline-none col-span-1"
                aria-label="Submit email"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            {subscribed && (
              <span className="absolute left-4 -bottom-6 text-[10px] text-amber-400 font-mono transition-opacity duration-500">
                ✓ Added to private guest list.
              </span>
            )}
          </form>
        </div>
      </div>

      {/* Sub-footer metadata bottom bar */}
      <div className="border-t border-white/5 bg-black/60 relative z-10 py-8 text-xs font-mono tracking-wider">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 flex flex-col md:flex-row justify-between items-center gap-4 text-neutral-500">
          <div className="text-center md:text-left">
            © {new Date().getFullYear()} AURELIA ATELIER. All Architectural Rights Reserved.
          </div>
          
          <div className="flex items-center gap-6">
            <button onClick={() => setCurrentPage('projects')} className="hover:text-amber-400 transition-colors">PROJECTS</button>
            <button onClick={() => setCurrentPage('services')} className="hover:text-amber-400 transition-colors">SERVICES</button>
            <button onClick={() => setCurrentPage('gallery')} className="hover:text-amber-400 transition-colors">GALLERY</button>
            <button onClick={() => setCurrentPage('contact')} className="hover:text-amber-400 transition-colors">REGISTRATION</button>
          </div>
          
          <div className="flex items-center gap-1.5 text-[11px] text-neutral-600">
            <Shield className="w-3.5 h-3.5" />
            SECURED CLIENT INTERFACE
          </div>
        </div>
      </div>
    </footer>
  );
}
