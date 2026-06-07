/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Check, ShieldCheck, UserCheck, Play, HelpCircle, HardHat, Car, Settings, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Step {
  id: number;
  title: string;
  sub: string;
  details: string;
  icon: React.ReactNode;
}

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState<number>(1);

  // Auto progressive step timer simulation when user remains idle to show off vehicle movement
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev < 7 ? prev + 1 : 1));
    }, 6000); // 6s per step
    return () => clearInterval(interval);
  }, []);

  const steps: Step[] = [
    {
      id: 1,
      title: "Drive vehicle onto platform",
      sub: "Enter the stacker bay slowly",
      details: "Align your car wheels within the corrugated steel floor tray guided by the visual mirrors and platform alignment rails.",
      icon: <Car className="w-5 h-5 text-primary animate-pulse" />
    },
    {
      id: 2,
      title: "Position vehicle correctly",
      sub: "Proceed until forward stoppers touch",
      details: "Drive forward until front tires rest accurately against the thick hot-dip galvanized front wheel bumper stops.",
      icon: <Settings className="w-5 h-5 text-primary animate-spin" style={{ animationDuration: "6s" }} />
    },
    {
      id: 3,
      title: "Apply parking brake",
      sub: "Engage absolute static state",
      details: "Turn off the engine, engage the primary emergency parking handbrake, and lock the automatic vehicle gear to P (Park).",
      icon: <ShieldCheck className="w-5 h-5 text-primary" />
    },
    {
      id: 4,
      title: "Exit vehicle",
      sub: "All occupants clear the operating pad",
      details: "Fold side rearview mirrors, lock all car doors, and step out onto the dry concrete floor. Ensure no pets or kids remain inside or on trays.",
      icon: <UserCheck className="w-5 h-5 text-primary" />
    },
    {
      id: 5,
      title: "Activate hydraulic system",
      sub: "Trigger the high torque lift pump",
      details: "Operate the key switch or wave your RFID credential on the electrical control column. Press and hold UP to fire hydraulic oil feed.",
      icon: <Play className="w-5 h-5 text-primary animate-ping" style={{ animationDuration: "3s" }} />
    },
    {
      id: 6,
      title: "Vehicle elevated & locked",
      sub: "Solenoid safety lock falls in spot",
      details: "Once lifted to 2020mm clearance height, release pushbuttons. The carriage tray sinks 20mm onto steel wedge claws to sit securely.",
      icon: <HardHat className="w-5 h-5 text-primary" />
    },
    {
      id: 7,
      title: "Retrieve when required",
      sub: "Reverse sequence in 35 seconds",
      details: "Log into the control, click down: the hydraulics lift slightly to disengage security locks, then descends smoothly under flow dampers.",
      icon: <Loader2 className="w-5 h-5 text-primary animate-spin" />
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-surface select-none relative overflow-hidden">
      {/* Absolute Background Image Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img
          src="https://images.unsplash.com/photo-1506015391300-4802dc74de2e?q=80&w=1920"
          alt="Modern Parking Garage Ramps"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-[0.035] mix-blend-luminosity filter brightness-95"
        />
      </div>

      {/* Background vector elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] dot-grid-dark opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20 space-y-4"
        >
          <span className="text-primary font-mono text-xs uppercase tracking-widest font-extrabold block">
            CHRONOLOGICAL SYSTEM PROTOCOL
          </span>
          <h2 className="text-secondary font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            How The Parking Lift Operates
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mx-auto" />
          <p className="text-slate-500 font-sans text-sm sm:text-base leading-relaxed font-light">
            An intuitive sequence engineered to double stack capacity in residential basements and corporate bays under 45 seconds of operational action.
          </p>
        </motion.div>

        {/* Visual Timeline Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="timeline-board-panel">
          
          {/* Left panel steps */}
          <div className="lg:col-span-5 relative">
            {/* Symmetrical timeline connecting glow line */}
            <div className="absolute left-10 top-6 bottom-6 w-0.5 bg-slate-200/80 z-0">
              {/* Dynamic filled line representation of timeline state */}
              <motion.div 
                className="w-full bg-primary shadow-[0_0_10px_rgba(242,82,7,0.5)]"
                initial={{ height: "0%" }}
                animate={{ height: `${((activeStep - 1) / 6) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>

            <div className="flex flex-col gap-4 relative z-10">
              {steps.map((st) => {
                const isActive = activeStep === st.id;
                return (
                  <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: st.id * 0.08 }}
                    key={st.id}
                    onClick={() => setActiveStep(st.id)}
                    className={`p-4 rounded-xl text-left transition-all duration-300 border flex items-center gap-4 cursor-pointer relative overflow-hidden ${
                      isActive
                        ? "bg-secondary text-white border-primary shadow-xl scale-[1.02]"
                        : "bg-white border-slate-150/80 text-slate-700 hover:border-slate-350"
                    }`}
                    id={`btn-step-${st.id}`}
                  >
                    {/* Circle badge identifier with static/glowing state */}
                    <span className={`w-12 h-12 rounded-lg flex items-center justify-center font-mono font-bold text-xs shrink-0 transition-all duration-300 ${
                      isActive
                        ? "bg-primary text-secondary scale-110 shadow-[0_0_15px_rgba(242,82,7,0.4)]"
                        : "bg-surface text-slate-400"
                    }`}>
                      0{st.id}
                    </span>

                    <div className="flex-grow">
                      <h4 className="font-display font-bold text-sm tracking-wide flex items-center gap-2">
                        <span>{st.title}</span>
                        {isActive && <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />}
                      </h4>
                      <p className={`text-[11px] font-sans ${isActive ? "text-primary-light" : "text-slate-400"}`}>
                        {st.sub}
                      </p>
                    </div>

                    {/* Continuous animated icons column */}
                    <div className={`p-2 rounded shrink-0 transition-all ${isActive ? "bg-white/10" : "bg-transparent text-slate-300"}`}>
                      {st.icon}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Right panel: Operator console interface with integrated vehicle chassis sliding animation */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 bg-slate-900 rounded-2xl border-2 border-white/10 p-8 flex flex-col justify-between h-full relative overflow-hidden text-white shadow-2xl"
          >
            <div className="absolute inset-0 blueprint-grid opacity-15 pointer-events-none" />
            
            <div className="relative z-10 space-y-6">
              
              <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFB800] animate-ping" />
                  <span className="font-mono text-xs text-primary-light font-bold">OPERATOR SCREEN SYSTEM LOG 0{activeStep}</span>
                </div>
                <span className="font-mono text-[9px] text-[#A0AEC0] uppercase">HYDRAULIC-CALIBRATION</span>
              </div>

              {/* Chassis movement diagram simulation */}
              <div className="h-28 bg-[#0b0f19] border border-white/5 rounded-xl flex items-center justify-center relative overflow-hidden shadow-inner">
                <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />
                
                {/* Horizontal slide platform anchor */}
                <div className="absolute bottom-6 left-8 right-8 h-1 bg-primary/20">
                  <motion.div 
                    className="h-full bg-primary relative"
                    animate={{ width: `${(activeStep / 7) * 100}%` }}
                    transition={{ type: "spring", stiffness: 60 }}
                  />
                </div>

                {/* Vertical chassis lifting bounds */}
                <motion.div
                  className="absolute"
                  animate={{ 
                    x: `${(activeStep - 1) * 50}px`,
                    y: activeStep >= 5 ? "-20px" : "10px" 
                  }}
                  transition={{ type: "spring", stiffness: 60, damping: 14 }}
                >
                  <div className="flex flex-col items-center">
                    <Car className="w-10 h-10 text-[#FFB800]" />
                    <span className="text-[7px] font-mono text-primary uppercase tracking-widest font-bold">VEHICLE AT STEP 0{activeStep}</span>
                  </div>
                </motion.div>
              </div>

              <div className="space-y-2">
                <span className="text-[#FFB800] font-sans font-black text-6xl opacity-30 select-none block">
                  0{activeStep}
                </span>
                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white">
                  {steps[activeStep - 1].title}
                </h3>
                <p className="text-primary-light font-mono text-xs uppercase tracking-widest font-semibold">
                  {steps[activeStep - 1].sub}
                </p>
              </div>

              <p className="text-slate-300 font-sans text-xs sm:text-sm leading-relaxed font-light bg-black/40 border border-white/5 rounded-lg p-5">
                {steps[activeStep - 1].details}
              </p>

              {/* Interactive checkpoints list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono pt-4 text-slate-400">
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Velocity Limits Checked</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>No Occupants On Pad</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Solenoid wedge secured</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Emergency stop bypass ok</span>
                </div>
              </div>

            </div>

            {/* Manual Switch controls */}
            <div className="pt-8 border-t border-white/10 mt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono relative z-10 text-slate-500 gap-4">
              <span>MANUAL SEQUENCE CONTROLLER</span>
              
              <div className="flex gap-2 w-full sm:w-auto">
                <button
                  onClick={() => setActiveStep(activeStep > 1 ? activeStep - 1 : 7)}
                  className="flex-1 sm:flex-initial px-4 py-2 border border-white/10 hover:border-primary text-[10px] uppercase font-bold text-slate-300 bg-slate-900 rounded font-semibold transition-all cursor-pointer"
                >
                  PREVIOUS STATE
                </button>
                <button
                  onClick={() => setActiveStep(activeStep < 7 ? activeStep + 1 : 1)}
                  className="flex-1 sm:flex-initial px-5 py-2 bg-primary hover:bg-white text-secondary hover:text-black hover:scale-101 border border-transparent font-sans text-[10px] uppercase font-bold rounded transition-all cursor-pointer"
                >
                  NEXT PHASE
                </button>
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
