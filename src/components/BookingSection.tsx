"use client";

import React from "react";
import InteractiveForm from "./ui/InteractiveForm";
import { ShieldCheck, Heart, Stethoscope, FileSpreadsheet } from "lucide-react";

interface BookingSectionProps {
  selectedTreatment: string;
  setSelectedTreatment: (val: string) => void;
}

export default function BookingSection({ selectedTreatment, setSelectedTreatment }: BookingSectionProps) {
  return (
    <section id="booking" className="py-24 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-sky-500/5 blur-3xl -z-10" />
      <div className="absolute bottom-0 right-10 w-[350px] h-[350px] rounded-full bg-teal-500/5 blur-3xl -z-10" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:32px_32px] opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left: Premium content callouts */}
        <div className="lg:col-span-6 space-y-8 text-left">
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-sky-400 font-heading">
              ONLINE SCHEDULING
            </h2>
            <h3 className="text-3xl sm:text-4xl font-heading font-extrabold text-white tracking-tight leading-tight">
              Begin Your Smile Journey.
            </h3>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Book your premium consultation session today. Experience zero-waiting times, transparent diagnostics, and expert treatment planning from our certified clinical directors.
            </p>
          </div>

          {/* Interactive consultation benefits list */}
          <div className="space-y-5">
            {/* item 1 */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-sky-400">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Expert Oral Diagnosis</h4>
                <p className="text-slate-400 text-xs mt-1">
                  Includes dental microscopes and high-definition intraoral 3D camera scans to analyze structural micro-cavities.
                </p>
              </div>
            </div>

            {/* item 2 */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-emerald-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Zero-compromise Sterilization</h4>
                <p className="text-slate-400 text-xs mt-1">
                  Apex enforces rigid Class-B vacuum sterilization procedures matching global healthcare safety directives.
                </p>
              </div>
            </div>

            {/* item 3 */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-purple-400">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Transparent Treatment Costs</h4>
                <p className="text-slate-400 text-xs mt-1">
                  Receive a detailed breakdown of treatment options, material lifespans, and flexible installment plans.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: The interactive booking form */}
        <div className="lg:col-span-6 w-full">
          <InteractiveForm 
            selectedTreatment={selectedTreatment} 
            setSelectedTreatment={setSelectedTreatment} 
          />
        </div>
      </div>
    </section>
  );
}
