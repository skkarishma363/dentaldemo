"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, Menu, X, Phone, CalendarRange } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Specialists", href: "#specialists" },
    { name: "Technology", href: "#technology" },
    { name: "Results", href: "#results" },
    { name: "Reviews", href: "#reviews" },
    { name: "Find Us", href: "#contact" },
  ];

  useEffect(() => {
    // Scroll state for navbar backdrop
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    // Reset active link when in hero section
    const handleScrollTop = () => {
      if (window.scrollY < 250) {
        setActiveSection("");
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("scroll", handleScrollTop);

    // Intersection observer for section tracking
    const sections = navLinks.map(link => link.href.substring(1));
    const observers = sections.map(sectionId => {
      const el = document.getElementById(sectionId);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && window.scrollY >= 250) {
            setActiveSection(sectionId);
          }
        },
        {
          rootMargin: "-35% 0px -55% 0px", // Trigger active section near mid-viewport
          threshold: 0
        }
      );
      observer.observe(el);
      return { observer, el };
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scroll", handleScrollTop);
      observers.forEach(obs => {
        if (obs) {
          obs.observer.unobserve(obs.el);
        }
      });
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "py-3 px-4 md:px-8 mt-2 max-w-7xl mx-auto"
          : "py-6 px-6 md:px-12 w-full"
      }`}
    >
      <div
        className={`w-full mx-auto transition-all duration-500 rounded-3xl ${
          isScrolled
            ? "glass-panel shadow-lg border border-white/20 px-6 py-3"
            : "px-0 py-0 bg-transparent border-transparent"
        } flex items-center justify-between`}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white shadow-md shadow-sky-500/10 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 fill-white/10" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-extrabold text-lg leading-tight tracking-tight text-gradient bg-clip-text">
              APEX
            </span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 -mt-1">
              Dental Hospital
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => {
            const sectionId = link.href.substring(1);
            const isActive = activeSection === sectionId;

            return (
              <a
                key={link.name}
                href={link.href}
                className={`text-base font-semibold relative py-2 transition-all duration-300 hover:text-primary hover:scale-103 ${
                  isActive ? "text-primary font-bold" : "text-slate-600"
                }`}
              >
                <span>{link.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-full"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-4">
          <a
            href="tel:08978644036"
            className="flex items-center gap-2 text-slate-700 hover:text-primary transition-colors text-sm font-semibold px-4 py-2 rounded-xl hover:bg-slate-100/50"
          >
            <Phone className="w-4 h-4 text-primary" />
            <span>08978644036</span>
          </a>
          <a
            href="#booking"
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs md:text-sm font-semibold px-5 py-2.5 rounded-xl transition-all shadow-md shadow-slate-900/10 btn-premium"
          >
            <CalendarRange className="w-4 h-4" />
            <span>Book Appointment</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[76px] z-40 bg-slate-950/20 backdrop-blur-md lg:hidden">
          <div className="absolute top-0 left-0 right-0 bg-white border-b border-slate-100 shadow-xl px-6 py-8 flex flex-col gap-6 rounded-b-3xl">
            <nav className="flex flex-col gap-4 pl-6 relative">
              {navLinks.map((link) => {
                const sectionId = link.href.substring(1);
                const isActive = activeSection === sectionId;

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-lg font-bold transition-all py-1.5 relative ${
                      isActive ? "text-primary" : "text-slate-700"
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-primary rounded-r-full -ml-6" />
                    )}
                  </a>
                );
              })}
            </nav>
            <hr className="border-slate-100" />
            <div className="flex flex-col gap-4">
              <a
                href="tel:08978644036"
                className="flex items-center justify-center gap-2 border border-slate-200 text-slate-700 py-3 rounded-xl font-semibold hover:bg-slate-50 transition-colors"
              >
                <Phone className="w-4 h-4 text-primary" />
                <span>Call Hospital: 08978644036</span>
              </a>
              <a
                href="#booking"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-accent text-white py-3 rounded-xl font-semibold shadow-lg shadow-sky-500/10"
              >
                <CalendarRange className="w-4 h-4" />
                <span>Book Appointment</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
