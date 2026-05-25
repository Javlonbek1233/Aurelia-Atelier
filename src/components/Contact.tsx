import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle, ShieldAlert, BadgeInfo, BellRing, MapPin, Mail, Phone, Clock, FileCheck } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    projectType: 'Residential Penthouse',
    budget: '$250k — $500k',
    notes: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const budgetOptions = [
    '$100k — $250k',
    '$250k — $500k',
    '$500k — $1M',
    '$1M — $5M+',
  ];

  const projectTypes = [
    'Residential Penthouse',
    'Coastal Estate',
    'Culinary Layout',
    'Private Yacht / Commercial Lobby',
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const selectBudget = (option: string) => {
    setFormData((prev) => ({ ...prev, budget: option }));
  };

  const selectType = (option: string) => {
    setFormData((prev) => ({ ...prev, projectType: option }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Realistic server wait delay
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1800);
  };

  return (
    <div className="bg-neutral-950 text-white min-h-screen pt-32 pb-24 relative">
      {/* Visual background elements */}
      <div className="absolute left-[8%] top-0 bottom-0 w-[1px] bg-white/2 pointer-events-none hidden lg:block" />
      <div className="absolute right-[8%] top-0 bottom-0 w-[1px] bg-white/2 pointer-events-none hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 md:px-16">
        
        {/* Intro banner */}
        <div className="max-w-3xl flex flex-col gap-4 mb-20">
          <span className="text-amber-400 text-xs tracking-[0.25em] font-mono uppercase bg-amber-500/10 border border-amber-400/20 px-3.5 py-1.5 rounded self-start">
            REGISTRY & OUTPOSTS
          </span>
          <h1 className="text-4xl sm:text-6xl font-sans font-light tracking-tight text-white leading-tight">
            Initiate a Commission
          </h1>
          <p className="text-neutral-400 text-sm md:text-base font-light leading-relaxed">
            Every masterwork begins with a conversation. Let us understand the spatial challenges and sensory vision of your private enclave or estate renovation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Form Section */}
          <div className="lg:col-span-7 bg-neutral-900/40 border border-white/5 p-8 md:p-12 rounded-3xl relative">
            <h2 className="text-xl font-sans font-light tracking-wider text-white mb-8 flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-amber-500" />
              REGISTRATION DECK
            </h2>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-6"
                >
                  {/* Basic Inputs Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="fullName" className="text-[10px] tracking-widest text-neutral-400 font-mono">
                        FULL NAME *
                      </label>
                      <input
                        type="text"
                        required
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="e.g. Arthur Sterling"
                        className="bg-neutral-950/60 border border-white/10 rounded-xl px-4 py-3 text-sm font-light text-white focus:outline-none focus:border-amber-400/50 transition-colors"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-[10px] tracking-widest text-neutral-400 font-mono">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        required
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. sterling@vanguard.co.uk"
                        className="bg-neutral-950/60 border border-white/10 rounded-xl px-4 py-3 text-sm font-light text-white focus:outline-none focus:border-amber-400/50 transition-colors"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="phone" className="text-[10px] tracking-widest text-neutral-400 font-mono">
                        SECURED PHONE *
                      </label>
                      <input
                        type="tel"
                        required
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. +44 20 7946 0958"
                        className="bg-neutral-950/60 border border-white/10 rounded-xl px-4 py-3 text-sm font-light text-white focus:outline-none focus:border-amber-400/50 transition-colors"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="location" className="text-[10px] tracking-widest text-neutral-400 font-mono">
                        COMMISSION REGION *
                      </label>
                      <input
                        type="text"
                        required
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        placeholder="e.g. Mayfair, London"
                        className="bg-neutral-950/60 border border-white/10 rounded-xl px-4 py-3 text-sm font-light text-white focus:outline-none focus:border-amber-400/50 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Project Type Buttons Selector */}
                  <div className="flex flex-col gap-3">
                    <span className="text-[10px] tracking-widest text-neutral-400 font-mono">PROJECT SECTOR</span>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                      {projectTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => selectType(type)}
                          className={`px-3 py-2.5 rounded-xl border text-[10px] tracking-wider text-center font-mono cursor-pointer transition-all ${
                            formData.projectType === type
                              ? 'bg-amber-400 text-neutral-950 border-amber-400 font-bold'
                              : 'bg-neutral-950/60 border-white/10 text-neutral-400 hover:border-amber-400/30'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget Options Buttons Selector */}
                  <div className="flex flex-col gap-3">
                    <span className="text-[10px] tracking-widest text-neutral-400 font-mono">ESTIMATED CAPITAL ALLOCATION</span>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                      {budgetOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => selectBudget(opt)}
                          className={`px-3 py-2.5 rounded-xl border text-[10px] tracking-wider text-center font-mono cursor-pointer transition-all ${
                            formData.budget === opt
                              ? 'bg-amber-400 text-neutral-950 border-amber-400 font-bold'
                              : 'bg-neutral-950/60 border-white/10 text-neutral-400 hover:border-amber-400/30'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Narrative details */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="notes" className="text-[10px] tracking-widest text-neutral-400 font-mono">
                      CONCEPT DESCRIPTION & STRUCTURAL NEEDS
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={5}
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Detail initial layout dimensions, architectural themes desired, and required custom features..."
                      className="bg-neutral-950/60 border border-white/10 rounded-xl px-4 py-3 text-sm font-light text-white focus:outline-none focus:border-amber-400/50 transition-colors resize-none leading-relaxed"
                    />
                  </div>

                  {/* Privacy details */}
                  <div className="flex gap-2 text-[10px] font-mono text-neutral-500 leading-normal border-t border-white/5 pt-4">
                    <ShieldAlert className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                    <span>Your correspondence is fully protected by private non-disclosure and secure digital encryption standard protocols before storage in our records database.</span>
                  </div>

                  {/* Submit buttons */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 font-semibold text-xs tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-neutral-950 uppercase"
                  >
                    {loading ? (
                      <>
                        <div className="w-4.5 h-4.5 border-2 border-neutral-950 border-t-transparent rounded-full animate-spin" />
                        TRANSMITTING INQUIRY DETAILS...
                      </>
                    ) : (
                      <>
                        TRANSMIT SECURED DESIGN PROPOSAL
                        <Send className="w-4 h-4 text-neutral-950" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-container"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center py-12 gap-6"
                >
                  <div className="w-16 h-16 rounded-full bg-amber-400/10 border border-amber-400 text-amber-400 flex items-center justify-center animate-pulse">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <h3 className="text-2xl font-sans font-light text-white">Guest Registration Received</h3>
                    <p className="text-neutral-400 text-sm font-light max-w-md leading-relaxed">
                      Thank you, <span className="text-amber-400 font-medium">{formData.fullName}</span>. Your design directive file has been secured on our system. A project management representative will coordinate an assessment within three business hours.
                    </p>
                  </div>

                  <div className="bg-neutral-950/80 p-6 rounded-2xl border border-white/5 font-mono text-[10px] text-neutral-500 w-full max-w-md text-left flex flex-col gap-2.5 shadow-2xl">
                    <div className="flex justify-between">
                      <span>SECURED FILE CODE:</span>
                      <span className="text-neutral-300">#AUR-827-2026</span>
                    </div>
                    <div className="flex justify-between">
                      <span>REGISTRY LOCATION:</span>
                      <span className="text-neutral-300">{formData.location.toUpperCase()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>PROJECT ALLOCATION:</span>
                      <span className="text-neutral-300">{formData.budget}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>ESTIMATED REVIEW TIME:</span>
                      <span className="text-neutral-300">TODAY BEFORE 17:00 UTC</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-xs font-mono text-amber-400 hover:text-white transition-colors cursor-pointer border-b border-amber-400/20 hover:border-white pb-1"
                  >
                    ← REOPEN DECK FOR ALTERATIONS
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Contact specifications overview details */}
          <div className="lg:col-span-1" /> {/* Layout Spacer */}

          <div className="lg:col-span-4 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <span className="text-neutral-500 text-xs tracking-widest font-mono uppercase">OUTPOST CONTACTS</span>
              <h2 className="text-2xl font-sans font-light text-white tracking-tight">Direct Showrooms</h2>
              <div className="w-12 h-0.5 bg-amber-400" />
            </div>

            {/* Custom outpost cards */}
            <div className="flex flex-col gap-6 font-sans">
              
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full border border-white/5 bg-neutral-900 flex items-center justify-center shrink-0 text-amber-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="flex flex-col gap-1.5 text-xs font-light">
                  <span className="text-white font-medium text-xs tracking-wider">MAYFAIR STUDIO (LONDON)</span>
                  <p className="text-neutral-400 leading-relaxed">
                    24 Bruton Place, Mayfair, London W1J 6NP
                  </p>
                  <span className="text-neutral-500 font-mono tracking-wide">+44 20 7946 0958</span>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full border border-white/5 bg-neutral-900 flex items-center justify-center shrink-0 text-amber-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="flex flex-col gap-1.5 text-xs font-light">
                  <span className="text-white font-medium text-xs tracking-wider">TRIBECA ATELIER (NEW YORK)</span>
                  <p className="text-neutral-400 leading-relaxed">
                    420 Greenwich Street, New York, NY 10013
                  </p>
                  <span className="text-neutral-500 font-mono tracking-wide">+1 (323) 555-0192</span>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full border border-white/5 bg-neutral-900 flex items-center justify-center shrink-0 text-amber-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="flex flex-col gap-1.5 text-xs font-light">
                  <span className="text-white font-medium text-xs tracking-wider">KYOTO SALON (JAPAN)</span>
                  <p className="text-neutral-400 leading-relaxed">
                    12 Gionmachi Minamigawa, Kyoto 605-0074
                  </p>
                  <span className="text-neutral-500 font-mono tracking-wide">+81 75-555-2244</span>
                </div>
              </div>

            </div>

            {/* General inquiries info */}
            <div className="border-t border-white/5 pt-8 flex flex-col gap-4 text-xs text-neutral-400">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-500" />
                <span>general: <a href="mailto:studio@aureliadesign.com" className="text-white hover:text-amber-400 transition-colors">studio@aureliadesign.com</a></span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-500" />
                <span>direct line: <span className="text-white">+1 (800) 555-AURELIA</span></span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-500" />
                <span>studio hours: <span className="text-white">09:00 — 18:50 UTC</span></span>
              </div>
            </div>

            {/* Noble luxury Map decoration placeholder */}
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#090909] border border-white/5 mt-4 group">
              {/* Overlay with map coordinates styled */}
              <div className="absolute inset-0 bg-neutral-950/80 group-hover:bg-neutral-950/60 transition-colors z-10 flex flex-col justify-between p-4 font-mono text-[9px] text-neutral-500 leading-normal">
                <div className="flex justify-between items-center">
                  <span>WORLD GRID RADAR CONTROL</span>
                  <span className="text-emerald-500 flex items-center gap-1.5 animate-pulse">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                    SYSTEM OK
                  </span>
                </div>
                
                <div className="text-center flex flex-col items-center gap-1">
                  <BadgeInfo className="w-4.5 h-4.5 text-amber-500" />
                  <span className="text-neutral-300">INTERACTIVE LOCATION LAYERING</span>
                  <span>London 51.5°N | NY 40.7°W | JP 35.0°N</span>
                </div>

                <div className="text-right">
                  <span>MAPPING ATELIER CHUNKS ...</span>
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-amber-500 to-yellow-600 animate-shimmer" style={{ backgroundSize: '200% auto' }} />
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
