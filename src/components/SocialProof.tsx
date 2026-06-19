"use client";

import React from "react";
import { Star, ShieldCheck, Sparkles, Award } from "lucide-react";

export default function SocialProof() {
  return (
    <section className="py-8 bg-white border-y border-slate-100 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4">
        {/* Google Reviews Badge */}
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="text-2xl font-extrabold text-slate-800 tracking-tight">4.9</span>
              <div className="flex items-center text-amber-400">
                <Star className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                <Star className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                <Star className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                <Star className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                <Star className="w-4 h-4 fill-amber-400 stroke-amber-400" />
              </div>
            </div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">
              Based on 480+ Google Patient Reviews
            </p>
          </div>
          <div className="h-8 w-px bg-slate-200 hidden md:block" />
        </div>

        {/* Certifications & Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
          {/* Badge 1 */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sky-50 text-primary flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-slate-800 uppercase tracking-wide leading-none">ISO 9001:2015</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Certified Sterilization Standards</p>
            </div>
          </div>

          {/* Badge 2 */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-teal-50 text-accent flex items-center justify-center shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-slate-800 uppercase tracking-wide leading-none">MDS Specialists</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Dual-Consultant Led Hospital</p>
            </div>
          </div>

          {/* Badge 3 */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-500 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-slate-800 uppercase tracking-wide leading-none">Digital Workflows</p>
              <p className="text-[10px] text-slate-400 mt-0.5">3D Scanning & CBCT Diagnostics</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
