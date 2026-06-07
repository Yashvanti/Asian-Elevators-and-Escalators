/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { AlertCircle, ShieldAlert, ShieldX, CheckSquare, Wrench, TrafficCone, Check } from "lucide-react";
import { motion } from "motion/react";

export default function SafetyInstructions() {
  
  // Stagger sequence configuration
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, rotateX: -6 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 14
      }
    }
  };

  const liVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  return (
    <section id="safety" className="py-24 bg-[#FFFEEB] border-y-8 border-dashed border-[#FFB800] select-none relative overflow-hidden">
      {/* Absolute Background Image Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1920"
          alt="Heavy Steel Structural Beams"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-[0.035] mix-blend-luminosity filter brightness-95"
        />
      </div>
      
      {/* Moving caution lines decorative details */}
      <div className="absolute top-2 left-0 right-0 h-1.5 opacity-20 bg-gradient-to-r from-transparent via-[#FFB800] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center space-x-2 bg-[#FFB800]/20 border border-[#FFB800]/50 px-4 py-1.5 rounded-full text-secondary font-mono text-xs font-extrabold uppercase tracking-widest mx-auto animate-pulse">
            <ShieldAlert className="w-4 h-4 text-[#FFB800]" />
            <span>SIEMENS-SCHINDLER VERIFIED COMPLIANCE</span>
          </div>
          <h2 className="text-secondary font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Equipment Safety Protocols
          </h2>
          <div className="w-16 h-1 w-fit bg-secondary rounded-full mx-auto" />
          <p className="text-slate-700 font-sans text-sm sm:text-base leading-relaxed font-light">
            Our vertical elevators and hydraulic mechanical stackers are integrated with multi-point physical lock relays. Strict adherence to operations protocols maximizes lifetime reliability.
          </p>
        </motion.div>

        {/* Warning cards grid with staggered sequentially animated entries */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16" 
          id="safety-warning-cards"
        >
          
          {/* Card 1: Installation Safety */}
          <motion.div
            variants={cardVariants}
            whileHover={{ 
              y: -8, 
              rotateY: 2,
              boxShadow: "0 25px 50px -12px rgba(255, 184, 0, 0.15)",
              borderColor: "#FFB800"
            }}
            className="bg-white rounded-xl border border-[#FFB800]/50 shadow-md p-6 relative overflow-hidden flex flex-col justify-between group cursor-pointer transition-colors duration-300"
          >
            {/* Corner Caution Stripe */}
            <div className="absolute top-0 right-0 w-20 h-1.5 bg-[#FFB800]" />
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3.5">
                <div className="w-11 h-11 bg-[#FFB800]/10 rounded-lg flex items-center justify-center border border-[#FFB800]/30 group-hover:bg-[#FFB800] group-hover:text-black transition-colors duration-300 shrink-0">
                  <TrafficCone className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="text-secondary font-display font-black uppercase text-xs sm:text-sm tracking-wider">
                  INSTALLATION SAFETY
                </h3>
              </div>

              <p className="text-slate-500 font-sans text-xs leading-relaxed font-light">
                Before anchoring machinery, civil foundation parameters must comply with high-tolerance grade slab standards.
              </p>

              {/* Staggered list items inside card */}
              <ul className="space-y-3 font-sans text-xs text-slate-700">
                <motion.li variants={liVariants} className="flex items-start space-x-2">
                  <span className="bg-emerald-50 text-emerald-600 rounded-full p-0.5 shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-emerald-500" />
                  </span>
                  <span><strong>Structural clearance:</strong> Sub-slab must endure up to 45 kN/m² dynamic load stresses.</span>
                </motion.li>
                <motion.li variants={liVariants} className="flex items-start space-x-2">
                  <span className="bg-emerald-50 text-emerald-600 rounded-full p-0.5 shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-emerald-500" />
                  </span>
                  <span><strong>Authorizations:</strong> Deployment must be approved by an on-site mechanical engineer.</span>
                </motion.li>
                <motion.li variants={liVariants} className="flex items-start space-x-2">
                  <span className="bg-emerald-50 text-emerald-600 rounded-full p-0.5 shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-emerald-500" />
                  </span>
                  <span><strong>Hydraulic lock inspect:</strong> Check all connections for absolute fluid retention.</span>
                </motion.li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 mt-6 font-mono text-[9px] text-[#EF4444] font-extrabold flex items-center gap-1">
              <ShieldX className="w-3.5 h-3.5 text-red-500" />
              <span>STRICT EN-81 REGULATORY NORMS</span>
            </div>
          </motion.div>

          {/* Card 2: Usage Guidelines */}
          <motion.div
            variants={cardVariants}
            whileHover={{ 
              y: -8, 
              rotateY: -2,
              boxShadow: "0 25px 50px -12px rgba(239, 68, 68, 0.15)",
              borderColor: "#EF4444"
            }}
            className="bg-white rounded-xl border border-red-500/20 shadow-md p-6 relative overflow-hidden flex flex-col justify-between group cursor-pointer transition-colors duration-300"
          >
            {/* Corner Caution Stripe */}
            <div className="absolute top-0 right-0 w-20 h-1.5 bg-red-500" />
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3.5">
                <div className="w-11 h-11 bg-red-500/10 rounded-lg flex items-center justify-center border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-colors duration-300 shrink-0">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-secondary font-display font-black uppercase text-xs sm:text-sm tracking-wider text-[#EF4444]">
                  OPERATOR USAGE
                </h3>
              </div>

              <p className="text-slate-500 font-sans text-xs leading-relaxed font-light">
                Drivers must respect dimensions and maximum weight classifications on upper stack carriages.
              </p>

              <ul className="space-y-3 font-sans text-xs text-slate-700">
                <motion.li variants={liVariants} className="flex items-start space-x-2">
                  <span className="bg-emerald-50 text-emerald-600 rounded-full p-0.5 shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-emerald-500" />
                  </span>
                  <span><strong>Approach slow:</strong> Hold entrance steering alignment speed below 5 km/h.</span>
                </motion.li>
                <motion.li variants={liVariants} className="flex items-start space-x-2">
                  <span className="bg-emerald-50 text-emerald-600 rounded-full p-0.5 shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-emerald-500" />
                  </span>
                  <span><strong>Disembark:</strong> Passengers must leave the bay before physical actuation occurs.</span>
                </motion.li>
                <motion.li variants={liVariants} className="flex items-start space-x-2">
                  <span className="bg-emerald-50 text-emerald-600 rounded-full p-0.5 shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-emerald-500" />
                  </span>
                  <span><strong>Clearance indicators:</strong> Follow the green light/red stop console signalings.</span>
                </motion.li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 mt-6 font-mono text-[9px] text-[#EF4444] font-extrabold flex items-center gap-1">
              <ShieldX className="w-3.5 h-3.5 text-red-500" />
              <span>IMMEDIATE VERTICAL HEIGHT TRUNCATE</span>
            </div>
          </motion.div>

          {/* Card 3: Maintenance Safety */}
          <motion.div
            variants={cardVariants}
            whileHover={{ 
              y: -8, 
              rotateY: 2,
              boxShadow: "0 25px 50px -12px rgba(16, 185, 129, 0.15)",
              borderColor: "#10B981"
            }}
            className="bg-white rounded-xl border border-slate-200 shadow-md p-6 relative overflow-hidden flex flex-col justify-between group cursor-pointer transition-colors duration-300"
          >
            {/* Corner Caution Stripe */}
            <div className="absolute top-0 right-0 w-20 h-1.5 bg-[#FFB800]" />
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3.5">
                <div className="w-11 h-11 bg-[#FFB800]/10 rounded-lg flex items-center justify-center border border-[#FFB800]/30 group-hover:bg-[#FFB800] group-hover:text-black transition-colors duration-300 shrink-0">
                  <Wrench className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="text-secondary font-display font-black uppercase text-xs sm:text-sm tracking-wider">
                  MAINTENANCE AUDITS
                </h3>
              </div>

              <p className="text-slate-500 font-sans text-xs leading-relaxed font-light">
                Complete scheduled technical audits periodically to maintain standard manufacturers warranties.
              </p>

              <ul className="space-y-3 font-sans text-xs text-slate-700">
                <motion.li variants={liVariants} className="flex items-start space-x-2">
                  <span className="bg-emerald-50 text-emerald-600 rounded-full p-0.5 shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-emerald-500" />
                  </span>
                  <span><strong>Audit interval:</strong> Trigger standard performance evaluations every 45 working days.</span>
                </motion.li>
                <motion.li variants={liVariants} className="flex items-start space-x-2">
                  <span className="bg-emerald-50 text-emerald-600 rounded-full p-0.5 shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-emerald-500" />
                  </span>
                  <span><strong>Mechanical locks check:</strong> Assert electromagnetic solenoids slide cleanly.</span>
                </motion.li>
                <motion.li variants={liVariants} className="flex items-start space-x-2">
                  <span className="bg-emerald-50 text-emerald-600 rounded-full p-0.5 shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-emerald-500" />
                  </span>
                  <span><strong>Gasket inspections:</strong> Confirm hydraulic oil and seals are intact.</span>
                </motion.li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 mt-6 font-mono text-[9px] text-primary font-extrabold flex items-center gap-1">
              <CheckSquare className="w-3.5 h-3.5 text-primary" />
              <span>CERTIFIED BY ASIAN CARE DIRECT</span>
            </div>
          </motion.div>

        </motion.div>

        {/* Highlighted Warning Banner with animated elements */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-red-600 text-white rounded-2xl border-2 border-red-500 py-6 px-8 flex flex-col md:flex-row items-center justify-between shadow-xl space-y-4 md:space-y-0 relative overflow-hidden" 
          id="safety-warning-banner"
        >
          {/* Subtle hazard stripes sliding effect */}
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-red-700 -skew-x-12 opacity-40 pointer-events-none" />
          
          <div className="flex items-center space-x-4 relative z-10 text-center md:text-left flex-col md:flex-row gap-2.5">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center shrink-0 border border-white/30 animate-pulse">
              <AlertCircle className="w-6 h-6 text-[#FFB800]" />
            </div>
            <div>
              <span className="text-[9px] font-mono tracking-widest text-[#FFB800] uppercase font-bold block">🚨 MANDATORY PRE-OPERATION RULE</span>
              <h4 className="text-white font-display font-bold text-sm sm:text-base tracking-wide">
                Strict Caution: Review manual procedures before operating hydraulic switches.
              </h4>
            </div>
          </div>

          <a
            href="#contact"
            className="relative z-10 bg-[#FFB800] hover:bg-white text-secondary font-mono text-xs font-bold uppercase tracking-widest px-6 py-3.5 rounded-lg transition-all shrink-0 hover:scale-105 active:scale-95 shadow-lg block text-center cursor-pointer"
          >
            Request Safety Walkthrough
          </a>
        </motion.div>

      </div>
    </section>
  );
}
