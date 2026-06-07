/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Hammer, Menu, X, Phone, ShieldCheck, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  onConsultationClick: () => void;
}

export default function Navbar({ onConsultationClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Solutions", href: "#solutions" },
    { name: "Engineering Demo", href: "#engineering-showcase" },
    { name: "Safety", href: "#safety" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-nav shadow-lg py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Brand Title */}
          <a href="#home" className="flex items-center space-x-2 group focus:outline-none" id="nav-brand-logo">
            <div className="bg-primary hover:bg-primary-dark text-secondary p-2 rounded-lg transition-transform duration-300 group-hover:rotate-6 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-display font-medium tracking-wide text-xs sm:text-base leading-none">
                ASIAN
              </span>
              <span className="text-primary font-sans font-bold tracking-tight text-xs sm:text-sm">
                ELEVATORS & ESCALATORS
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-primary transition-colors text-xs font-semibold uppercase tracking-wider font-sans relative group py-2"
                id={`nav-link-${link.name.toLowerCase().replace(/ /g, "-")}`}
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Consultation CTA action */}
          <div className="hidden sm:flex items-center space-x-4">
            <a
              href="tel:+918149814981"
              className="flex items-center text-xs font-mono font-bold text-gray-300 hover:text-primary transition-colors pr-2 space-x-1"
              title="Call Sales Office"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>SALES OFFICE</span>
            </a>
            <button
              onClick={onConsultationClick}
              id="btn-nav-consultation"
              className="bg-primary hover:bg-white text-secondary hover:text-black font-sans text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded hover:scale-105 active:scale-95 transition-all flex items-center space-x-2 border border-transparent hover:border-primary shadow-sm cursor-pointer"
            >
              <span>Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Hamburger Menu Toggle on Mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white hover:text-primary p-2 focus:outline-none"
            aria-label="Toggle navigation menu"
            id="btn-mobile-menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-secondary border-b border-primary/20 overflow-hidden"
            id="mobile-nav-panel"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-gray-300 hover:text-primary text-sm font-semibold uppercase tracking-wider py-2 font-display border-b border-gray-800/50"
                  id={`nav-mob-link-${link.name.toLowerCase().replace(/ /g, "-")}`}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 flex flex-col space-y-4">
                <a
                  href="tel:+918149814981"
                  className="flex items-center text-sm font-mono text-gray-300 hover:text-primary space-x-2 justify-center py-2 bg-gray-900 rounded border border-gray-800"
                >
                  <Phone className="w-4 h-4 text-primary" />
                  <span>CALL: +91 8149 8149 81</span>
                </a>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onConsultationClick();
                  }}
                  className="w-full text-center bg-primary hover:bg-white text-secondary text-sm font-bold uppercase tracking-wider py-3 rounded shadow hover:scale-[1.02] cursor-pointer"
                >
                  Request Consultation
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
