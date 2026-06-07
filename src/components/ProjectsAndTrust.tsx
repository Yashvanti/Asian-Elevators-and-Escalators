/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Award, ShieldCheck, MapPin } from "lucide-react";
import { PROJECTS_DATA, TESTIMONIALS_DATA } from "../types";
import { motion, AnimatePresence } from "motion/react";

export default function ProjectsAndTrust() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const categories = [
    "All",
    "Residential Projects",
    "Commercial Buildings",
    "Shopping Complexes",
    "Corporate Offices",
    "Industrial Installations"
  ];

  const filteredProjects = activeCategory === "All"
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === activeCategory);

  const prevTestimonial = () => {
    setTestimonialIdx((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setTestimonialIdx((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  const certifications = [
    { title: "ISO 9001:2015 Approved", desc: "Rigorous corporate structural manufacturing benchmarks" },
    { title: "IS 14665 Compliance Registered", desc: "Indian safety standard for vertical lifts & guide rails" },
    { title: "CE Mechanical Stamp Certified", desc: "European structural and electrical integrity approvals" }
  ];

  const clientLogos = [
    { name: "Vardhman Builders", loc: "Pune" },
    { name: "Megacity Retail", loc: "Mumbai" },
    { name: "MIDC Heavy Indust.", loc: "Maharashtra" },
    { name: "Solitaire Towers", loc: "Bengaluru" },
    { name: "Prestige Estates", loc: "Goa" }
  ];

  // Grid Stagger configurations
  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1, 
      transition: { type: "spring", stiffness: 80, damping: 14 } 
    }
  };

  return (
    <section id="projects" className="py-24 bg-surface select-none relative overflow-hidden">
      {/* Absolute Background Image Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920"
          alt="Modern Tower Glass Framework"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-[0.035] mix-blend-luminosity filter brightness-95"
        />
      </div>

      {/* Background vector highlights */}
      <div className="absolute inset-0 dot-grid-dark opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* =========================================================================
            1. PROJECTS PORTFOLIO
            ========================================================================= */}
        <div className="space-y-12 border-b border-slate-200/60 pb-20 mb-20">
          
          {/* Section title */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto space-y-4"
          >
            <span className="text-primary font-mono text-xs uppercase tracking-widest font-extrabold block">
              PORTFOLIO OF INSTALLED MACHINERY
            </span>
            <h2 className="text-secondary font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-none">
              Featured Client Deployments
            </h2>
            <div className="w-16 h-1 bg-primary rounded-full mx-auto" />
            <p className="text-slate-500 font-sans text-sm sm:text-base leading-relaxed font-light">
              Explore heavy structural machinery and vertical mobility layouts constructed throughout major commercial complexes, high-rise basements, and shopping hubs.
            </p>
          </motion.div>

          {/* Category Switcher Rail */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pb-4" id="portfolio-categories-rail">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full font-display text-[10px] sm:text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? "bg-primary text-secondary font-semibold shadow-md scale-105"
                    : "bg-white border border-slate-150/80 text-slate-500 hover:border-slate-350 hover:bg-slate-50"
                }`}
                id={`btn-proj-cat-${cat.toLowerCase().replace(/ /g, "-")}`}
              >
                {cat === "All" ? "ALL SCHEMES" : cat.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Masonry Category Portfolio Grid */}
          <motion.div 
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" 
            id="portfolio-projects-grid"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  variants={itemVariants}
                  whileHover={{ 
                    y: -10,
                    boxShadow: "0 25px 50px -12px rgba(242, 82, 7, 0.12)",
                    borderColor: "rgba(242, 82, 7, 0.3)"
                  }}
                  key={project.id}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl border border-slate-150/70 transition-all duration-350 group cursor-pointer relative flex flex-col h-full card-shimmer border-trace"
                  id={`proj-card-${project.id}`}
                >
                  {/* Photo with zoom bounds */}
                  <div className="relative h-60 overflow-hidden bg-slate-900 shrink-0">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 saturate-50 group-hover:saturate-100"
                    />
                    
                    {/* Dark gradient mask details */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-300 z-10" />
                    
                    {/* Location Badge */}
                    <div className="absolute top-4 left-4 bg-black/70 border border-white/20 text-white flex items-center space-x-1 px-3 py-1.5 rounded font-mono text-[9px] uppercase tracking-widest z-20 font-bold">
                      <MapPin className="w-3.5 h-3.5 text-primary animate-pulse" />
                      <span>{project.location}</span>
                    </div>

                    {/* Metadata Year badge */}
                    <div className="absolute bottom-4 right-4 bg-primary text-secondary font-mono text-[9.5px] uppercase tracking-widest font-extrabold px-3 py-1 rounded z-20">
                      DEPLOYED: {project.year}
                    </div>
                  </div>

                  {/* Body textual details that slide up slightly */}
                  <div className="p-6 flex-grow flex flex-col justify-between relative z-20">
                    <div className="space-y-2">
                      <span className="text-[10px] text-primary font-mono tracking-widest uppercase font-extrabold block">
                        {project.category}
                      </span>
                      <h4 className="text-secondary font-display font-bold text-base leading-snug group-hover:text-primary transition-colors">
                        {project.title}
                      </h4>
                    </div>

                    <div className="pt-4 border-t border-slate-100 mt-6 text-[10px] text-slate-400 font-mono flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                      <span className="uppercase font-semibold tracking-wider">APPROVED BY CIVIL COMPLIANCE GROUP</span>
                    </div>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>

        {/* =========================================================================
            2. TESTIMONIALS SLIDER & PARTNER LOGOS
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id="trust-testimonials-panel">
          
          {/* Left Column: Certifications metrics (5 Cols) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <span className="text-primary font-mono text-xs uppercase tracking-widest font-extrabold block">
                SAFETY, INTEGRITY, REPLICATED VALUE
              </span>
              <h2 className="text-secondary font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight mt-1">
                Our Certifications & Enterprise Value
              </h2>
              <div className="w-14 h-1 bg-primary rounded-full mt-2" />
              <p className="text-slate-500 font-sans text-xs sm:text-sm font-light leading-relaxed mt-4">
                Every customized lift platform manufactured at our Pune factory complies with international mechanical rules and major Indian steel codes, warranting zero downtime.
              </p>
            </div>

            {/* Cert Cards */}
            <div className="space-y-3.5" id="certifications-list">
              {certifications.map((cert, index) => (
                <div key={index} className="flex items-start space-x-3.5 bg-white p-4.5 rounded-xl border border-slate-150/80 shadow-sm relative overflow-hidden card-shimmer">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 shadow-sm border border-primary/20">
                    <Award className="w-5 h-5 text-primary animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-secondary font-display font-bold text-xs sm:text-sm tracking-wide">{cert.title}</h4>
                    <p className="text-slate-400 font-sans text-[11px] mt-0.5 leading-normal font-light">{cert.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Partner logos */}
            <div className="pt-4 border-t border-slate-200">
              <span className="text-[9px] text-slate-400 font-mono uppercase tracking-widest block mb-3 font-bold">TRUSTED BY INFRASTRUCTURE DEVELOPERS</span>
              <div className="flex flex-wrap gap-2">
                {clientLogos.map((c, i) => (
                  <span key={i} className="bg-white border border-slate-200 rounded px-3 py-1.5 text-[9.5px] font-bold text-slate-600 font-mono uppercase tracking-wider shadow-sm">
                    {c.name}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Dynamic Testimonials panel (7 Cols) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 bg-[#0F172A] rounded-2xl p-8 sm:p-11 border-2 border-primary/20 relative overflow-hidden text-white shadow-2xl min-h-[300px] flex flex-col justify-between"
          >
            <div className="absolute inset-0 blueprint-grid blueprint-grid-move opacity-10 pointer-events-none" />
            <div className="absolute right-0 bottom-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            
            <div className="relative z-10 space-y-6">
              
              {/* Stars rating */}
              <div className="flex items-center space-x-1 text-[#FFB800]" id="testimonial-stars">
                {[...Array(TESTIMONIALS_DATA[testimonialIdx].rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current text-amber-400 animate-pulse" />
                ))}
                <span className="text-[10px] font-mono text-primary-light font-extrabold ml-3 tracking-widest uppercase">100% AUDITED SATISFACTION</span>
              </div>

              {/* Review Text Box with dynamic slip-fade transitions */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={testimonialIdx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="text-slate-200 font-sans font-light italic text-sm sm:text-base leading-relaxed"
                  id="testimonial-comment"
                >
                  "{TESTIMONIALS_DATA[testimonialIdx].comment}"
                </motion.p>
              </AnimatePresence>

              {/* User bios */}
              <div className="flex justify-between items-center pt-6 border-t border-white/10 flex-col sm:flex-row gap-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={testimonialIdx}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-center sm:text-left"
                  >
                    <h4 className="text-[#FFB800] font-display font-extrabold text-sm tracking-wide" id="testimonial-author-name">
                      {TESTIMONIALS_DATA[testimonialIdx].name}
                    </h4>
                    <p className="text-slate-450 font-mono text-[11px] mt-0.5" id="testimonial-author-title">
                      {TESTIMONIALS_DATA[testimonialIdx].designation} • {TESTIMONIALS_DATA[testimonialIdx].company}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Slider switches */}
                <div className="flex items-center space-x-2 shrink-0">
                  <button
                    onClick={prevTestimonial}
                    className="p-2.5 border border-white/10 hover:border-primary bg-slate-900 rounded-full text-slate-300 hover:text-white hover:scale-105 active:scale-95 transition-all cursor-pointer"
                    aria-label="Previous review item"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="p-2.5 border border-white/10 hover:border-primary bg-slate-900 rounded-full text-slate-300 hover:text-white hover:scale-105 active:scale-95 transition-all cursor-pointer"
                    aria-label="Next review item"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
