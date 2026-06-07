/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ArrowDown, Download, Cpu, Disc, Settings, ShieldCheck } from "lucide-react";
import { motion, useAnimation } from "motion/react";

interface HeroProps {
  onExploreProducts: () => void;
  onDownloadBrochure: () => void;
}

export default function Hero({ onExploreProducts, onDownloadBrochure }: HeroProps) {
  const [coordinates, setCoordinates] = useState({ x: 382.4, y: 198.2, pitch: 12.5 });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Generate minor wandering structural coordinate numbers to give a real engineering telemetry feel
  useEffect(() => {
    const interval = setInterval(() => {
      setCoordinates((prev) => ({
        x: parseFloat((prev.x + (Math.random() * 0.4 - 0.2)).toFixed(1)),
        y: parseFloat((prev.y + (Math.random() * 0.4 - 0.2)).toFixed(1)),
        pitch: parseFloat((prev.pitch + (Math.random() * 0.1 - 0.05)).toFixed(2))
      }));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  // Soft mouse parallax effect
  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const x = (clientX - window.innerWidth / 2) / 35;
    const y = (clientY - window.innerHeight / 2) / 35;
    setMousePosition({ x, y });
  };

  // Stagger variants for word reveal
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80, damping: 15 } },
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-secondary flex items-center justify-center pt-28 pb-16 overflow-hidden select-none"
    >
      {/* Absolute Background Image Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1920"
          alt="Heavy Industrial Crane Framework"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-[0.04] mix-blend-luminosity filter brightness-95"
        />
      </div>

      {/* 1. Cinematic Engineering Blueprint Grid Overlay - slowly moves in background */}
      <div className="absolute inset-0 blueprint-grid blueprint-grid-move opacity-25 pointer-events-none" />
      <div className="absolute inset-0 blueprint-grid-accent opacity-30 pointer-events-none" />

      {/* Blueprint floating particle overlays */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ y: [-15, 15, -15], rotate: [0, 360] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-24 left-1/12 text-primary/10 text-xs font-mono select-none"
        >
          [AXIS_ANGLE_REF_α]
        </motion.div>
        <motion.div 
          animate={{ x: [-20, 20, -20], y: [10, -10, 10] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-32 left-1/3 text-primary/10 text-[9px] font-mono select-none"
        >
          SECTOR_GA_PLAN_v2.09
        </motion.div>
        <motion.div 
          animate={{ y: [20, -20, 20], opacity: [0.1, 0.4, 0.1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-48 right-1/4 text-amber-400/15 text-[10px] font-mono select-none"
        >
          [HYDRAULIC_RATIO_1.62]
        </motion.div>
      </div>

      {/* 2. Abstract Ambient Radiant Glow Highlights */}
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] bg-primary/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[550px] h-[550px] bg-amber-500/10 rounded-full blur-[160px] pointer-events-none" />

      {/* 3. Spinning compass rose & mechanical calibration frame */}
      <div className="absolute top-10 right-12 w-80 h-80 border border-primary/5 rounded-full flex items-center justify-center animate-spin [animation-duration:80s] pointer-events-none">
        <div className="w-64 h-64 border border-primary/5 rounded-full border-dashed" />
        <div className="w-32 h-32 border border-primary/10 rounded-full" />
        <div className="absolute text-primary/15 font-mono text-[9px] top-4">N_00.00°</div>
        <div className="absolute text-primary/15 font-mono text-[9px] bottom-4">S_180.00°</div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text and Interactive CTA Group */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col justify-center space-y-8" 
            id="hero-marketing-panel"
          >
            {/* Engineering approved label */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/30 px-3.5 py-1.5 rounded text-primary text-xs font-mono font-bold uppercase tracking-widest w-fit shadow-inner-glow"
            >
              <Cpu className="w-3.5 h-3.5 animate-pulse" />
              <span>IS 14665 MECHANICAL CERTIFICATE APPROVED</span>
            </motion.div>

            {/* Headline with Word reveals */}
            <div className="space-y-4">
              <motion.h1
                variants={itemVariants}
                className="text-white font-display text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-tight"
                id="hero-headline"
              >
                Smart Parking & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-amber-500 to-yellow-450">
                  Vertical Mobility
                </span>{" "}
                Solutions
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={itemVariants}
                className="text-gray-300 font-sans text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl font-light"
                id="hero-subheadline"
              >
                Engineering high-capacity hydraulic parking systems, luxury MRL passenger elevators, and heavy-duty escalators. Custom designed for space optimization, 100% operation safety, and seamless integrations in commercial complexes.
              </motion.p>
            </div>

            {/* CTA Buttons - animated upwards on load */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-2"
              id="hero-cta-group"
            >
              <button
                onClick={onExploreProducts}
                className="group relative bg-primary hover:bg-[#FFB800] text-secondary hover:text-black font-sans font-bold uppercase tracking-widest text-xs px-8 py-4 rounded transition-all duration-300 shadow-lg shadow-primary/20 flex items-center justify-center space-x-2 cursor-pointer transform hover:-translate-y-1"
                id="btn-hero-explore"
              >
                {/* Magnetic-like shine element */}
                <span className="absolute inset-x-0 bottom-0 h-1 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                <span>Explore Technical Solutions</span>
                <ArrowDown className="w-4 h-4 text-secondary group-hover:translate-y-1 transition-transform" />
              </button>
              
              <button
                onClick={onDownloadBrochure}
                className="group border border-white/20 hover:border-primary bg-white/5 hover:bg-primary/10 text-white font-sans font-bold uppercase tracking-widest text-xs px-8 py-4 rounded transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer transform hover:-translate-y-1"
                id="btn-hero-brochure"
              >
                <Download className="w-4 h-4 text-primary group-hover:bounce transition-all" />
                <span>Specs Brochure</span>
              </button>
            </motion.div>

            {/* Dashboard Telemetry Bar */}
            <motion.div
              variants={itemVariants}
              className="hidden sm:flex items-center justify-between border-t border-white/10 pt-6 font-mono text-[10px] text-gray-400/80"
              id="hero-telemetry"
            >
              <div className="flex items-center space-x-2">
                <Disc className="w-3.5 h-3.5 text-primary animate-spin" />
                <span>PRESSURE INDEX: 240 BAR REGISTERED</span>
              </div>
              <div>LOCATION: SHINDEWADI METRO NODE</div>
              <div className="text-primary/70 font-bold shrink-0">
                X: {coordinates.x}mm | Y: {coordinates.y}mm | PITCH: {coordinates.pitch}°
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Blueprint Panel with mouse parallax */}
          <div className="lg:col-span-5 h-[400px] sm:h-[490px] relative flex items-center justify-center">
            
            <motion.div
              style={{
                x: mousePosition.x,
                y: mousePosition.y,
                transformStyle: "preserve-3d"
              }}
              initial={{ opacity: 0, scale: 0.9, rotateY: 12, rotateX: 6 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0, rotateX: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative w-full h-full bg-slate-950/80 rounded-2xl border-2 border-primary/30 p-6 overflow-hidden flex flex-col justify-between shadow-2xl shadow-black/80"
            >
              {/* Corner tech marks */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/60" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/60" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/60" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/60" />
              
              {/* Outer border detailing */}
              <div className="absolute top-2 left-2 right-2 bottom-2 border border-dashed border-primary/10 pointer-events-none rounded" />

              {/* Blueprint Header */}
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-primary font-mono text-[11px] uppercase tracking-widest font-extrabold flex items-center">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-ping mr-2" />
                    AUTODESK GA SCHEMATIC</h4>
                  <p className="text-[9px] text-white/50 font-mono mt-0.5">MODEL: H-STACK TWO-TIRE PLATFORM</p>
                </div>
                <span className="text-[9px] text-[#FFB800] font-mono bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                  REAL-TIME CALC
                </span>
              </div>

              {/* Central Schematic Illustration with draw effects */}
              <div className="relative flex-grow flex items-center justify-center my-4 min-h-[220px]">
                
                {/* SVG Dimension Drawing Canvas - draws dimension lines on page load */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 350 200">
                  {/* Left structural limit indicator */}
                  <motion.line
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    x1="45" y1="20" x2="45" y2="180"
                    stroke="rgba(242, 82, 7, 0.25)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  {/* Right structural limit indicator */}
                  <motion.line
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    x1="305" y1="20" x2="305" y2="180"
                    stroke="rgba(242, 82, 7, 0.25)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  {/* Outer structural span dimension arrow */}
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, delay: 0.8 }}
                    d="M 45 40 L 305 40"
                    stroke="#F25207"
                    strokeWidth="1.2"
                    markerStart="url(#arrow)"
                    markerEnd="url(#arrow)"
                  />
                  {/* Inner guideline ticks */}
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, delay: 1 }}
                    d="M 45 35 L 45 45 M 305 35 L 305 45"
                    stroke="#FF8A37"
                    strokeWidth="1"
                  />
                  <text x="175" y="32" fill="#F25207" fontSize="8px" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                    [W_SPAN: 2,600 MM]
                  </text>
                </svg>

                {/* Steel columns */}
                <div className="absolute left-10 right-10 bottom-2 top-2 border-l border-r border-slate-700/60 flex flex-col justify-between pointer-events-none">
                  <div className="w-full h-px bg-slate-700/20" />
                  <div className="w-full h-px bg-slate-700/20" />
                  <div className="w-full h-px bg-slate-700/20" />
                </div>

                {/* Ground Level Loading Stall */}
                <div className="absolute inset-x-12 bottom-2 h-14 bg-slate-900 border border-white/10 rounded flex flex-col justify-center items-center relative z-10 transition-colors duration-300">
                  <span className="text-[8px] text-white/40 font-mono">GROUND POSITION (LEVEL I)</span>
                  <div className="absolute top-2 w-10 h-1 border border-white/15 bg-white/5 rounded-t" />
                </div>

                {/* Animated UPPER DECK Platform & CAR - Platform lifts and lowers automatically */}
                <motion.div
                  animate={{ y: [0, -48, 0] }}
                  transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                  className="absolute inset-x-12 top-11/20 -translate-y-1/2 h-12 bg-slate-900/80 border-2 border-primary rounded flex flex-col justify-center items-center z-20 shadow-lg shadow-primary/30"
                >
                  <span className="text-[8px] text-primary font-mono tracking-widest font-bold">CAR PLATFORM [LEVEL II]</span>
                  
                  {/* Vector Car Shape slides smoothly onto the parking platform */}
                  <motion.div
                    initial={{ x: -220, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 50, delay: 0.8, duration: 1.5 }}
                    className="absolute -top-7 w-20 h-7 flex flex-col justify-end"
                  >
                    {/* Retro Car Outlines */}
                    <div className="w-11/12 h-3.5 bg-primary/40 rounded-t-lg mx-auto border-t-2 border-x-2 border-primary relative">
                      <div className="absolute top-1 left-2 w-3 h-1.5 border-t border-l border-white/30 rounded-tl-sm" />
                      <div className="absolute top-1 right-2 w-3 h-1.5 border-t border-r border-white/30 rounded-tr-sm" />
                    </div>
                    <div className="w-full h-3 bg-primary border-2 border-amber-300/40 rounded-sm relative">
                      {/* Car headlights */}
                      <span className="absolute left-1 bottom-1 w-1 h-1 bg-[#FFB800] rounded-full animate-ping" />
                      <span className="absolute left-1 bottom-1 w-1 h-1 bg-[#FFB800] rounded-full" />
                      {/* Wheels */}
                      <span className="absolute left-4 -bottom-1.5 w-3 h-3 bg-secondary border border-primary rounded-full" />
                      <span className="absolute right-4 -bottom-1.5 w-3 h-3 bg-secondary border border-primary rounded-full" />
                    </div>
                  </motion.div>

                  {/* Operational Telemetry Line */}
                  <div className="absolute -left-12 right-[calc(100%-10px)] h-px bg-primary/50 flex justify-center text-[7px] text-primary -translate-y-6 font-mono whitespace-nowrap">
                    <span className="bg-slate-950 px-1 border border-primary/25">ELEV: +2,050 MM</span>
                  </div>
                </motion.div>

                {/* Hydraulic Cylinder Piston */}
                <motion.div
                  animate={{ height: ["12px", "60px", "12px"] }}
                  transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                  className="absolute bottom-16 left-1/2 -translate-x-1/2 w-3 bg-[#111827] border border-primary/60 rounded-t flex flex-col justify-end"
                >
                  {/* Piston shaft */}
                  <div className="w-1.5 mx-auto h-full bg-gradient-to-t from-primary via-amber-300 to-white" />
                </motion.div>

              </div>

              {/* Dimensional footer stats */}
              <div className="flex justify-between items-center text-[9px] text-gray-500 font-mono border-t border-white/10 pt-3 flex-wrap gap-2">
                <span className="flex items-center gap-1 font-bold text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
                  SAFETY LATCHES: LOCKED
                </span>
                <span>CYLINDER_STROKE: 1850mm</span>
              </div>
            </motion.div>

            {/* absolute telemetry flags */}
            <div className="absolute -bottom-2 -left-3 bg-secondary border border-primary/30 text-primary px-3 py-1.5 text-[9px] font-mono uppercase font-bold rounded shadow-xl pointer-events-none">
              COMPRESSION RATIO: 1.34
            </div>
            <div className="absolute -top-3 -right-3 bg-amber-400 text-secondary px-3 py-1 text-[9px] font-mono uppercase font-bold rounded shadow-lg pointer-events-none flex items-center gap-1">
              <Settings className="w-3 h-3 animate-spin" />
              SYSTEM HYDRAULICS: ONLINE
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
