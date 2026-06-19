"use client";

import React from "react";
import { Star, CheckCircle } from "lucide-react";
import { testimonialsData, Testimonial } from "@/data/testimonials";

export default function Testimonials() {
  // We duplicate the lists to ensure continuous seamless looping in the marquee ticker
  const firstRowTestimonials = [...testimonialsData, ...testimonialsData];
  const secondRowTestimonials = [...testimonialsData].reverse().concat([...testimonialsData].reverse());

  const renderReviewCard = (review: Testimonial, index: number) => {
    return (
      <div
        key={`${review.id}-${index}`}
        className="w-[300px] md:w-[350px] shrink-0 bg-white border border-slate-100 rounded-3xl p-6 shadow-xs flex flex-col justify-between h-[210px] select-none hover:shadow-lg hover:border-sky-500/10 transition-all duration-300"
      >
        <div className="space-y-2">
          {/* Header: Name, location, verified */}
          <div className="flex justify-between items-start">
            <div className="text-left">
              <h5 className="font-heading font-extrabold text-sm text-slate-800 flex items-center gap-1.5">
                {review.name}
                <CheckCircle className="w-3.5 h-3.5 text-sky-400 fill-sky-50" />
              </h5>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">
                {review.location}
              </p>
            </div>
            {/* Google Logo text style */}
            <span className="text-[10px] font-extrabold text-slate-400">
              <span className="text-sky-500">G</span>
              <span className="text-rose-500">o</span>
              <span className="text-amber-500">o</span>
              <span className="text-sky-500">g</span>
              <span className="text-emerald-500">l</span>
              <span className="text-rose-500">e</span>
            </span>
          </div>

          {/* Stars */}
          <div className="flex items-center gap-0.5 text-amber-400">
            {Array.from({ length: review.rating }).map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
            ))}
          </div>

          {/* Comment */}
          <p className="text-xs text-slate-500 leading-relaxed text-left line-clamp-3">
            "{review.comment}"
          </p>
        </div>

        {/* Footer: Treatment & Date */}
        <div className="flex justify-between items-center border-t border-slate-100 pt-3 text-[10px] font-semibold text-slate-400">
          <span className="bg-sky-50 text-primary px-2 py-0.5 rounded-md font-bold uppercase tracking-wide">
            {review.treatment}
          </span>
          <span>{review.date}</span>
        </div>
      </div>
    );
  };

  return (
    <section id="reviews" className="py-24 bg-white relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-sky-50/40 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 text-center">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary font-heading">
            PATIENT STORIES
          </h2>
          <h3 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 tracking-tight leading-tight">
            Loved by Patients. Trusted by Families.
          </h3>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Discover how Apex Dental Hospital is reshaping dental experiences in Kakinada. Our commitment to comfort, safety, and advanced methods shines through in patient smiles.
          </p>
        </div>
      </div>

      {/* Marquee Tickers */}
      <div className="space-y-6 max-w-[100vw] overflow-hidden py-4">
        {/* Row 1: Left to Right scrolling */}
        <div className="flex gap-6 w-max animate-marquee hover:[animation-play-state:paused] transition-all">
          {firstRowTestimonials.map((review, i) => renderReviewCard(review, i))}
        </div>

        {/* Row 2: Right to Left scrolling */}
        <div className="flex gap-6 w-max animate-marquee-reverse hover:[animation-play-state:paused] transition-all">
          {secondRowTestimonials.map((review, i) => renderReviewCard(review, i))}
        </div>
      </div>
    </section>
  );
}
