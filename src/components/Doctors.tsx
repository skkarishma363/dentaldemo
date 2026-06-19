"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, GraduationCap, Clock, Sparkles, CheckCircle2 } from "lucide-react";
import { doctorsData, DoctorProfile } from "@/data/doctors";

export default function Doctors() {
  // Premium doctor illustration avatar to use as a bulletproof visual fallback
  const renderDoctorAvatar = (id: string) => {
    const isSandeep = id === "dr-sandeep";
    const bgGrad = isSandeep
      ? "from-sky-500/20 via-sky-600/5 to-slate-900"
      : "from-teal-500/20 via-teal-600/5 to-slate-900";
    
    const highlightColor = isSandeep ? "#0ea5e9" : "#14b8a6";

    return (
      <div className={`w-full h-full bg-gradient-to-tr ${bgGrad} flex items-center justify-center relative select-none`}>
        {/* Abstract futuristic medical graphic lines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:10px_10px] opacity-40" />
        <div className="absolute w-64 h-64 rounded-full border border-white/5 animate-pulse-slow" />

        <svg viewBox="0 0 200 200" className="w-48 h-48 drop-shadow-2xl z-10">
          {/* Doctor Coat Silhouette */}
          <path
            d="M 50,160 C 50,135 65,120 90,120 L 110,120 C 135,120 150,135 150,160 L 150,200 L 50,200 Z"
            fill="#1e293b"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1.5"
          />
          {/* Shirt/Tie or Scrub */}
          {isSandeep ? (
            // Shirt & Tie
            <>
              <path d="M 85,120 L 100,150 L 115,120 Z" fill="#ffffff" />
              <path d="M 97,130 L 103,130 L 100,180 Z" fill="#0ea5e9" />
            </>
          ) : (
            // V-Neck Scrub
            <path d="M 85,120 L 100,145 L 115,120 Z" fill="#14b8a6" />
          )}

          {/* Coat Collar Left & Right */}
          <path d="M 50,160 L 85,120 L 93,145 Z" fill="#334155" />
          <path d="M 150,160 L 115,120 L 107,145 Z" fill="#334155" />

          {/* Head / Face silhouette */}
          <circle cx="100" cy="80" r="30" fill="#f8fafc" stroke="rgba(255,255,255,0.05)" />
          
          {/* Spectacles for Dr. Sandeep / Medical cap for Dr. Sravani */}
          {isSandeep ? (
            <path
              d="M 85,78 C 85,78 90,73 95,78 M 105,78 C 105,78 110,73 115,78"
              stroke="#64748b"
              strokeWidth="2"
              fill="none"
            />
          ) : (
            // Cap
            <path
              d="M 70,70 C 70,55 130,55 130,70 Z"
              fill="#0f172a"
              stroke="#14b8a6"
              strokeWidth="1.5"
            />
          )}

          {/* Stethoscope */}
          <path
            d="M 75,120 C 75,135 125,135 125,120"
            stroke="#94a3b8"
            strokeWidth="2.5"
            fill="none"
          />
        </svg>

        {/* Small brand badge */}
        <div className="absolute top-4 right-4 bg-slate-900/60 border border-white/10 px-3 py-1 rounded-full backdrop-blur-xs">
          <span className="text-[9px] text-white font-bold uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5" style={{ color: highlightColor }} />
            MDS Specialist
          </span>
        </div>
      </div>
    );
  };

  return (
    <section id="specialists" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary font-heading">
            CLINICAL LEADERSHIP
          </h2>
          <h3 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 tracking-tight leading-tight">
            Meet the Specialists.
          </h3>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Apex is led by highly qualified dual-consultant MDS dentists, bringing advanced dental skills, global training, and compassionate care to every procedure.
          </p>
        </div>

        {/* Profiles Loop */}
        <div className="space-y-20">
          {doctorsData.map((doctor, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={doctor.id}
                className={`flex flex-col lg:flex-row gap-12 items-center ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Image / Vector Illustration Column */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className="w-full lg:w-5/12 aspect-[4/5] rounded-[36px] overflow-hidden shadow-2xl border border-slate-100 shrink-0"
                >
                  {renderDoctorAvatar(doctor.id)}
                </motion.div>

                {/* Content Details Column */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="w-full lg:w-7/12 space-y-6 text-left"
                >
                  <div className="space-y-2">
                    <h4 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900">
                      {doctor.name}
                    </h4>
                    <p className="text-primary font-semibold text-sm sm:text-base">
                      {doctor.role}
                    </p>
                  </div>

                  <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
                    {doctor.bio}
                  </p>

                  {/* Credentials / Qualifications Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-slate-100">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-sky-50 text-primary flex items-center justify-center shrink-0 mt-0.5">
                        <GraduationCap className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Qualifications</p>
                        <p className="text-xs font-semibold text-slate-700 mt-0.5">{doctor.qualifications}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-teal-50 text-accent flex items-center justify-center shrink-0 mt-0.5">
                        <Clock className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Experience</p>
                        <p className="text-xs font-semibold text-slate-700 mt-0.5">{doctor.experience}</p>
                      </div>
                    </div>
                  </div>

                  {/* Achievements Grid */}
                  <div className="space-y-3">
                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                      Distinguished Credentials
                    </h5>
                    <ul className="space-y-2">
                      {doctor.achievements.map((ach, i) => (
                        <li key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-600">
                          <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Focus Badges */}
                  <div className="pt-2">
                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                      Clinical Focus Areas
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {doctor.focus.map((fc, i) => (
                        <span
                          key={i}
                          className="text-xs font-semibold text-slate-600 bg-slate-50 border border-slate-100 px-3.5 py-1.5 rounded-full"
                        >
                          {fc}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
