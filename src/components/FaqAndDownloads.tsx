/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Download, FileText, ChevronDown, Check, Info } from "lucide-react";
import { DOWNLOADS_DATA } from "../types";
import { motion, AnimatePresence } from "motion/react";

export default function FaqAndDownloads() {
  const [downloadProgress, setDownloadProgress] = useState<Record<string, number>>({});
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  
  // Custom toast notifications inside app frame instead of browser alert()
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const simulateDownload = (id: string, name: string) => {
    if (downloadProgress[id] !== undefined) return;
    
    setDownloadProgress((prev) => ({ ...prev, [id]: 1 }));
    let progress = 1;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 18) + 6;
      if (progress >= 100) {
        progress = 100;
        setDownloadProgress((prev) => ({ ...prev, [id]: 100 }));
        clearInterval(interval);
        
        setTimeout(() => {
          setToastMessage(`SUCCESS: "${name}" has been processed and saved!`);
          
          setDownloadProgress((prev) => {
            const copy = { ...prev };
            delete copy[id];
            return copy;
          });
          
          // Clear toast automatically after 4 seconds
          setTimeout(() => setToastMessage(null), 4000);
        }, 400);
      } else {
        setDownloadProgress((prev) => ({ ...prev, [id]: progress }));
      }
    }, 120);
  };

  const faqs = [
    {
      q: "What are the core concrete civil slab requirements for anchoring a stacker?",
      a: "A minimum slab thickness of 150mm (6 inches) constructed in certified structural concrete grade M20/M25 is mandatory. The slab surface must be level with structural slope tolerances under 1/200. No soil anchoring or plaster foundations are allowed."
    },
    {
      q: "Does the system operate if there is a sudden power cut in the building?",
      a: "Yes. All our vertical lifts and hydraulic mechanical stackers are integrated with automatic backup battery relays or manual emergency bypass valves. Operating staff can lower elevated vehicle carriages manually and safely within 60 seconds."
    },
    {
      q: "Can executive mid-size SUVs be parked on the elevated hydraulic stack deck?",
      a: "Absolutely. Our flagship mechanical carriage supports loading profiles ranging from 2,000 kg up to heavy 2,700 kg structural indices. This comfortably allows heavy utility vehicles on either the upper level or the ground concrete slab."
    },
    {
      q: "What is your typical lead time from initial site survey to final mfg delivery?",
      a: "Typical draft layout blueprints, civil preparation manuals, Pune fabrication, site delivery, and final technical calibration take approximately 15 to 30 operating days depending on order size."
    }
  ];

  return (
    <section id="downloads" className="py-24 bg-white select-none relative overflow-hidden">
      {/* Absolute Background Image Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1920"
          alt="Engineering Office Collaboration Tables"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-[0.035] mix-blend-luminosity filter brightness-95"
        />
      </div>
      
      {/* Toast Notification Container */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 bg-[#0F172A] border border-primary text-white p-4 rounded-xl shadow-2xl flex items-center space-x-3.5 max-w-sm"
          >
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary flex items-center justify-center shrink-0">
              <Check className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-mono tracking-widest text-[#FFB800] font-bold">SYSTEM TELEMETRY</p>
              <p className="text-xs text-slate-300 font-sans leading-normal font-light">{toastMessage}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Premium B2B Downloads Cards (6 Cols) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <span className="text-primary font-mono text-xs uppercase tracking-widest font-extrabold block mb-1">
                CIVIL PRE-REQUISITES & SHEET DETAILS
              </span>
              <h2 className="text-secondary font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                Engineering Resource Center
              </h2>
              <div className="w-14 h-1 bg-primary rounded-full mt-2" />
              <p className="text-slate-500 font-sans text-xs sm:text-sm font-light mt-4 leading-relaxed">
                Download verified architectural GA layout drafts, site engineering blueprints, civil guidelines, and product catalogs straight to your system.
              </p>
            </div>

            <div className="space-y-4" id="download-cards-list">
              {DOWNLOADS_DATA.map((doc, idx) => {
                const prog = downloadProgress[doc.id];
                const isDownloading = prog !== undefined;

                return (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.01 }}
                    key={doc.id}
                    className="p-5 rounded-xl border border-slate-150/85 hover:border-primary/20 bg-surface flex items-center justify-between gap-4 group transition-all duration-350 relative overflow-hidden"
                  >
                    {/* Active Download slider visual */}
                    {isDownloading && (
                      <motion.div
                        className="absolute bottom-0 left-0 top-0 bg-primary/10 transition-all duration-150 ease-out z-0"
                        style={{ width: `${prog}%` }}
                      />
                    )}

                    <div className="relative z-10 flex items-center space-x-3.5">
                      <div className="w-11 h-11 bg-white rounded-lg flex items-center justify-center border border-slate-200 shadow-sm shrink-0 group-hover:bg-primary/5 group-hover:border-primary/40 transition-all duration-300">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="text-secondary font-display font-bold text-xs sm:text-sm tracking-wide group-hover:text-primary transition-colors">
                          {doc.title}
                        </h4>
                        <span className="text-[10px] text-slate-400 font-mono mt-1 block">
                          {doc.type} • {doc.size}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => simulateDownload(doc.id, doc.title)}
                      disabled={isDownloading}
                      className={`relative z-10 p-3 rounded shrink-0 border transition-all cursor-pointer ${
                        isDownloading
                          ? "bg-slate-900 border-white/5 text-[#FFB800] font-mono text-[10px]"
                          : "bg-white hover:bg-primary border-slate-200 hover:border-transparent text-secondary hover:text-black hover:scale-105 active:scale-95 group-hover:shadow-md"
                      }`}
                      id={`btn-download-${doc.id}`}
                    >
                      {isDownloading ? (
                        <span>{prog}%</span>
                      ) : (
                        <Download className="w-4 h-4" />
                      )}
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Technical QA Accordions FAQ (6 Cols) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <span className="text-primary font-mono text-xs uppercase tracking-widest font-extrabold block mb-1">
                ANSWERS FROM MECHANICAL EXPERTS
              </span>
              <h2 className="text-secondary font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                Frequently Asked Inquiries
              </h2>
              <div className="w-14 h-1 bg-primary rounded-full mt-2" />
              <p className="text-slate-500 font-sans text-xs sm:text-sm font-light mt-4 leading-relaxed">
                Review core queries answered by our Pune mechanical design room regarding structural certification guidelines, emergency procedures, and site preparation.
              </p>
            </div>

            <div className="space-y-3.5" id="faq-accordions-group">
              {faqs.map((faq, idx) => {
                const isOpen = activeFaq === idx;

                return (
                  <div
                    key={idx}
                    className="border border-slate-150/85 rounded-xl overflow-hidden flex flex-col transition-all duration-350"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className={`w-full p-4.5 text-left font-display font-bold text-xs sm:text-sm tracking-wide flex justify-between items-center transition-all cursor-pointer ${
                        isOpen ? "bg-secondary text-primary border-l-4 border-primary" : "bg-surface hover:bg-slate-100 text-secondary border-l-4 border-transparent"
                      }`}
                      id={`btn-faq-trigger-${idx}`}
                    >
                      <span className="pr-4 leading-normal">{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-primary" : "text-gray-400"}`} />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="bg-slate-50/50 border-t border-slate-100 overflow-hidden"
                        >
                          <p className="p-5 text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
