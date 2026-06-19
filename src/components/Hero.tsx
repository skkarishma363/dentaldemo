"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Phone, Check, ShieldCheck, Heart, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50">
      {/* Decorative gradient meshes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-sky-100/40 blur-3xl -z-10" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] rounded-full bg-teal-50/50 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Heading and CTAs */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-50 border border-sky-100/60 shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary fill-sky-200" />
            <span className="text-xs font-bold uppercase tracking-widest text-primary font-heading">
              EAST GODAVARI'S MOST ADVANCED DENTAL CENTER
            </span>
          </motion.div>

          {/* Large Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight text-slate-900 leading-[1.08]"
          >
            The Future of Dental Care,{" "}
            <span className="text-gradient-teal">Designed Around You.</span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-slate-500 text-base md:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
          >
            Apex Dental Hospital brings world-class digital dentistry, painless microscopic implants, and precision smile makeovers to Ramanayyapeta. Experience premium comfort under MDS specialists.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <a
              href="#booking"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all btn-premium"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="tel:08978644036"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold px-8 py-4 rounded-2xl transition-colors"
            >
              <Phone className="w-4 h-4 text-primary" />
              <span>Call 08978644036</span>
            </a>
          </motion.div>

          {/* Key Value Propositions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-100 max-w-lg mx-auto lg:mx-0"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 justify-center lg:justify-start">
              <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </div>
              <span>Painless Implants</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 justify-center lg:justify-start">
              <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </div>
              <span>MDS Endodontists</span>
            </div>
            <div className="col-span-2 sm:col-span-1 flex items-center gap-2 text-xs font-semibold text-slate-600 justify-center lg:justify-start">
              <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </div>
              <span>Digital Scan Lab</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Layered Premium Image & Stats */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-[320px] sm:w-[380px] md:w-[400px] aspect-[4/5] rounded-[40px] bg-slate-900 overflow-hidden relative shadow-[0_30px_100px_rgba(15,23,42,0.18)] border border-slate-800/10"
          >
            {/* The new clinical image */}
            <img
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/hero.jpg`}
              alt="Clinical Specialist at Apex Dental Hospital"
              className="w-full h-full object-cover"
            />
            
            {/* Subtle premium gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent pointer-events-none" />
            
            {/* Diagnostics details overlay */}
            <div className="absolute bottom-6 left-6 text-left z-10">
              <p className="text-[9px] text-sky-400 font-bold uppercase tracking-wider">APEX CLINICAL SUITE</p>
              <h4 className="text-xs font-semibold text-white">Advanced Endodontics & Implants</h4>
            </div>
          </motion.div>

          {/* Floating Statistic Card 1: 5000+ Happy Patients */}
          <motion.div
            initial={{ opacity: 0, x: -30, y: -20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute left-[-20px] top-[15%] w-40 glass-panel p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-white/50 hover:-translate-y-1 transition-transform"
          >
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-primary flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5 fill-primary/10" />
            </div>
            <div>
              <p className="text-xl font-heading font-extrabold text-slate-900 leading-none">5,000+</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Happy Patients</p>
            </div>
          </motion.div>

          {/* Floating Statistic Card 2: 10+ Years Experience */}
          <motion.div
            initial={{ opacity: 0, x: 30, y: 30 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute right-[-20px] bottom-[20%] w-40 glass-panel p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-white/50 hover:-translate-y-1 transition-transform"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-accent flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-xl font-heading font-extrabold text-slate-900 leading-none">10+ Years</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Specialist Exp.</p>
            </div>
          </motion.div>


        </div>
      </div>
    </section>
  );
}
