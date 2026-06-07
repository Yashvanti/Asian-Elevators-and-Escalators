/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Sliders, ClipboardList, CheckCircle } from "lucide-react";
import { TECHNICAL_SPECS_DATA } from "../types";
import { motion, AnimatePresence } from "motion/react";

export default function TechSpecs() {
  const [activeTab, setActiveTab] = useState("stack-parking");

  const currentCategory = TECHNICAL_SPECS_DATA.find((c) => c.id === activeTab) || TECHNICAL_SPECS_DATA[0];

  return (
    <section id="specs" className="py-24 bg-white select-none relative overflow-hidden">
      {/* Absolute Background Image Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1920"
          alt="Architectural Blueprint Outlines"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-[0.035] mix-blend-luminosity filter brightness-95"
        />
      </div>
      
      {/* Light side grids decoration */}
      <div className="absolute right-0 top-1/2 w-[350px] h-[350px] dot-grid-dark opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <span className="text-primary font-mono text-xs uppercase tracking-widest font-extrabold block">
            TECHNICAL DOCUMENTATION & STATS
          </span>
          <h2 className="text-secondary font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Compliance Technical Datasheets
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mx-auto" />
          <p className="text-slate-500 font-sans text-sm sm:text-base leading-relaxed font-light">
            Review detailed physical thresholds, dimension bounds, dynamic loads, and electrical voltages certified by our Pune design board.
          </p>
        </motion.div>

        {/* Technical Tab Switchers with layout animation */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Vertical Tabs */}
          <div className="w-full lg:w-1/4 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 scrollbar-none border-b lg:border-b-0 border-slate-100">
            {TECHNICAL_SPECS_DATA.map((cat) => {
              const idxActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`py-4 px-5 rounded-xl text-left font-display font-bold text-xs uppercase tracking-widest whitespace-nowrap transition-all duration-300 w-full flex items-center justify-between group cursor-pointer relative overflow-hidden ${
                    idxActive
                      ? "bg-secondary text-primary border-l-4 border-primary shadow-md"
                      : "bg-surface hover:bg-slate-100/80 text-slate-600 border-l-4 border-transparent"
                  }`}
                  id={`tab-spec-${cat.id}`}
                >
                  <span className="truncate relative z-10">{cat.label}</span>
                  <Sliders className={`w-3.5 h-3.5 opacity-50 hidden sm:inline relative z-10 ${idxActive ? "text-primary animate-pulse" : "text-gray-400 group-hover:text-primary"}`} />
                </button>
              );
            })}
          </div>

          {/* Table Datasheet with cross fade */}
          <div className="w-full lg:w-3/4 bg-surface rounded-xl border border-slate-150/80 p-6 sm:p-8 space-y-6 shadow-md relative overflow-hidden" id="datasheet-table-panel">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-200/80 pb-4 gap-3">
                  <div>
                    <span className="font-mono text-[9px] text-primary font-bold uppercase tracking-widest block">OPERATING DATASHEET ID</span>
                    <h3 className="text-secondary font-display font-extrabold text-lg sm:text-xl">
                      {currentCategory.label}
                    </h3>
                  </div>
                  <div className="flex items-center space-x-1.5 bg-green-500/10 border border-green-500/25 text-emerald-700 px-3 py-1.5 rounded-lg font-mono text-[9px] uppercase font-bold">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>IS 14665 APPROVED</span>
                  </div>
                </div>

                {/* Table sheet details */}
                <div className="overflow-x-auto mt-4">
                  <table className="w-full text-left font-sans text-xs sm:text-sm whitespace-nowrap">
                    <thead>
                      <tr className="border-b border-slate-200/80 text-secondary font-display font-bold uppercase tracking-widest text-[10px] bg-slate-100">
                        {currentCategory.headers.map((hdr, idx) => (
                          <th key={idx} className="py-3.5 px-4 first:rounded-l-lg last:rounded-r-lg text-slate-700">
                            {hdr}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {currentCategory.rows.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                          <td className="py-4 px-4 font-bold text-slate-800">{row.parameter}</td>
                          <td className="py-4 px-4 font-mono text-primary font-bold">{row.value}</td>
                          <td className="py-4 px-4 text-slate-500 font-light italic text-xs truncate max-w-xs">{row.note || "Check architectural GA sheet"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Footnote notes */}
                <div className="bg-secondary/5 rounded-xl border border-slate-150/80 p-4.5 font-mono text-[10px] text-slate-500 leading-relaxed flex items-start space-x-3.5 mt-6">
                  <ClipboardList className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div className="space-y-1 font-light">
                    <p className="font-bold text-secondary uppercase tracking-widest text-[9px]">DESIGN CALIBRATION NOTICE:</p>
                    <p>Reported limits describe typical multi-stack models. Structural pile reinforcement parameters, head tolerances, and smart controls vary depending on site maps fabricated in Pune.</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
