/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Mail, MapPin, Phone, CheckCircle, ArrowRight, ShieldAlert, Cpu, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ContactProps {
  consultationTrigger: number;
}

export default function Contact({ consultationTrigger }: ContactProps) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    solution: "hydraulic-stack",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  
  const nameInputRef = useRef<HTMLInputElement>(null);

  // Auto focus name input when header consultation button is clicked
  useEffect(() => {
    if (consultationTrigger > 0) {
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => {
          nameInputRef.current?.focus();
        }, 800);
      }
    }
  }, [consultationTrigger]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    if (!formState.name || !formState.email || !formState.phone) {
      setValidationError("Please populate all primary contact details (Name, Email, Phone).");
      return;
    }

    setIsSubmitting(true);
    // Simulate API connection submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setValidationError(null);
      setFormState({
        name: "",
        email: "",
        phone: "",
        solution: "hydraulic-stack",
        message: ""
      });
      // clear after 6 seconds
      setTimeout(() => setSubmitted(false), 6000);
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 bg-secondary text-white relative overflow-hidden">
      {/* Absolute Background Image Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1920"
          alt="High-Tech Mechanical Assembly Setup"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-[0.035] mix-blend-luminosity filter brightness-95"
        />
      </div>

      <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />
      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16 border-b border-white/5 pb-10">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-primary font-mono text-xs uppercase tracking-widest font-bold block">
              INDIVIDUALIZED B2B COMMERCIAL QUOTATIONS
            </span>
            <h2 className="text-white font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Request Structural Quotation
            </h2>
            <p className="text-slate-400 font-sans text-xs sm:text-sm lg:text-base font-light max-w-2xl leading-relaxed">
              Contact our sales desk directly. Whether you need a single residential hydraulic pallet stacker or a multi-car tower puzzle layout, our mechanical coordinators are ready to consult.
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <div className="bg-slate-900 border border-white/10 rounded-lg p-4 font-mono text-[10px] text-gray-500 scale-95 origin-right">
              <span>LATITUDE INDEX: 18.5204° N</span><br />
              <span>LONGITUDE INDEX: 73.8567° E</span><br />
              <span>OFFICE STATUS: ACTIVE SALES CONNECT</span>
            </div>
          </div>
        </div>

        {/* Dynamic Dual columns layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Panel: Coordinates structural details and CAD maps (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            <div className="space-y-6">
              
              {/* Corporate Office Pune Address card */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-primary/10 rounded border border-primary/30 flex items-center justify-center shrink-0 mt-1">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-primary font-display font-bold text-xs uppercase tracking-widest">
                    Corporate Head Office
                  </h4>
                  <p className="text-slate-300 font-sans text-xs sm:text-sm font-light leading-relaxed mt-1">
                    Continental Chambers, Office No. 18, <br />
                    Karve Road, Pune, Maharashtra
                  </p>
                </div>
              </div>

              {/* Manufacturing Plant Pune-Bangalore Address card */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-primary/10 rounded border border-primary/30 flex items-center justify-center shrink-0 mt-1">
                  <Cpu className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-primary font-display font-bold text-xs uppercase tracking-widest">
                    Manufacturing Factory
                  </h4>
                  <p className="text-slate-300 font-sans text-xs sm:text-sm font-light leading-relaxed mt-1">
                    Unit-1, Plot No. 12, <br />
                    Pune-Bangalore Highway, Shindewadi, <br />
                    Pune, Maharashtra
                  </p>
                </div>
              </div>

              {/* Email Connection Coordinates card */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-primary/10 rounded border border-primary/30 flex items-center justify-center shrink-0 mt-1">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-primary font-display font-bold text-xs uppercase tracking-widest">
                    Sales Office Mailbox
                  </h4>
                  <a
                    href="mailto:asiansalespune1@gmail.com"
                    className="text-[#FFB800] hover:text-white font-mono text-xs sm:text-sm transition-colors mt-1 block"
                  >
                    asiansalespune1@gmail.com
                  </a>
                </div>
              </div>

              {/* Direct Support hotline connection */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-primary/10 rounded border border-primary/30 flex items-center justify-center shrink-0 mt-1">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-primary font-display font-bold text-xs uppercase tracking-widest">
                    Hotline Sales Support
                  </h4>
                  <a
                    href="tel:+918149814981"
                    className="text-white hover:text-[#FFB800] font-sans font-extrabold text-sm sm:text-lg transition-colors mt-1 block tracking-wider"
                  >
                    +91 8149 8149 81
                  </a>
                </div>
              </div>

            </div>

            {/* Simulated Clean Blueprint Site Map design representation */}
            <div className="bg-[#0b0f19] rounded-xl border border-primary/25 p-5 relative overflow-hidden h-44 flex flex-col justify-between shadow-inner select-none">
              <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />
              
              <div className="flex justify-between items-center text-[8px] font-mono text-gray-500">
                <span>SECTOR: PUNE S-HIGHWAY CONNECT ROUTING</span>
                <span>GRID: AXIS-38</span>
              </div>

              {/* Vector schematic representing route map */}
              <div className="relative flex-grow flex items-center justify-center w-full h-full">
                <svg viewBox="0 0 420 120" className="w-full h-full">
                  {/* Diagonal Highway route */}
                  <line x1="20" y1="110" x2="400" y2="20" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
                  <line x1="20" y1="110" x2="400" y2="20" stroke="#F25207" strokeWidth="1" strokeDasharray="4 2" />
                  
                  {/* Office node highlight */}
                  <circle cx="150" cy="80" r="4" fill="#FFB800" stroke="#FFE9A3" strokeWidth="1" className="animate-ping" strokeLinecap="round" />
                  <circle cx="150" cy="80" r="4.5" fill="#FFB800" />
                  <text x="160" y="83" fill="#FFB800" fontSize="8px" fontWeight="bold" fontFamily="monospace">OFFICE (KARVE RD)</text>

                  {/* Factory node highlight */}
                  <circle cx="320" cy="40" r="4" fill="#10B981" stroke="#A7F3D0" strokeWidth="1" className="animate-ping" strokeLinecap="round" />
                  <circle cx="320" cy="40" r="4.5" fill="#10B981" />
                  <text x="330" y="43" fill="#10B981" fontSize="8px" fontWeight="bold" fontFamily="monospace">FACTORY (SHINDEWADI)</text>
                </svg>
              </div>

              <div className="flex justify-between items-center text-[8px] font-mono text-primary/80">
                <span>HIGHWAY 48 (PUNE-BANGALORE)</span>
                <span>STRUCTURAL AXIS: CALIBRATED</span>
              </div>
            </div>

          </div>

          {/* Right Panel: Clean Professional Contact Form (7 Cols) */}
          <div className="lg:col-span-7 bg-[#111827] rounded-xl border border-white/10 p-8 sm:p-10 shadow-2xl relative">
            
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  {validationError && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="bg-red-500/10 border-l-4 border-red-500 text-red-200 px-4 py-3 rounded text-xs font-mono"
                    >
                      {validationError}
                    </motion.div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    
                    {/* Name Input */}
                    <div className="space-y-1.5">
                      <label className="block text-slate-300 font-mono text-[10px] uppercase font-bold tracking-wider">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        ref={nameInputRef}
                        placeholder="e.g. Ramesh Joshi"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full bg-slate-900 border border-white/10 rounded px-4 py-3 placeholder-slate-500 focus:outline-none focus:border-primary text-xs sm:text-sm font-sans"
                        id="contact-inp-name"
                      />
                    </div>

                    {/* Email Input */}
                    <div className="space-y-1.5">
                      <label className="block text-slate-300 font-mono text-[10px] uppercase font-bold tracking-wider">
                        Business Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. joshi@industry.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full bg-slate-900 border border-white/10 rounded px-4 py-3 placeholder-slate-500 focus:outline-none focus:border-primary text-xs sm:text-sm font-sans"
                        id="contact-inp-email"
                      />
                    </div>

                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    
                    {/* Phone Input */}
                    <div className="space-y-1.5">
                      <label className="block text-slate-300 font-mono text-[10px] uppercase font-bold tracking-wider">
                        Phone Contact Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +91 98450 12345"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className="w-full bg-slate-900 border border-white/10 rounded px-4 py-3 placeholder-slate-500 focus:outline-none focus:border-primary text-xs sm:text-sm font-sans"
                        id="contact-inp-phone"
                      />
                    </div>

                    {/* Industrial Category selector dropdown */}
                    <div className="space-y-1.5">
                      <label className="block text-slate-300 font-mono text-[10px] uppercase font-bold tracking-wider">
                        Target Lift Assembly *
                      </label>
                      <select
                        value={formState.solution}
                        onChange={(e) => setFormState({ ...formState, solution: e.target.value })}
                        className="w-full bg-slate-900 border border-white/10 rounded px-4 py-3 focus:outline-none focus:border-primary text-xs sm:text-sm font-sans text-slate-300"
                        id="contact-inp-solution"
                      >
                        <option value="hydraulic-stack">Hydraulic Stack Parking Stacker</option>
                        <option value="puzzle-parking">Multi-level Puzzle Parking</option>
                        <option value="passenger-lift">Passenger Elevator Cab</option>
                        <option value="freight-lift">Heavy Industrial Freight Elevator</option>
                        <option value="escalators">Commercial Speed Escalators</option>
                        <option value="custom-scissores">Heavy Custom Hydraulic Scissors</option>
                      </select>
                    </div>

                  </div>

                  {/* Message Input box */}
                  <div className="space-y-1.5">
                    <label className="block text-slate-300 font-mono text-[10px] uppercase font-bold tracking-wider">
                      Specific site descriptions & footprint tolerances (Optional)
                    </label>
                    <textarea
                      rows={4}
                      placeholder="e.g. Requesting quote for 12 units of two-tier stack parking system for a commercial basement setup in Pune, with ceiling height of 3.4 meters..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full bg-slate-900 border border-white/10 rounded px-4 py-3 placeholder-slate-500 focus:outline-none focus:border-primary text-xs sm:text-sm font-sans"
                      id="contact-inp-message"
                    />
                  </div>

                  {/* Submission triggers button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary hover:bg-[#FFB800] text-secondary hover:text-black font-sans font-bold text-xs uppercase tracking-wider py-4 rounded transition-all shadow-lg flex items-center justify-center space-x-2 cursor-pointer"
                      id="btn-submit-contact"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                          <span>CONNECTING INDUSTRIAL DESK...</span>
                        </>
                      ) : (
                        <>
                          <span>Request a Quote (Secure Connect)</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center space-x-2 text-slate-500 font-mono text-[9px] pt-2">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>Your data is protected. Real-time sales coordinators are briefed immediately.</span>
                  </div>

                </motion.form>
              ) : (
                <motion.div
                  key="success-prompt"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 px-6 flex flex-col items-center justify-center text-center space-y-6"
                  id="contact-success-panel"
                >
                  <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-500 shadow-md">
                    <CheckCircle className="w-8 h-8 text-emerald-500 animate-pulse" />
                  </div>
                  
                  <div className="space-y-2">
                    <span className="text-[#FFB800] font-mono text-[10px] uppercase font-bold tracking-widest block">TELEMETRY SECURED</span>
                    <h3 className="font-display font-extrabold text-2xl text-white">Inquiry Transmitted Successfully</h3>
                    <p className="text-slate-400 font-sans text-xs sm:text-sm font-light max-w-md leading-relaxed mt-1">
                      Thank you. Your project dimensions have been routed directly to our Pune estimating desk. A sales coordinator will call your phone or send quote breakdowns within 4 business hours.
                    </p>
                  </div>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="border border-white/20 hover:border-primary bg-white/5 hover:bg-primary/10 text-white font-sans text-xs font-bold uppercase tracking-wider px-6 py-3 rounded transition-all cursor-pointer"
                  >
                    Send Another Ingress Memo
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>

      {/* =========================================================================
          3. FLOATING ACTION COMMUNICATIONS CONTROLS BUTTONS (WhatsApp & CALL)
          ========================================================================= */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3 shrink-0" id="floating-actions-desktop">
        
        {/* Call Now floating button */}
        <a
          href="tel:+918149814981"
          className="bg-primary text-secondary hover:bg-[#FFB800] p-3 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all text-xs border border-white/20"
          title="Dial Direct Sales Office"
        >
          <Phone className="w-5 h-5 text-secondary" />
        </a>

        {/* WhatsApp chat click indicator floating button */}
        <a
          href="https://wa.me/918149814981?text=Hello%20Asian%20Elevators%20and%20Escalators%2C%20I%20am%20interested%20in%20a%20hydraulic%20parking%20system%20/%20elevator%20quotation."
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-500 text-white hover:bg-emerald-400 p-3.5 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all relative group"
          title="Instant Connect on WhatsApp"
        >
          {/* Animated pulse halo ring */}
          <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-25" />
          
          <MessageSquare className="w-5 h-5" />
          
          {/* Custom tooltip hover item */}
          <span className="absolute right-14 bg-slate-900 border border-white/10 rounded px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase font-bold text-[#FFB800] whitespace-nowrap shadow-lg select-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none hidden sm:inline">
            WhatsApp Sales Desk
          </span>
        </a>

      </div>

    </section>
  );
}
