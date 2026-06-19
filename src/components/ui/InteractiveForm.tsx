"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, User, Phone, CheckCircle2, ChevronRight, AlertCircle, Heart } from "lucide-react";
import { servicesData } from "@/data/services";
import { doctorsData } from "@/data/doctors";

interface InteractiveFormProps {
  selectedTreatment?: string;
  setSelectedTreatment?: (val: string) => void;
}

export default function InteractiveForm({ selectedTreatment, setSelectedTreatment }: InteractiveFormProps = {}) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: "",
    doctor: "",
    date: "",
    time: "",
    name: "",
    phone: "",
    email: "",
  });

  // Sync selected treatment from parent components
  useEffect(() => {
    if (selectedTreatment) {
      setFormData((prev) => ({ ...prev, service: selectedTreatment }));
    }
  }, [selectedTreatment]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.service) newErrors.service = "Please select a dental service.";
    if (!formData.doctor) newErrors.doctor = "Please choose a specialist.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.date) newErrors.date = "Please select a date.";
    if (!formData.time) newErrors.time = "Please choose a time slot.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required.";
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^\d{10}$/.test(formData.phone.replace(/[\s-]/g, ""))) {
      newErrors.phone = "Please enter a valid 10-digit number.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (step === 1 && validateStep1()) setStep(2);
    if (step === 2 && validateStep2()) setStep(3);
  };

  const prevStep = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep3()) return;

    setIsSubmitting(true);
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1800));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const selectedServiceObj = servicesData.find((s) => s.id === formData.service);
  const selectedDoctorObj = doctorsData.find((d) => d.id === formData.doctor);

  // Tomorrow's date for minimum date setting
  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  };

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.form
            key="booking-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="bg-white/80 backdrop-blur-md border border-white/60 p-6 md:p-8 rounded-3xl shadow-xl flex flex-col h-full justify-between"
          >
            {/* Progress Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                <span>Step {step} of 3</span>
                <span className="text-primary">
                  {step === 1 && "Choose Treatment"}
                  {step === 2 && "Select Date & Time"}
                  {step === 3 && "Patient Contact"}
                </span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <motion.div
                  className="bg-gradient-to-r from-primary to-accent h-full"
                  initial={{ width: "33.3%" }}
                  animate={{ width: `${step * 33.3}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>

            {/* Form Steps */}
            <div className="flex-grow min-h-[260px] flex flex-col justify-center">
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-4"
                >
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="service" className="text-sm font-semibold text-slate-700">Select Treatment</label>
                    <div className="relative">
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className={`w-full bg-slate-50/50 hover:bg-slate-50 border ${errors.service ? 'border-red-400' : 'border-slate-200'} rounded-xl px-4 py-3 text-slate-800 text-sm focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none cursor-pointer`}
                      >
                        <option value="">-- Choose a Service --</option>
                        {servicesData.map((s) => (
                          <option key={s.id} value={s.id}>{s.title}</option>
                        ))}
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">▼</div>
                    </div>
                    {errors.service && (
                      <span className="text-xs text-red-500 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.service}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="doctor" className="text-sm font-semibold text-slate-700">Choose Specialist</label>
                    <div className="relative">
                      <select
                        id="doctor"
                        name="doctor"
                        value={formData.doctor}
                        onChange={handleInputChange}
                        className={`w-full bg-slate-50/50 hover:bg-slate-50 border ${errors.doctor ? 'border-red-400' : 'border-slate-200'} rounded-xl px-4 py-3 text-slate-800 text-sm focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none cursor-pointer`}
                      >
                        <option value="">-- Select Doctor --</option>
                        {doctorsData.map((d) => (
                          <option key={d.id} value={d.id}>{d.name}</option>
                        ))}
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">▼</div>
                    </div>
                    {errors.doctor && (
                      <span className="text-xs text-red-500 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.doctor}
                      </span>
                    )}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-4"
                >
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="date" className="text-sm font-semibold text-slate-700">Preferred Date</label>
                    <div className="relative">
                      <input
                        type="date"
                        id="date"
                        name="date"
                        min={getMinDate()}
                        value={formData.date}
                        onChange={handleInputChange}
                        className={`w-full bg-slate-50/50 hover:bg-slate-50 border ${errors.date ? 'border-red-400' : 'border-slate-200'} rounded-xl pl-11 pr-4 py-3 text-slate-800 text-sm focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary transition-all cursor-pointer`}
                      />
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    </div>
                    {errors.date && (
                      <span className="text-xs text-red-500 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.date}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="time" className="text-sm font-semibold text-slate-700">Available Time Slot</label>
                    <div className="relative">
                      <select
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        className={`w-full bg-slate-50/50 hover:bg-slate-50 border ${errors.time ? 'border-red-400' : 'border-slate-200'} rounded-xl pl-11 pr-4 py-3 text-slate-800 text-sm focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none cursor-pointer`}
                      >
                        <option value="">-- Choose a Slot --</option>
                        <option value="09:30 AM">09:30 AM - 10:30 AM</option>
                        <option value="11:00 AM">11:00 AM - 12:00 PM</option>
                        <option value="02:30 PM">02:30 PM - 03:30 PM</option>
                        <option value="04:00 PM">04:00 PM - 05:00 PM</option>
                        <option value="06:30 PM">06:30 PM - 07:30 PM</option>
                        <option value="08:00 PM">08:00 PM - 09:00 PM</option>
                      </select>
                      <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">▼</div>
                    </div>
                    {errors.time && (
                      <span className="text-xs text-red-500 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.time}
                      </span>
                    )}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-4"
                >
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-sm font-semibold text-slate-700">Your Full Name</label>
                    <div className="relative">
                      <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Dr. / Mr. / Ms. Name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`w-full bg-slate-50/50 hover:bg-slate-50 border ${errors.name ? 'border-red-400' : 'border-slate-200'} rounded-xl pl-11 pr-4 py-3 text-slate-800 text-sm focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary transition-all`}
                      />
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    </div>
                    {errors.name && (
                      <span className="text-xs text-red-500 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className="text-sm font-semibold text-slate-700">Mobile Number (Indian)</label>
                    <div className="relative">
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="089786 XXXXX / +91"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full bg-slate-50/50 hover:bg-slate-50 border ${errors.phone ? 'border-red-400' : 'border-slate-200'} rounded-xl pl-11 pr-4 py-3 text-slate-800 text-sm focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary transition-all`}
                      />
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    </div>
                    {errors.phone && (
                      <span className="text-xs text-red-500 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-sm font-semibold text-slate-700">Email Address (Optional)</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="yourname@gmail.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50/50 hover:bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 text-sm focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                  </div>
                </motion.div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center gap-3 mt-8 pt-4 border-t border-slate-100">
              {step > 1 && (
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-5 py-3 rounded-xl border border-slate-200 text-slate-600 text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Back
                </button>
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="flex-grow flex items-center justify-center gap-1 bg-gradient-to-r from-primary to-accent hover:from-sky-500 hover:to-teal-500 text-white py-3 rounded-xl text-sm font-semibold transition-all shadow-md shadow-sky-500/10 cursor-pointer btn-premium"
                >
                  Continue <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-grow flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-xl text-sm font-semibold transition-all shadow-lg disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Booking Treatment...
                    </>
                  ) : (
                    "Confirm Appointment Booking"
                  )}
                </button>
              )}
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="success-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", damping: 20 }}
            className="bg-white/90 backdrop-blur-lg border border-sky-100 p-8 rounded-3xl shadow-2xl text-center flex flex-col items-center justify-center h-full min-h-[380px]"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 150 }}
              className="w-16 h-16 bg-sky-50 rounded-full flex items-center justify-center text-primary mb-6"
            >
              <CheckCircle2 className="w-10 h-10 text-primary stroke-[2.5]" />
            </motion.div>

            <h3 className="text-2xl font-bold text-slate-900 mb-2">Booking Request Sent</h3>
            <p className="text-sm text-slate-500 max-w-sm mb-6">
              Thank you, <strong className="text-slate-800">{formData.name}</strong>. Your appointment request for <strong className="text-slate-800">{selectedServiceObj?.title || "treatment"}</strong> with <strong className="text-slate-800">{selectedDoctorObj?.name || "our specialist"}</strong> has been logged.
            </p>

            {/* Appointment Summary Box */}
            <div className="w-full bg-slate-50/70 border border-slate-100 rounded-2xl p-4 text-left text-xs text-slate-600 space-y-2 mb-6">
              <div className="flex justify-between">
                <span className="text-slate-400">Date:</span>
                <span className="font-semibold text-slate-800">{formData.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Preferred Slot:</span>
                <span className="font-semibold text-slate-800">{formData.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Doctor:</span>
                <span className="font-semibold text-slate-800">{selectedDoctorObj?.name || "Any Specialist"}</span>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-2 mt-2">
                <span className="text-slate-400">Contact:</span>
                <span className="font-semibold text-slate-800">{formData.phone}</span>
              </div>
            </div>

            <p className="text-xs text-slate-400 flex items-center gap-1.5 mb-2">
              <Heart className="w-3.5 h-3.5 text-primary fill-primary" />
              Our reception team will call you within 30 minutes to confirm.
            </p>

            <button
              onClick={() => {
                setFormData({
                  service: "",
                  doctor: "",
                  date: "",
                  time: "",
                  name: "",
                  phone: "",
                  email: "",
                });
                setIsSuccess(false);
                setStep(1);
              }}
              className="mt-4 text-sm font-semibold text-primary hover:text-sky-600 transition-colors"
            >
              Book Another Appointment
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
