"use client";

import React from "react";
import { MapPin, Phone, Clock, Mail, Map } from "lucide-react";

export default function ContactMap() {
  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
        {/* Left Column: Address and Info Cards */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left">
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-primary font-heading">
              VISIT HOSPITAL
            </h2>
            <h3 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 tracking-tight leading-tight">
              Hospital Location & Hours.
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Apex is strategically located on the First Floor of Mahalakshmi Complex, opposite Apollo Pharmacy in Ramanayyapeta. We serve patients across Kakinada and East Godavari.
            </p>
          </div>

          <div className="space-y-6">
            {/* Address */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-primary flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Address</h4>
                <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                  Apex Dental Hospital,<br />
                  Shop No 3 & 4, First Floor, Mahalakshmi Complex,<br />
                  Opposite Apollo Pharmacy, Ramanayyapeta,<br />
                  Kakinada, Andhra Pradesh - 533005
                </p>
              </div>
            </div>

            {/* Contacts */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-accent flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Call Directly</h4>
                <p className="text-slate-600 text-sm mt-1 leading-none font-semibold">
                  08978644036
                </p>
                <p className="text-xs text-slate-400 mt-1">Primary Reception desk line</p>
              </div>
            </div>

            {/* Working Hours */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-500 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Clinical Hours</h4>
                <p className="text-slate-600 text-sm mt-1 leading-none font-semibold">
                  09:00 AM - 09:00 PM
                </p>
                <p className="text-xs text-slate-400 mt-1">Monday to Saturday (Sunday by prior booking)</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex gap-4">
            <a
              href="https://maps.app.goo.gl/3D2bE9Y6Sda8a"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl shadow-md"
            >
              <Map className="w-4 h-4" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </div>

        {/* Right Column: Google Map Iframe Card */}
        <div className="lg:col-span-7 w-full min-h-[350px] lg:min-h-full rounded-[36px] overflow-hidden border border-slate-100 shadow-xl relative bg-slate-100">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3815.908027734262!2d82.2576077!3d17.0046903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a38289ea6d353df%3A0xe5560b0965b706c6!2sApex%20Dental%20Hospital!5e0!3m2!1sen!2sin!4v1717800000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: '380px' }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Location for Apex Dental Hospital"
            className="w-full h-full object-cover"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
