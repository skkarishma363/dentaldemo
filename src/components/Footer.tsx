"use client";

import React from "react";
import { Sparkles, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-white/5 relative z-10 select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Brand details */}
          <div className="space-y-4 md:col-span-1 text-left">
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white">
                <Sparkles className="w-4.5 h-4.5 fill-white/10" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-base leading-tight tracking-tight text-white">
                  APEX
                </span>
                <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 -mt-1">
                  Dental Hospital
                </span>
              </div>
            </a>
            <p className="text-xs text-slate-500 leading-relaxed pt-2">
              Apex is Kakinada's leading specialized dental clinic. Providing pain-free computer-guided dental implants, microscopic nerve procedures, and digital smile makeovers.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3 text-left">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Clinic Treatments</h4>
            <ul className="text-xs space-y-2">
              <li><a href="#services" className="hover:text-primary transition-colors">Dental Implants</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Microscopic Root Canals</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Digital Smile Makeover</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Teeth Whitening</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Orthodontics & Aligners</a></li>
            </ul>
          </div>

          {/* Column 3: Sitemaps */}
          <div className="space-y-3 text-left">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Hospital</h4>
            <ul className="text-xs space-y-2">
              <li><a href="#specialists" className="hover:text-primary transition-colors">Our Specialists</a></li>
              <li><a href="#technology" className="hover:text-primary transition-colors">Advanced Tech</a></li>
              <li><a href="#results" className="hover:text-primary transition-colors">Before & Afters</a></li>
              <li><a href="#reviews" className="hover:text-primary transition-colors">Patient Reviews</a></li>
              <li><a href="#booking" className="hover:text-primary transition-colors">Online Booking</a></li>
            </ul>
          </div>

          {/* Column 4: Location Info */}
          <div className="space-y-3 text-left">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Emergency Contact</h4>
            <p className="text-xs text-slate-500">
              Opposite Apollo Pharmacy, Ramanayyapeta, Kakinada, AP, India - 533005
            </p>
            <div className="pt-2">
              <a
                href="tel:08978644036"
                className="text-white text-sm font-extrabold hover:text-primary transition-colors"
              >
                08978644036
              </a>
              <p className="text-[10px] text-slate-600 mt-1 uppercase font-bold tracking-wider">Available 9 AM to 9 PM</p>
            </div>
          </div>
        </div>

        <hr className="border-white/5" />

        {/* Footer bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 text-[11px] text-slate-600 gap-4">
          <p>© {new Date().getFullYear()} Apex Dental Hospital. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>MDS-Led Professional Care</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 hover:text-primary transition-colors font-bold uppercase tracking-wider cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
