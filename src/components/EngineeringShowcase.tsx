/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Play, RotateCcw, ShieldCheck, Activity, AlertTriangle, Info, ToggleLeft, ToggleRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function EngineeringShowcase() {
  const [platformHeight, setPlatformHeight] = useState(1); // 1 is ground level, 100 is fully raised
  const [isLifting, setIsLifting] = useState(false);
  const [isLowering, setIsLowering] = useState(false);
  const [lockingStatus, setLockingStatus] = useState("DISENGAGED"); // DISENGAGED, ENGAGING, SECURED
  const [measurementUnit, setMeasurementUnit] = useState<"mm" | "ft">("mm");
  const [activeHotspot, setActiveHotspot] = useState<string | null>("cyl");
  const [safetyAlarm, setSafetyAlarm] = useState(false);
  
  // Premium request: Hydraulic platform lifts and lowers automatically
  const [autoCycle, setAutoCycle] = useState(true);
  const [carArrived, setCarArrived] = useState(true);

  // Auto cycling loop logic
  useEffect(() => {
    if (!autoCycle) return;
    
    const interval = setInterval(() => {
      setPlatformHeight((prev) => {
        // If raised and static, wait a while then start lowering, or vice-versa
        if (prev >= 100) {
          setIsLifting(false);
          setIsLowering(true);
          setLockingStatus("DISENGAGED");
          return 99;
        }
        if (prev <= 1) {
          setIsLowering(false);
          setIsLifting(true);
          setLockingStatus("DISENGAGED");
          return 2;
        }
        
        if (isLifting) {
          const nextVal = prev + 1;
          if (nextVal >= 100) {
            setLockingStatus("SECURED");
            // Soft state trigger
            setTimeout(() => {
              setCarArrived(false); // Unload/drive away when raised sometimes to look cool
            }, 1000);
          }
          return nextVal;
        } else if (isLowering) {
          const nextVal = prev - 1;
          if (nextVal <= 1) {
            setLockingStatus("DISENGAGED");
            setCarArrived(true); // arrive again
          }
          return nextVal;
        }
        
        return prev;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [autoCycle, isLifting, isLowering]);

  // Handle manual operations
  const handleRaiseManual = () => {
    setAutoCycle(false);
    setIsLowering(false);
    setIsLifting(true);
    setLockingStatus("DISENGAGED");
  };

  useEffect(() => {
    if (!autoCycle && isLifting) {
      const timer = setInterval(() => {
        setPlatformHeight((prev) => {
          if (prev >= 100) {
            setIsLifting(false);
            setLockingStatus("SECURED");
            clearInterval(timer);
            return 100;
          }
          return prev + 2;
        });
      }, 50);
      return () => clearInterval(timer);
    }
  }, [isLifting, autoCycle]);

  const handleLowerManual = () => {
    setAutoCycle(false);
    setIsLifting(false);
    setIsLowering(true);
    setLockingStatus("DISENGAGED");
    
    const timer = setInterval(() => {
      setPlatformHeight((prev) => {
        if (prev <= 1) {
          setIsLowering(false);
          setLockingStatus("DISENGAGED");
          setCarArrived(true);
          clearInterval(timer);
          return 1;
        }
        return prev - 2;
      });
    }, 50);
  };

  const toggleUnit = () => {
    setMeasurementUnit(measurementUnit === "mm" ? "ft" : "mm");
  };

  const getVal = (mmValue: number) => {
    if (measurementUnit === "ft") {
      return (mmValue * 0.00328084).toFixed(2) + " ft";
    }
    return mmValue.toLocaleString() + " mm";
  };

  const getClearanceHeight = () => {
    const h = 150 + Math.round((platformHeight / 100) * 1870);
    return getVal(h);
  };

  const hotspotsDetails: Record<string, { title: string; tech: string; desc: string }> = {
    cyl: {
      title: "Bio-Seal Hydraulic Actuator Support",
      tech: "Double-acting single stage 80mm chrome piston rod.",
      desc: "Operating at up to 240 Bar hydraulic pressure. Features robust dual-sealing joints preventing external fluid release and automatic velocity check fuses inside feed lines."
    },
    lock: {
      title: "Electromagnetic Solenoid Safety Lock Claw",
      tech: "Solenoid actuation, mechanical spring-loaded drop claws.",
      desc: "Every 150mm has a cold-rolled steel catch lock wedge. If hydraulic pressure falls, mechanical safety nails trigger instantly, locking the platform firmly on solid metal posts."
    },
    frame: {
      title: "H-Profile Structural Steel Support Columns",
      tech: "5mm thick structural bent steel plates with hot-dip galvanization.",
      desc: "Resists heavy side bending fatigue. Anchor bases bolted into the structural concrete floor using deep M16 high-tension anchor rods."
    },
    valve: {
      title: "Hydraulic Rupture Anti-Drop Safety Valve",
      tech: "Custom inline hydraulic velocity fuse blocks.",
      desc: "Acts as a structural circuit breaker. If a supply tube splits, this mechanical valve seals instantly due to flow surge, locking fluid and keeping platforms completely static."
    }
  };

  return (
    <section id="engineering-showcase" className="py-24 bg-secondary text-white relative overflow-hidden">
      {/* Absolute Background Image Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img
          src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1920"
          alt="Engineering Workplan Layout Design"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-[0.035] mix-blend-luminosity filter brightness-95"
        />
      </div>

      {/* Moving background grids */}
      <div className="absolute inset-0 blueprint-grid blueprint-grid-move opacity-10 pointer-events-none" />
      <div className="absolute left-0 top-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 border-b border-white/10 pb-10">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center space-x-2 text-primary font-mono text-xs uppercase tracking-widest font-extrabold">
              <Activity className="w-4 h-4 text-primary animate-pulse" />
              <span>INTERACTIVE COMPONENT TELEMETRY</span>
            </div>
            <h2 className="text-white font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-none">
              Interactive CAD Parking Simulation
            </h2>
            <p className="text-slate-400 font-sans text-xs sm:text-sm font-light max-w-2xl leading-relaxed">
              Explore our double-tier hydraulic stacker design in real time. Features blueprint drawings that draw themselves dynamically, click coordinates for mechanical highlights, and a real-time clearance gauge.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap gap-3 justify-start lg:justify-end">
            {/* Auto Cycle Trigger Switch */}
            <button
              onClick={() => {
                setAutoCycle(!autoCycle);
                setIsLifting(false);
                setIsLowering(false);
              }}
              className="px-4 py-2 border border-white/20 hover:border-primary/50 text-xs font-mono uppercase bg-slate-900 rounded font-semibold transition-all flex items-center space-x-2 cursor-pointer"
              id="btn-auto-cycle"
            >
              <span>AUTO SCAN:</span>
              <span className={autoCycle ? "text-primary font-bold" : "text-gray-500 font-bold"}>{autoCycle ? "ACTIVE" : "PAUSED"}</span>
            </button>
            
            <button
              onClick={toggleUnit}
              className="px-4 py-2 border border-white/10 hover:border-primary text-xs font-mono uppercase bg-slate-900 rounded font-semibold transition-all cursor-pointer"
              id="btn-toggle-unit"
            >
              UNIT: {measurementUnit.toUpperCase()}
            </button>
          </div>
        </div>

        {/* CAD Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" id="cad-dashboard-panel">
          
          {/* Left: Interactive SVG CAD space (7 cols) */}
          <div className="lg:col-span-7 bg-slate-950/80 rounded-2xl border-2 border-primary/20 p-6 flex flex-col justify-between relative shadow-2xl">
            <div className="absolute inset-0 blueprint-grid opacity-15 pointer-events-none rounded-2xl" strokeDasharray="1 1" />
            <div className="absolute top-2 left-2 text-[8px] font-mono text-primary/45 uppercase">GA COCKPIT GRID_SCAN8</div>

            {/* Coordinates tracking */}
            <div className="flex justify-between items-center text-[9px] font-mono text-primary/70 relative z-10 select-none pb-4 border-b border-white/10">
              <span>DRAWING ID: AES-STACKER-2T-GA</span>
              <span>PRESSURE SYSTEM: {safetyAlarm ? "ERR: 0.1 Bar" : "NORM: 210 Bar"}</span>
            </div>

            {/* Core Interactive SVG Workspace */}
            <div className="relative flex-grow flex items-center justify-center min-h-[320px] sm:min-h-[430px] my-4" id="interactive-schematic-drawing">
              
              <svg
                viewBox="0 0 500 400"
                className="w-full max-w-lg h-auto text-primary font-mono select-none"
              >
                {/* Structural Grid lines drawn dynamically on render */}
                <motion.line 
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ duration: 1.5 }}
                  x1="20" y1="360" x2="480" y2="360" 
                  stroke="rgba(255,255,255,0.12)" strokeWidth="1" 
                />
                <motion.line 
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ duration: 1.2 }}
                  x1="50" y1="20" x2="50" y2="380" 
                  stroke="rgba(242, 82, 7, 0.08)" strokeWidth="1" 
                />
                <motion.line 
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ duration: 1.2 }}
                  x1="450" y1="20" x2="450" y2="380" 
                  stroke="rgba(242, 82, 7, 0.08)" strokeWidth="1" 
                />

                {/* Ground concrete pad */}
                <rect x="10" y="360" width="480" height="30" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />

                {/* Left Column structural components highlight on hover */}
                <g className="cursor-pointer group" onClick={() => setActiveHotspot("frame")}>
                  <rect
                    x="50"
                    y="40"
                    width="14"
                    height="320"
                    fill={activeHotspot === "frame" ? "rgba(242, 82, 7, 0.3)" : "rgba(255,255,255,0.03)"}
                    stroke={activeHotspot === "frame" ? "#FFB800" : "#F25207"}
                    strokeWidth={activeHotspot === "frame" ? "2" : "1.2"}
                    className="transition-all duration-300"
                  />
                  {/* Safety holes in column */}
                  {[70, 110, 150, 190, 230, 270, 310].map((yHeight) => (
                    <circle key={yHeight} cx="57" cy={yHeight} r="2.5" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                  ))}
                </g>

                {/* Right Structural Post Column */}
                <rect x="436" y="40" width="14" height="320" fill="rgba(255,255,255,0.03)" stroke="#F25207" strokeWidth="1.2" />
                {[70, 110, 150, 190, 230, 270, 310].map((yHeight) => (
                  <circle key={yHeight} cx="443" cy={yHeight} r="2.5" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                ))}

                {/* Hydraulic Piston System */}
                <g className="cursor-pointer" onClick={() => setActiveHotspot("cyl")}>
                  {/* Outer Cylinder body */}
                  <rect
                    x="244"
                    y="220"
                    width="12"
                    height="140"
                    fill="rgba(15,23,42,0.9)"
                    stroke={activeHotspot === "cyl" ? "#FFB800" : "#FF8A37"}
                    strokeWidth={activeHotspot === "cyl" ? "2" : "1.2"}
                    rx="1"
                  />
                  {/* Moving piston shaft line */}
                  <line
                    x1="250"
                    y1="220"
                    x2="250"
                    y2={220 - (platformHeight / 100) * 165}
                    stroke={safetyAlarm ? "#EF4444" : "#FFB800"}
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </g>

                {/* Inline safety valve fuse */}
                <g className="cursor-pointer" onClick={() => setActiveHotspot("valve")}>
                  <rect
                    x="200"
                    y="292"
                    width="20"
                    height="15"
                    fill={activeHotspot === "valve" ? "rgba(255,184,0,0.15)" : "rgba(15,23,42,0.9)"}
                    stroke={activeHotspot === "valve" ? "#FFB800" : "#EF4444"}
                    strokeWidth="1"
                  />
                  <text x="202" y="302" fill={safetyAlarm ? "#EF4444" : "#F25207"} fontSize="6.5px" fontWeight="bold">LOCK</text>
                </g>

                {/* Safety latch jaws lock wedging */}
                <g className="cursor-pointer" onClick={() => setActiveHotspot("lock")}>
                  <rect
                    x="38"
                    y="180"
                    width="12"
                    height="12"
                    fill={activeHotspot === "lock" ? "rgba(255,184,0,0.12)" : "rgba(255,255,255,0.02)"}
                    stroke={activeHotspot === "lock" ? "#FFB800" : "rgba(255,255,255,0.35)"}
                    strokeWidth="1"
                  />
                  <path d="M38,186 L49,186 L49,190" stroke={lockingStatus === "SECURED" ? "#10B981" : "#FFB800"} strokeWidth="1.5" fill="none" />
                </g>

                {/* Ground Deck Loading Pallet Tray */}
                <g stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none">
                  <rect x="74" y="352" width="352" height="8" rx="1" fill="rgba(255,255,255,0.01)" />
                  <rect x="85" y="348" width="8" height="4" fill="rgba(255,255,255,0.1)" />
                  <rect x="407" y="348" width="8" height="4" fill="rgba(255,255,255,0.1)" />
                  
                  {/* Ground level vehicle outline */}
                  <path d="M110,348 L140,322 L270,322 L310,348 Z" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
                </g>

                {/* Animated Elevating Upper Carriage with vehicle inside */}
                <g transform={`translate(0, ${- (platformHeight / 100) * 160})`}>
                  
                  {/* Platform Tray tray plate */}
                  <rect x="64" y="342" width="372" height="10" rx="2" fill="rgba(242, 82, 7, 0.15)" stroke="#FF8A37" strokeWidth="1.5" />
                  <rect x="50" y="340" width="14" height="14" fill="rgba(15,23,42,0.9)" stroke="#FFB800" strokeWidth="1" />
                  <rect x="436" y="340" width="14" height="14" fill="rgba(15,23,42,0.9)" stroke="#FFB800" strokeWidth="1" />

                  {/* High End SUV upper vehicle model silhouette */}
                  <g fill="none" stroke="rgba(242, 82, 7, 0.65)" strokeWidth="1.2">
                    <circle cx="140" cy="334" r="8" stroke="rgba(242, 82, 7, 0.8)" strokeWidth="1.5" fill="rgba(15,23,42,0.95)" />
                    <circle cx="360" cy="334" r="8" stroke="rgba(242, 82, 7, 0.8)" strokeWidth="1.5" fill="rgba(15,23,42,0.95)" />
                    <path d="M100,342 L110,325 L150,325 L180,296 L290,296 L340,323 L390,323 L400,342 Z" fill="rgba(242, 82, 7, 0.08)" />
                  </g>
                  
                  <text x="210" y="349" fill="#F25207" fontSize="6px" fontWeight="bold">CAR DECK LEVEL_2</text>
                </g>

                {/* Dimension limit lines - draw itself dynamically */}
                <g stroke="#FFB800" strokeWidth="0.8">
                  <line x1="64" y1="385" x2="436" y2="385" />
                  <line x1="64" y1="380" x2="64" y2="390" />
                  <line x1="436" y1="380" x2="436" y2="390" />
                  
                  {/* Clearance annotation */}
                  <line x1="472" y1="180" x2="472" y2="340" />
                  <line x1="468" y1="180" x2="476" y2="180" />
                  <line x1="468" y1="340" x2="476" y2="340" />
                </g>
                <text x="250" y="394" fill="#FFB800" fontSize="7px" textAnchor="middle">WIDTH CLEARENCE SPAN: {getVal(2180)}</text>
                <text x="475" y="260" fill="#FFB800" fontSize="7px" transform="rotate(90 475 260)" textAnchor="middle">LENGTH DEPTH ID: {getVal(4950)}</text>

                {/* Dynamic Height Bracket lines */}
                <line x1="25" y1={342 - (platformHeight / 100) * 160} x2="25" y2="342" stroke="#10B981" strokeWidth="1" strokeDasharray="3 2" />
                <line x1="20" y1={342 - (platformHeight / 100) * 160} x2="30" y2={342 - (platformHeight / 100) * 160} stroke="#10B981" strokeWidth="1" />
                <line x1="20" y1="342" x2="30" y2="342" stroke="#10B981" strokeWidth="1" />
                <text x="18" y={342 - (platformHeight / 100) * 80} fill="#10B981" fontSize="7.5px" transform={`rotate(-90 18 ${342 - (platformHeight / 100) * 80})`} textAnchor="middle" fontWeight="bold">
                  CLEARANCE HEIGHT: {getClearanceHeight()}
                </text>
              </svg>

              {/* Touch highlights buttons */}
              <button
                onClick={() => setActiveHotspot("frame")}
                className="absolute top-[20%] left-14 md:left-20 bg-primary hover:bg-[#FFB800] text-secondary w-5.5 h-5.5 rounded-full flex items-center justify-center font-mono text-[9px] font-extrabold cursor-pointer transition-transform duration-300 shadow-lg border border-white/20 animate-bounce"
                title="Support Column Node"
              >
                1
              </button>
              <button
                onClick={() => setActiveHotspot("lock")}
                className="absolute top-[45%] left-16 md:left-22 bg-[#FFB800] hover:bg-white text-secondary w-5.5 h-5.5 rounded-full flex items-center justify-center font-mono text-[9px] font-extrabold cursor-pointer transition-transform duration-300 shadow-md border border-white/20"
                title="Safety Claw Lock"
              >
                2
              </button>
              <button
                onClick={() => setActiveHotspot("cyl")}
                className="absolute bottom-1/3 left-1/2 bg-primary hover:bg-white text-secondary w-5.5 h-5.5 rounded-full flex items-center justify-center font-mono text-[9px] font-extrabold cursor-pointer transition-transform duration-300 shadow-md border border-white/20"
                title="Actuator Cylinder Tube"
              >
                3
              </button>
              <button
                onClick={() => setActiveHotspot("valve")}
                className="absolute bottom-1/4 left-1/3 md:left-[36%] bg-red-500 hover:bg-white text-white w-5.5 h-5.5 rounded-full flex items-center justify-center font-mono text-[9px] font-extrabold cursor-pointer transition-transform duration-300 shadow-md border border-white/10"
                title="Flow Fuse Lock Valve"
              >
                4
              </button>
            </div>

            {/* Dashboard Telemetry readings */}
            <div className="flex justify-between items-center bg-slate-900 border border-white/10 rounded-lg p-3 font-mono text-[10px] text-gray-400 relative z-10 select-none flex-wrap gap-2">
              <div className="flex items-center space-x-1">
                <span className={`w-2.5 h-2.5 rounded-full ${autoCycle ? "bg-amber-400 animate-ping" : "bg-emerald-500"}`} />
                <span className="font-bold text-white uppercase">{autoCycle ? "DEMO SYSTEM CYCLING ACTIVE" : "MANUAL DESK TRIGGER"}</span>
              </div>
              <div className="font-bold text-primary">LOCKS ENGAGED: <span className="text-amber-400">{lockingStatus}</span></div>
            </div>
            
          </div>

          {/* Right Column: Controller Dashboard & telemetry stats (5 cols) */}
          <div className="lg:col-span-12 xl:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* 1. Hydraulic controls panel */}
            <div className="bg-[#111827] rounded-xl border border-white/10 p-6 space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <h3 className="font-display font-bold text-xs tracking-widest text-[#FFB800] uppercase">
                  HYDRAULIC COCKPIT CONSOLE
                </h3>
                <span className="font-mono text-[8px] text-slate-500">REV: 2.0A</span>
              </div>

              <p className="text-slate-400 font-sans text-xs font-light leading-relaxed">
                Toggle auto-run to watch continuous vertical operations, or override manually using the triggers below.
              </p>

              {/* Progress gauge visual tracker */}
              <div className="space-y-1.5 pt-1">
                <div className="flex justify-between items-center font-mono text-[9px] text-gray-400">
                  <span>HYDRAULIC TRAVEL PATH CHANNELS</span>
                  <span className="text-primary font-bold">{platformHeight}% Extended</span>
                </div>
                <div className="h-2 bg-slate-950 rounded-full overflow-hidden border border-white/10">
                  <motion.div
                    className="bg-primary h-full"
                    style={{ width: `${platformHeight}%` }}
                    animate={{ width: `${platformHeight}%` }}
                    transition={{ ease: "easeInOut", duration: 0.1 }}
                  />
                </div>
              </div>

              {/* Operations triggers buttons */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={handleRaiseManual}
                  disabled={platformHeight >= 100}
                  className={`py-3 rounded font-mono text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-1 cursor-pointer transition-all ${
                    platformHeight >= 100 
                      ? "bg-slate-900 text-gray-600 border border-white/5"
                      : "bg-[#F25207] hover:bg-[#FFB800] text-secondary hover:text-black font-extrabold"
                  }`}
                  id="btn-trigger-lift"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Raise Lift</span>
                </button>
                <button
                  onClick={handleLowerManual}
                  disabled={platformHeight <= 1}
                  className={`py-3 rounded font-mono text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-1 cursor-pointer transition-all ${
                    platformHeight <= 1
                      ? "bg-slate-900 text-gray-650 border border-white/5"
                      : "bg-slate-800 hover:bg-slate-755 border border-white/10 text-white"
                  }`}
                  id="btn-trigger-lower"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Lower Lift</span>
                </button>
              </div>
            </div>

            {/* 2. Hotspots detail expander drawer */}
            <div className="bg-[#111827] rounded-xl border border-white/10 p-6 space-y-4 flex-grow relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <h3 className="font-display font-bold text-xs tracking-widest text-[#FFB800] uppercase flex items-center space-x-1.5">
                  <Info className="w-4 h-4 text-primary animate-pulse" />
                  <span>SPECIFICATION PROBE DETECTOR</span>
                </h3>
                <span className="font-mono text-[8px] text-emerald-400 font-bold uppercase">PROBE_ONLINE</span>
              </div>

              {/* Hotspot details reading panel */}
              <AnimatePresence mode="wait">
                {activeHotspot && hotspotsDetails[activeHotspot] ? (
                  <motion.div
                    key={activeHotspot}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-3"
                    id={`hotspot-desc-${activeHotspot}`}
                  >
                    <div className="flex items-center space-x-2 text-primary font-display font-bold text-xs uppercase tracking-wider">
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      <span>{hotspotsDetails[activeHotspot].title}</span>
                    </div>
                    <div className="bg-slate-950 p-3 rounded border border-white/5 font-mono text-[9px] text-slate-300">
                      <strong>COMPLEX COMPONENT:</strong> {hotspotsDetails[activeHotspot].tech}
                    </div>
                    <p className="text-slate-400 font-sans text-xs leading-relaxed font-light">
                      {hotspotsDetails[activeHotspot].desc}
                    </p>
                  </motion.div>
                ) : (
                  <div className="text-slate-500 font-sans text-xs text-center py-6">
                    Click any highlighted number 1, 2, 3, or 4 on the template CAD drawing to view live parameter analysis.
                  </div>
                )}
              </AnimatePresence>

              {/* Hotspot Navigation switches */}
              <div className="pt-4 border-t border-white/5 grid grid-cols-2 gap-2 text-[10px] font-mono">
                {Object.keys(hotspotsDetails).map((key) => (
                  <button
                    key={key}
                    onClick={() => setActiveHotspot(key)}
                    className={`py-1.5 px-2 rounded border text-left transition-all truncate cursor-pointer ${
                      activeHotspot === key 
                        ? "border-[#FFB800] bg-[#FFB800]/10 text-white font-bold"
                        : "border-white/5 bg-slate-950/40 text-gray-500 hover:text-white"
                    }`}
                  >
                    {key === "cyl" && "1. Hydraulic Cylinder"}
                    {key === "lock" && "2. Safety Locks"}
                    {key === "frame" && "3. Steel Post Column"}
                    {key === "valve" && "4. Rupture Fuse Valve"}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Static table guidelines sheet */}
            <div className="bg-[#111827] rounded-xl border border-white/10 p-6">
              <h4 className="text-white font-display text-xs font-bold uppercase tracking-widest mb-3 border-l border-primary pl-2">
                Certified Stack Installation bounds:
              </h4>
              <div className="grid grid-cols-2 gap-3 text-[11px] font-sans">
                <div className="bg-slate-950 p-2 py-3 rounded border border-white/5 text-center">
                  <span className="text-slate-500 text-[9px] font-mono uppercase block">Max Vehicle Width</span>
                  <span className="text-white font-bold font-mono">{getVal(2180)}</span>
                </div>
                <div className="bg-slate-950 p-2 py-3 rounded border border-white/5 text-center">
                  <span className="text-slate-500 text-[9px] font-mono uppercase block">Length Clearance</span>
                  <span className="text-white font-bold font-mono">{getVal(4950)}</span>
                </div>
                <div className="bg-slate-950 p-2 py-3 rounded border border-white/5 text-center">
                  <span className="text-slate-500 text-[9px] font-mono uppercase block">Max Headroom Clear</span>
                  <span className="text-white font-bold font-mono">{getVal(2020)}</span>
                </div>
                <div className="bg-slate-950 p-2 py-3 rounded border border-white/5 text-center">
                  <span className="text-slate-500 text-[9px] font-mono uppercase block">Platform Load Rate</span>
                  <span className="text-white font-medium text-emerald-400 font-mono">2,200 kg Certified</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
