"use client";

import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { technologyData } from "@/data/technology";

export default function TechBento() {
  const getIcon = (iconName: string, colorClass: string) => {
    const IconComponent = (Icons as any)[iconName] || Icons.HelpCircle;
    return <IconComponent className={`w-5 h-5 ${colorClass}`} />;
  };

  return (
    <section id="technology" className="py-32 bg-slate-950 text-white relative overflow-hidden">
      {/* Decorative Glowing radial meshes */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-cyan-500/5 blur-3xl -z-10" />
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] rounded-full bg-sky-500/5 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-24 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400 font-heading">
            ADVANCED TECHNOLOGY
          </h2>
          <h3 className="text-3xl sm:text-4xl font-heading font-extrabold text-white tracking-tight leading-tight">
            Digital Diagnostics. Flawless Precision.
          </h3>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            We operate at the intersection of medical engineering and dental art. Our hospital features advanced European diagnostics and strict sterilization protocols.
          </p>
        </div>

        {/* Redesigned Bento Grid (Balanced 2-column system) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {technologyData.map((tech, index) => {
            const isFullWidth = tech.id === "sterilization";

            return (
              <motion.div
                key={tech.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className={`glass-panel-dark bg-gradient-to-tr from-slate-950 via-slate-900/60 to-slate-950 rounded-[32px] p-8 flex flex-col justify-between overflow-hidden relative group border border-white/5 hover:border-cyan-500/25 hover:shadow-[0_0_40px_rgba(6,182,212,0.08)] hover:-translate-y-1.5 transition-all duration-500 ${
                  isFullWidth ? "md:col-span-2 min-h-[220px]" : "min-h-[280px]"
                }`}
              >
                {/* Visual scan grids inside bento box background */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:24px_24px] opacity-20 pointer-events-none" />

                {/* Top Row: Icon & Category */}
                <div className="flex justify-between items-center z-10 w-full mb-6">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/5 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    {getIcon(tech.iconName, "text-cyan-400")}
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-cyan-500/80">
                    {tech.category}
                  </span>
                </div>

                {/* Center Row: Details */}
                <div className="space-y-3 z-10 flex-grow text-left">
                  <h4 className="text-xl sm:text-2xl font-heading font-extrabold text-white tracking-tight leading-tight group-hover:text-cyan-300 transition-colors">
                    {tech.name}
                  </h4>
                  <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
                    {tech.description}
                  </p>
                </div>

                {/* Bottom Row: Highlights */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 z-10 pt-6 border-t border-white/5 mt-6 text-xs w-full">
                  <span className="text-slate-500 font-medium">
                    {tech.benefit}
                  </span>
                  <span className="font-heading font-extrabold text-cyan-400 bg-cyan-500/10 px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest border border-cyan-500/15">
                    {tech.highlight}
                  </span>
                </div>

                {/* Corner light reflection */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-radial-gradient from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
