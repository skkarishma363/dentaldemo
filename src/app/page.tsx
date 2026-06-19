"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Doctors from "@/components/Doctors";
import TechBento from "@/components/TechBento";
import BeforeAfterSection from "@/components/BeforeAfterSection";
import Testimonials from "@/components/Testimonials";
import BookingSection from "@/components/BookingSection";
import ContactMap from "@/components/ContactMap";
import Footer from "@/components/Footer";

export default function Home() {
  const [selectedTreatment, setSelectedTreatment] = useState<string>("");

  const handleSelectTreatment = (treatmentId: string) => {
    setSelectedTreatment(treatmentId);
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Premium Navigation */}
      <Header />

      <main className="flex-grow">
        {/* Unforgettable First Impression Hero */}
        <Hero />

        {/* Specialized Interactive Services Grid */}
        <Services onSelectTreatment={handleSelectTreatment} />

        {/* Luxury Doctors Showcase */}
        <Doctors />

        {/* Advanced Technology Bento Grid */}
        <TechBento />

        {/* Interactive Smile Transformation comparison sliders */}
        <BeforeAfterSection />

        {/* Google Reviews testimonial marquee */}
        <Testimonials />

        {/* Frictionless online booking form */}
        <BookingSection 
          selectedTreatment={selectedTreatment} 
          setSelectedTreatment={setSelectedTreatment} 
        />

        {/* Contact details & embedded Google Map */}
        <ContactMap />
      </main>

      {/* Elite dark-themed Footer */}
      <Footer />
    </div>
  );
}
