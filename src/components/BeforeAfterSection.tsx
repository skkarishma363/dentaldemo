"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BeforeAfter from "./ui/BeforeAfter";
import { ChevronLeft, ChevronRight, Calendar, Award, Shield } from "lucide-react";

interface CaseItem {
  id: "implants" | "whitening" | "smile" | "ortho" | "veneers";
  title: string;
  summary: string;
  duration: string;
  materials: string;
  outcome: string;
}

const transformationCases: CaseItem[] = [
  {
    id: "implants",
    title: "Dental Implants Restoration",
    summary: "Successfully replaced missing premolar with a titanium implant and custom E.max zirconia crown, fully restoring chew force and structural support.",
    duration: "3 Visits (5 Days)",
    materials: "Grade-5 Titanium, E.max Zirconia",
    outcome: "100% Bite Force Restored"
  },
  {
    id: "whitening",
    title: "Zoom Laser Whitening",
    summary: "Eliminated deep coffee and organic enamel stains, lifting teeth shade by 8 levels while preventing post-bleach sensitivity.",
    duration: "45 Minutes",
    materials: "Philips Zoom Hydrogen Gel",
    outcome: "8 Shades Bright Smile"
  },
  {
    id: "smile",
    title: "Full Arch Smile Makeover",
    summary: "Rehabilitated chipped, cracked, and discolored teeth using digital smile designs and hand-crafted porcelain crowns.",
    duration: "2 Visits (4 Days)",
    materials: "Feldspathic Porcelain",
    outcome: "Perfect Facial Symmetry"
  },
  {
    id: "ortho",
    title: "Clear Aligner Alignment",
    summary: "Corrected severe teeth crowding and arch rotation using a series of comfortable, removable clear trays.",
    duration: "9 Months",
    materials: "Invisalign SmartTrack",
    outcome: "Flawless Teeth Alignment"
  },
  {
    id: "veneers",
    title: "Veneers & Diastema Closure",
    summary: "Closed central gap (diastema) and contoured incisors using ultra-thin IPS E.max veneers for high-impact facial aesthetics.",
    duration: "2 Visits (3 Days)",
    materials: "IPS E.max Disilicate",
    outcome: "Permanent Smile Harmony"
  }
];

export default function BeforeAfterSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = right/forward, -1 = left/backward
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % transformationCases.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + transformationCases.length) % transformationCases.length);
  };

  // Touch handlers for mobile swipe
  const minSwipeDistance = 50;

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  // Framer Motion slide animations (600ms smooth tween)
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 150 : -150,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 150 : -150,
      opacity: 0
    })
  };

  const currentCase = transformationCases[currentIndex];

  return (
    <section id="results" className="py-16 md:py-20 bg-white relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cyan-50/20 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header with reduced vertical gaps */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2.5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary font-heading">
            SMILE TRANSFORMATIONS
          </h2>
          <h3 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 tracking-tight leading-tight">
            Real Outcomes. Life-Changing Artistry.
          </h3>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Real patient outcomes achieved through advanced dental treatments and personalized care. Drag the slider to review the clinical transformations.
          </p>
        </div>

        {/* Carousel Outer Wrapper */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto select-none">
          {/* Flanking Left Arrow (Visible on sm and up) */}
          <button
            onClick={prevSlide}
            className="hidden sm:flex w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/70 backdrop-blur-md text-slate-800 border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] items-center justify-center hover:scale-105 active:scale-95 transition-all duration-200 z-20 cursor-pointer hover:bg-white shrink-0"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-5.5 h-5.5 stroke-[2.5]" />
          </button>

          {/* Carousel Slide Card */}
          <div
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="flex-grow max-w-5xl bg-slate-50/50 border border-slate-100/80 rounded-[40px] p-6 sm:p-10 shadow-[0_15px_40px_-20px_rgba(15,23,42,0.04)] min-h-[460px] relative overflow-hidden"
          >
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "tween", ease: "easeInOut", duration: 0.6 },
                  opacity: { duration: 0.5 }
                }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start w-full"
              >
                {/* Left: Interactive Slider */}
                <div className="lg:col-span-7 w-full overflow-hidden rounded-[24px] shadow-xs">
                  <BeforeAfter type={currentCase.id} />
                </div>

                {/* Right: Treatment Details */}
                <div className="lg:col-span-5 text-left space-y-6 flex flex-col justify-between h-full self-stretch">
                  <div className="space-y-4">
                    <h4 className="text-xl sm:text-2xl font-heading font-extrabold text-slate-800 leading-tight">
                      {currentCase.title}
                    </h4>
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                      {currentCase.summary}
                    </p>
                  </div>

                  {/* Structured Details Grid (Stacks vertically on desktop, horizontally on tablet) */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3.5 pt-6 border-t border-slate-200/60 text-xs mt-auto">
                    {/* Duration */}
                    <div className="bg-white/60 backdrop-blur-xs p-3.5 rounded-2xl border border-slate-200/40 flex flex-col justify-between">
                      <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Treatment Duration</span>
                      <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-cyan-500 shrink-0" /> {currentCase.duration}
                      </span>
                    </div>

                    {/* Materials */}
                    <div className="bg-white/60 backdrop-blur-xs p-3.5 rounded-2xl border border-slate-200/40 flex flex-col justify-between">
                      <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Materials Used</span>
                      <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-cyan-500 shrink-0" /> {currentCase.materials}
                      </span>
                    </div>

                    {/* Outcome */}
                    <div className="bg-cyan-50/40 backdrop-blur-xs p-3.5 rounded-2xl border border-cyan-500/10 flex flex-col justify-between">
                      <span className="text-[9px] text-cyan-600 font-bold uppercase tracking-wider mb-1.5">Success Outcome</span>
                      <span className="font-heading font-extrabold text-cyan-600 flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5 text-cyan-500 shrink-0" /> {currentCase.outcome}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Flanking Right Arrow (Visible on sm and up) */}
          <button
            onClick={nextSlide}
            className="hidden sm:flex w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/70 backdrop-blur-md text-slate-800 border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] items-center justify-center hover:scale-105 active:scale-95 transition-all duration-200 z-20 cursor-pointer hover:bg-white shrink-0"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-5.5 h-5.5 stroke-[2.5]" />
          </button>
        </div>

        {/* Progress dots & Mobile controls (Closer below the card) */}
        <div className="flex items-center justify-center gap-6 mt-6">
          {/* Mobile Left Arrow (Only on max-sm) */}
          <button
            onClick={prevSlide}
            className="sm:hidden w-10 h-10 rounded-full bg-white/70 backdrop-blur-md text-slate-800 border border-white/60 shadow-md flex items-center justify-center hover:scale-105 active:scale-95 transition-all cursor-pointer"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Interactive Pagination Dots */}
          <div className="flex items-center gap-2">
            {transformationCases.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  index === currentIndex ? "w-6 bg-cyan-500" : "w-2 bg-slate-355 hover:bg-slate-400"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Page Counter */}
          <span className="text-xs font-bold text-slate-400 tracking-wider">
            {String(currentIndex + 1).padStart(2, "0")} / {String(transformationCases.length).padStart(2, "0")}
          </span>

          {/* Mobile Right Arrow (Only on max-sm) */}
          <button
            onClick={nextSlide}
            className="sm:hidden w-10 h-10 rounded-full bg-white/70 backdrop-blur-md text-slate-800 border border-white/60 shadow-md flex items-center justify-center hover:scale-105 active:scale-95 transition-all cursor-pointer"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
