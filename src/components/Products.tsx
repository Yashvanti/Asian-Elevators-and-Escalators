/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Check, X, ShieldCheck, Database, ChevronRight, Cpu } from "lucide-react";
import { PRODUCTS_DATA, Product } from "../types";
import { motion, AnimatePresence } from "motion/react";

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Parent container grid stagger
  const gridVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 14 }
    }
  };

  return (
    <section id="solutions" className="py-24 bg-surface relative overflow-hidden">
      {/* Absolute Background Image Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img
          src="https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=1920"
          alt="Automated Showroom Garage Display"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-[0.035] mix-blend-luminosity filter brightness-95"
        />
      </div>

      {/* Light dot grid backgrounds */}
      <div className="absolute inset-0 dot-grid-dark opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <span className="text-primary font-mono text-xs uppercase tracking-widest font-bold block">
            CERTIFIED URBAN VERTICAL INFRASTRUCTURE
          </span>
          <h2 className="text-secondary font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight" id="solutions-heading">
            Our Machinery & Technical Solutions
          </h2>
          <div className="w-16 h-1 w-fit bg-primary rounded-full mx-auto" />
          <p className="text-slate-500 font-sans text-sm sm:text-base leading-relaxed font-light">
            Each heavy system is designed, fabricated, and rigorously tested in Pune. Engineered for maximum space optimization and unparalleled mechanical redundancy.
          </p>
        </motion.div>

        {/* Product Cards Grid with staggering transitions */}
        <motion.div 
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" 
          id="product-cards-grid"
        >
          {PRODUCTS_DATA.map((product) => (
            <motion.div
              variants={cardVariants}
              whileHover={{ 
                y: -10,
                boxShadow: "0 25px 50px -12px rgba(242, 82, 7, 0.12)",
                borderColor: "rgba(242, 82, 7, 0.3)"
              }}
              key={product.id}
              className="bg-white rounded-xl overflow-hidden border border-slate-150/80 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col group h-full relative card-shimmer border-trace"
              id={`prod-card-${product.id}`}
            >
              {/* Product Visual Container with hover image zoom */}
              <div className="relative h-48 sm:h-56 bg-slate-900 overflow-hidden shrink-0">
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-110 group-hover:opacity-90 transition-transform duration-700 ease-out"
                />
                
                {/* Visual scan line over image */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-10" />
                
                <span className="absolute bottom-4 left-4 text-[#FFB800] bg-black/70 border border-amber-500/40 font-mono text-[9px] uppercase tracking-widest font-extrabold px-2.5 py-1 rounded z-20">
                  IS-COMPLIANT CERTIFIED
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-grow flex flex-col justify-between relative z-20">
                <div className="space-y-4">
                  <h3 className="text-secondary font-display font-bold text-base sm:text-lg lg:text-xl group-hover:text-primary transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-slate-500 font-sans text-xs sm:text-sm leading-relaxed font-light line-clamp-2">
                    {product.shortDesc}
                  </p>

                  {/* Bullet points */}
                  <ul className="text-[12px] text-slate-600 font-sans space-y-2 pt-2 border-t border-slate-100">
                    {product.features.slice(0, 3).map((feat, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <span className="bg-primary/10 text-primary p-0.5 rounded-full shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-primary" />
                        </span>
                        <span className="truncate text-slate-600 font-light">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-mono tracking-widest font-bold uppercase">B2B DEPLOYMENT READY</span>
                  
                  {/* Button with hover icon rotation */}
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="text-primary hover:text-[#FFB800] text-xs font-mono font-bold uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer"
                    id={`btn-view-${product.id}`}
                  >
                    <span>View Specifications</span>
                    <motion.span 
                      transition={{ type: "spring", stiffness: 200 }}
                      className="inline-block group-hover:translate-x-1"
                    >
                      <ChevronRight className="w-4 h-4 text-primary" />
                    </motion.span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Pop-up modal specifications container */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true" id="modal-product-drawer">
            <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
              
              {/* Overlay background */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.85 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProduct(null)}
                className="fixed inset-0 bg-slate-950/80 transition-opacity"
              />

              {/* Centered screen helper */}
              <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 40 }}
                transition={{ type: "spring", damping: 20, stiffness: 100 }}
                className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full border border-white/20"
              >
                {/* Close Button banner */}
                <div className="absolute top-4 right-4 z-10">
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="bg-black/60 hover:bg-black text-white p-2 rounded-full hover:scale-110 active:scale-95 transition-all text-xs cursor-pointer"
                    aria-label="Close product details"
                    id="btn-close-modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12">
                  
                  {/* Left Column: Graphics and core certifications */}
                  <div className="md:col-span-5 bg-secondary relative min-h-[250px] md:min-h-full flex flex-col justify-between p-6 overflow-hidden">
                    <div className="absolute inset-0 blueprint-grid opacity-20 pointer-events-none" />
                    <img
                      src={selectedProduct.imageUrl}
                      alt={selectedProduct.title}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
                    />

                    {/* Cert header */}
                    <div className="relative z-10">
                      <div className="inline-flex items-center gap-1.5 bg-primary/20 border border-primary/30 text-primary-light px-2.5 py-1 rounded font-mono text-[9px] uppercase tracking-wider mb-3">
                        <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                        <span>IS 14665 TESTING SYSTEM</span>
                      </div>
                      <h4 className="text-white font-mono text-xs uppercase tracking-widest font-bold">{selectedProduct.title}</h4>
                      <p className="text-[10px] text-white/50 mt-1 uppercase font-mono tracking-widest font-extrabold">ENGINEERING SPEC SHEET</p>
                    </div>

                    {/* Cylinder blueprint block */}
                    <div className="relative z-10 bg-black/60 border border-white/10 rounded p-4 font-mono text-[10px] text-gray-300 space-y-1.5 mt-8">
                      <span className="text-primary text-[11px] block font-extrabold tracking-widest uppercase">HYDRAULIC REDUNDANCY</span>
                      <div>VALVE: Dual lock in-line choke</div>
                      <div>ROD: Hard-chromed heavy steel 80mm</div>
                      <div>FLUID: Anti-wear high-viscosity ISO-46</div>
                      <div className="text-[#FFB800] mt-2 font-bold uppercase tracking-wider">CYCLES DEPLOYED: 100% RELIABILITY</div>
                    </div>
                  </div>

                  {/* Right Column: Detailed parameters and long description */}
                  <div className="md:col-span-7 p-8 sm:p-10 space-y-6 max-h-[75vh] overflow-y-auto">
                    <div>
                      <span className="text-primary font-mono text-xs tracking-widest font-extrabold uppercase">
                        PRODUCT SPECIFICATIONS SHEET
                      </span>
                      <h3 className="text-secondary font-display text-2xl sm:text-3xl font-extrabold mt-1">
                        {selectedProduct.title}
                      </h3>
                    </div>

                    <p className="text-slate-600 font-sans text-xs sm:text-sm leading-relaxed font-light">
                      {selectedProduct.longDesc}
                    </p>

                    {/* Features list */}
                    <div className="space-y-2.5">
                      <h4 className="text-secondary font-display text-xs sm:text-sm font-bold uppercase tracking-widest text-primary">
                        Operational Safeguards:
                      </h4>
                      <ul className="grid grid-cols-1 gap-2">
                        {selectedProduct.features.map((feat, idx) => (
                          <li key={idx} className="flex items-start space-x-2 font-sans text-xs text-slate-600 leading-normal">
                            <span className="bg-primary/10 text-primary rounded-full shrink-0 p-0.5 mt-0.5 flex items-center justify-center">
                              <Check className="w-3 h-3 text-primary" />
                            </span>
                            <span className="font-light">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Specs Table */}
                    <div className="space-y-3 pt-4 border-t border-slate-100">
                      <h4 className="text-secondary font-display text-xs sm:text-sm font-bold uppercase tracking-wide text-slate-800 flex items-center gap-2">
                        <Database className="w-4 h-4 text-primary" />
                        <span>Mechanical Matrix Spec:</span>
                      </h4>
                      <div className="bg-surface rounded-lg overflow-hidden border border-slate-150/80 text-xs shadow-inner">
                        {Object.entries(selectedProduct.specs).map(([param, value], index) => (
                          <div
                            key={index}
                            className="grid grid-cols-12 py-2.5 px-4 font-sans border-b border-slate-100 last:border-0 hover:bg-slate-100/50 transition-colors"
                          >
                            <span className="col-span-5 font-bold text-slate-700">{param}</span>
                            <span className="col-span-7 font-mono text-slate-500 font-semibold">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA buttons */}
                    <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                      <a
                        href="#contact"
                        onClick={() => setSelectedProduct(null)}
                        className="flex-1 bg-primary hover:bg-[#FFB800] text-secondary hover:text-black font-sans font-bold text-xs uppercase tracking-widest py-4 rounded text-center transition-all cursor-pointer shadow-lg"
                      >
                        Request Quote
                      </a>
                      <button
                        onClick={() => setSelectedProduct(null)}
                        className="flex-shrink-0 border border-slate-200 hover:border-slate-400 font-sans text-xs font-bold uppercase tracking-wider text-slate-600 px-6 py-4 rounded hover:bg-slate-50 transition-all cursor-pointer"
                      >
                        Return
                      </button>
                    </div>
                  </div>

                </div>
              </motion.div>

            </div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
