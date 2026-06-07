/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { ShieldCheck, HardHat, ZoomIn, Anchor, Layers, Settings, ArrowUpRight, Check } from "lucide-react";
import { STATISTICS_DATA } from "../types";
import { motion, useInView } from "motion/react";

export default function About() {
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);
  const statsRef = useRef<HTMLDivElement>(null);
  const isStatsInView = useInView(statsRef, { once: true, amount: 0.3 });

  useEffect(() => {
    if (isStatsInView) {
      const targetValues = [500, 100, 99, 24];
      const duration = 2000; // ms
      const steps = 60;
      const stepTime = duration / steps;
      
      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        if (currentStep >= steps) {
          setCounts(targetValues);
          clearInterval(timer);
        } else {
          const factor = currentStep / steps;
          // Easing effect
          const easeOutQuad = 1 - (1 - factor) * (1 - factor);
          setCounts(targetValues.map(v => Math.round(v * easeOutQuad)));
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isStatsInView]);

  const highlights = [
    {
      icon: <Settings className="w-5 h-5 text-primary" />,
      title: "Hydraulic Technology Expertise",
      desc: "Precision engineering utilizing double-sealed heavy cylinders, state-of-the-art hydraulic flow regulators, and fluid leak sensors."
    },
    {
      icon: <Anchor className="w-5 h-5 text-primary" />,
      title: "Industrial Engineering Excellence",
      desc: "All structures manufactured in robust IS-certified structural steel profiles that sustain repeated maximum load limits."
    },
    {
      icon: <Layers className="w-5 h-5 text-primary" />,
      title: "Parking Automation Solutions",
      desc: "Smart coordinating coordinate lifts, vertical/horizontal slide puzzle systems utilizing decentralized PLC brains."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-primary" />,
      title: "Safety-focused Design",
      desc: "Dual mechanical drop safety locks, optical vehicle detection grids, and integrated emergency bypass valves."
    },
    {
      icon: <ZoomIn className="w-5 h-5 text-primary" />,
      title: "Space-saving Urban Infrastructure",
      desc: "Turn key projects designed specifically for dense high-rises and commercial plazas, reducing parking footprint by up to 60%."
    },
    {
      icon: <HardHat className="w-5 h-5 text-primary" />,
      title: "Custom Manufacturing",
      desc: "In-house site mapping and fabrication catering to custom platform heights, tight spaces, or high-capacity demands."
    }
  ];

  // Grid container stagger animation reference
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 85, damping: 15 } 
    }
  };

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Absolute Background Image Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1920"
          alt="Modern Minimalist Architectural Lobby"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-[0.035] mix-blend-luminosity filter brightness-95"
        />
      </div>

      {/* Background blueprint elements */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] dot-grid-dark opacity-10 pointer-events-none" />
      <div className="absolute -left-16 bottom-0 w-[300px] h-[300px] dot-grid-dark opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About Section Header Grid with Letter / Block Fade animation */}
        <motion.div 
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20"
        >
          <div className="lg:col-span-6 space-y-4">
            <span className="text-primary font-mono text-xs uppercase tracking-widest font-bold block">
              ESTABLISHED IN PUNE — OPERATING NATIONWIDE
            </span>
            <h2 className="text-secondary font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight" id="about-heading">
              Engineering Value Through True Craftsmanship
            </h2>
            <div className="w-20 h-1.5 bg-primary rounded-full mt-2" />
          </div>
          <div className="lg:col-span-6">
            <p className="text-slate-600 font-sans text-sm sm:text-base leading-relaxed font-light">
              At <strong className="text-secondary font-semibold">Asian Elevators & Escalators</strong>, we believe every piece of machinery represents our signature of trust. Unlike typical commodities, our systems are constructed using thick, hot-rolled steel profiles, double-secured hydraulic gaskets, and multi-redundant structural locks. We specialize in bringing modern, premium mobility solutions tailored specifically for dense urban layouts.
            </p>
          </div>
        </motion.div>

        {/* Highlights Grid with Framer Motion Staggered Fades */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24" 
          id="about-highlights-grid"
        >
          {highlights.map((item, index) => (
            <motion.div
              variants={cardVariants}
              whileHover={{ 
                y: -6,
                borderColor: "rgba(242, 82, 7, 0.3)"
              }}
              key={index}
              className="p-6 rounded-xl bg-surface hover:bg-white hover:shadow-2xl transition-all duration-300 border border-slate-150/80 group cursor-pointer relative overflow-hidden card-shimmer"
            >
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center border border-slate-200 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300 mb-5 shadow-sm">
                <span className="group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </span>
              </div>
              <h3 className="text-secondary font-display font-bold text-base sm:text-lg mb-2 group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-slate-500 font-sans text-xs sm:text-sm leading-relaxed font-light">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Dynamic Multiplier Counters Panel with scroll view tracking trigger */}
        <div ref={statsRef}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.96, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
            className="bg-secondary rounded-2xl p-8 sm:p-12 relative overflow-hidden shadow-2xl" 
            id="about-stats-panel"
          >
            <div className="absolute inset-0 blueprint-grid blueprint-grid-move opacity-10 pointer-events-none" />
            <div className="absolute right-0 bottom-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {STATISTICS_DATA.map((stat, idx) => (
                <div key={idx} className="flex flex-col text-center sm:text-left border-b sm:border-b-0 sm:border-r last:border-0 border-white/5 pb-6 sm:pb-0 sm:pr-4 last:pr-0">
                  <span className="text-[#FFB800] font-sans font-extrabold text-3xl sm:text-5xl leading-none tracking-tight">
                    {idx === 3 ? `${counts[idx]}/7` : `${counts[idx]}${stat.suffix}`}
                  </span>
                  <span className="text-white font-display text-xs sm:text-sm font-semibold uppercase tracking-wider mt-3 mb-1 flex items-center justify-center sm:justify-start gap-1">
                    {stat.label}
                    <ArrowUpRight className="w-3.5 h-3.5 text-primary opacity-50 animate-bounce" />
                  </span>
                  <span className="text-slate-400 font-sans text-[11px] leading-relaxed font-light">
                    {stat.sublabel}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
