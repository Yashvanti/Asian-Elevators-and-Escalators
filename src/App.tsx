/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Products from "./components/Products";
import EngineeringShowcase from "./components/EngineeringShowcase";
import SafetyInstructions from "./components/SafetyInstructions";
import TechSpecs from "./components/TechSpecs";
import HowItWorks from "./components/HowItWorks";
import FaqAndDownloads from "./components/FaqAndDownloads";
import ProjectsAndTrust from "./components/ProjectsAndTrust";
import Contact from "./components/Contact";
import { Hammer, Scale, ShieldCheck, Mail, Phone, MapPin, Facebook, Linkedin, ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [consultationTrigger, setConsultationTrigger] = useState(0);

  const handleConsultationClick = () => {
    setConsultationTrigger((prev) => prev + 1);
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen bg-white text-secondary font-sans selection:bg-primary selection:text-white antialiased">
      
      {/* 1. Header Navigation Glass Header */}
      <Navbar onConsultationClick={handleConsultationClick} />

      {/* 2. Main Page Layout Grid sections */}
      <main id="main-content">
        
        {/* Hero Section Banner */}
        <Hero
          onExploreProducts={() => handleScrollToSection("solutions")}
          onDownloadBrochure={() => handleScrollToSection("downloads")}
        />

        {/* About Section & Milestones counter */}
        <About />

        {/* Symmetrical Products 3x2 Grid layout */}
        <Products />

        {/* Dynamic Interactive CAD Shop floor GA Blueprint Showcase */}
        <EngineeringShowcase />

        {/* How It Works operational timelines flow */}
        <HowItWorks />

        {/* Certified Multi-Tab Technical datasheets */}
        <TechSpecs />

        {/* Warning cards & Highlighted banners safety board */}
        <SafetyInstructions />

        {/* Projects Masonry filterable showcases & Testimonials client slider */}
        <ProjectsAndTrust />

        {/* PDF sheet center downloads section & FAQs accordions */}
        <FaqAndDownloads />

        {/* Location coordinate anchors with contact inquiry form & floating controls */}
        <Contact consultationTrigger={consultationTrigger} />

      </main>

      {/* 3. Modern Dark B2B Industrial Footer */}
      <footer className="bg-[#0b0f19] text-gray-400 font-sans border-t border-white/5 py-16 text-xs sm:text-sm select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-white/5 pb-12 mb-12">
            
            {/* Company brief profile */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center space-x-2">
                <div className="bg-primary text-secondary p-2 rounded flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-display font-medium tracking-wider text-sm leading-none">
                    ASIAN
                  </span>
                  <span className="text-primary font-sans font-bold tracking-tight text-xs">
                    ELEVATORS & ESCALATORS
                  </span>
                </div>
              </div>
              <p className="text-slate-400 font-light leading-relaxed">
                Specializing in cutting-edge hydraulic stack parking, smart car lifts, and heavy vertical mobility infrastructures tailored for high-density B2B setups in Pune and metropolitan India.
              </p>
              <div className="flex items-center space-x-3 pt-2">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/40 p-2.5 rounded text-slate-300 hover:text-white transition-all cursor-pointer"
                  title="Follow us on Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/40 p-2.5 rounded text-slate-300 hover:text-white transition-all cursor-pointer"
                  title="Connect on LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Links navigation rails list */}
            <div className="lg:col-span-2 space-y-3.5">
              <h4 className="text-white font-display font-bold text-xs uppercase tracking-widest border-l-2 border-primary pl-2 mb-4">
                Corporate Links
              </h4>
              <ul className="space-y-2">
                {["Home", "About", "Solutions", "Safety", "Projects", "Contact"].map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="hover:text-primary transition-colors text-slate-400"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products quick anchors */}
            <div className="lg:col-span-3 space-y-3.5">
              <h4 className="text-white font-display font-bold text-xs uppercase tracking-widest border-l-2 border-primary pl-2 mb-4">
                Machinery Solutions
              </h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#solutions" className="hover:text-primary transition-colors">Hydraulic Stack Parkers</a></li>
                <li><a href="#solutions" className="hover:text-primary transition-colors">Puzzle Multi-level Garages</a></li>
                <li><a href="#solutions" className="hover:text-primary transition-colors">PMSM Passenger Elevators</a></li>
                <li><a href="#solutions" className="hover:text-primary transition-colors">Heavy Freight Lift Systems</a></li>
                <li><a href="#solutions" className="hover:text-primary transition-colors">Smart Speed Transit Escalators</a></li>
                <li><a href="#solutions" className="hover:text-primary transition-colors">Factory Wall Guide Lifts</a></li>
              </ul>
            </div>

            {/* Address coordinate parameters summary details */}
            <div className="lg:col-span-3 space-y-3.5">
              <h4 className="text-white font-display font-bold text-xs uppercase tracking-widest border-l-2 border-primary pl-2 mb-4">
                Locational Anchors
              </h4>
              <ul className="space-y-3 font-sans text-slate-400 leading-normal font-light">
                <li className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span><strong>Headquarters:</strong> Continental Chambers, Karve Rd, Pune</span>
                </li>
                <li className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-[#FFB800] shrink-0 mt-0.5" />
                  <span><strong>Plant Node:</strong> Shindewadi Pune-Bangalore Highway</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Mail className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <a href="mailto:asiansalespune1@gmail.com" className="hover:text-[#FFB800] break-all">asiansalespune1@gmail.com</a>
                </li>
              </ul>
            </div>

          </div>

          {/* Copyright copyright info disclaimer */}
          <div className="flex flex-col sm:flex-row justify-between items-center text-slate-500 font-mono text-[10px] gap-4">
            <div>
              <span>© {new Date().getFullYear()} Asian Elevators & Escalators. All rights reserved.</span>
            </div>
            <div className="flex space-x-4">
              <span className="hover:text-primary cursor-pointer">IS-14665 Compliance Security Certified</span>
              <span className="text-slate-700">|</span>
              <span className="hover:text-primary cursor-pointer">Mfg Works India</span>
            </div>
          </div>

        </div>
      </footer>

      {/* Real time back-to-top absolute anchor scroll trigger */}
      <button
        onClick={() => {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="fixed bottom-6 left-6 z-40 bg-slate-900 border border-white/10 hover:border-primary p-3 rounded-full text-slate-300 hover:text-white shadow-2xl hover:scale-110 active:scale-95 transition-all text-xs outline-none cursor-pointer hidden sm:flex"
        title="Scroll back to structural summit"
      >
        <ArrowUp className="w-4 h-4 text-primary" />
      </button>

    </div>
  );
}
