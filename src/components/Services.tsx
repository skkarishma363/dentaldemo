"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { servicesData } from "@/data/services";

interface ServicesProps {
  onSelectTreatment: (treatmentId: string) => void;
}

export default function Services({ onSelectTreatment }: ServicesProps) {
  return (
    <section id="services" className="py-24 bg-slate-50 relative overflow-visible">
      {/* Decorative background glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-sky-100/30 blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full bg-teal-100/30 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary font-heading">
            OUR EXPERTISE
          </h2>
          <h3 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 tracking-tight leading-tight">
            Specialized Treatments, Elite Standards.
          </h3>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            From computerized implant rehabilitation to microscopic nerve therapies, Apex combines master clinical craftsmanship with European-grade dental technology.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {servicesData.map((service, index) => {
            const formattedIndex = String(index + 1).padStart(2, "0");

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                onClick={() => onSelectTreatment(service.id)}
                className="relative bg-white rounded-[32px] overflow-hidden border border-slate-100/80 shadow-[0_12px_30px_rgba(15,23,42,0.03)] hover:shadow-[0_30px_60px_rgba(15,23,42,0.1)] hover:-translate-y-2 transition-all duration-500 ease-in-out group flex flex-col h-[500px] p-6 cursor-pointer"
              >
                {/* Standard Top Image Container (Self-contained Flex child) */}
                <div className="relative w-full h-[200px] rounded-[20px] overflow-hidden bg-slate-50 shrink-0">
                  <img
                    src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${service.imageUrl}`}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Subtle vignette glow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/15 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Index badge inside image corner */}
                  <span className="absolute top-4 right-4 bg-white/70 backdrop-blur-xs px-2.5 py-1 rounded-lg text-[10px] font-bold text-slate-500 select-none">
                    {formattedIndex}
                  </span>
                </div>

                {/* Content Area (Default Complete State) */}
                <div className="flex flex-col items-center justify-center text-center py-6 flex-grow">
                  <h4 className="text-lg font-heading font-extrabold text-slate-800 tracking-tight leading-tight group-hover:text-primary transition-colors">
                    {service.title}
                  </h4>
                  
                  {/* Accent Divider Line */}
                  <div className="h-[2px] bg-primary/20 my-3 w-10 rounded-full transition-all group-hover:w-16 group-hover:bg-primary" />

                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed max-w-xs px-2 line-clamp-2">
                    {service.shortDesc}
                  </p>
                  
                  {/* Subtle hover prompt */}
                  <div className="text-[10px] font-bold text-primary flex items-center gap-1 mt-4 group-hover:opacity-0 transition-opacity">
                    <span>Learn more</span>
                    <ArrowRight className="w-3 h-3 stroke-[2.5]" />
                  </div>
                </div>

                {/* Sliding Detail Drawer Overlay (Slides up from the bottom boundary) */}
                <div className="absolute bottom-0 inset-x-0 bg-white/98 border-t border-slate-100 p-6 flex flex-col justify-between h-[300px] transition-transform duration-500 ease-in-out translate-y-full group-hover:translate-y-0 rounded-t-[28px] shadow-[0_-15px_30px_rgba(15,23,42,0.03)] z-20">
                  
                  <div className="text-left space-y-2">
                    <h5 className="text-base font-heading font-extrabold text-slate-800 leading-tight">
                      {service.title}
                    </h5>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
                      {service.longDesc}
                    </p>
                  </div>

                  {/* Bullet Benefits */}
                  <ul className="text-[10px] text-slate-600 space-y-1.5 text-left py-1">
                    {service.benefits.slice(0, 3).map((benefit, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Time / Recovery Metadata */}
                  <div className="flex justify-between items-center text-[9px] font-bold text-slate-400 bg-slate-50 p-2 rounded-lg border border-slate-100">
                    <span>Time: {service.duration.replace(" per session", "")}</span>
                    <span>Recovery: {service.recovery}</span>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectTreatment(service.id);
                    }}
                    className="w-full text-center text-xs font-bold text-white bg-slate-900 hover:bg-slate-850 py-3 rounded-xl transition-all shadow-md block btn-premium cursor-pointer"
                  >
                    Book This Treatment
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
