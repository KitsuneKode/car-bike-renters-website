import React, { useState } from "react";
import type { Vehicle, SiteSettings } from "../../utils/db";
import {
  IconStar,
  IconUsers,
  IconGasStation,
  IconSettings,
} from "../TablerIcons";

interface DesignProps {
  vehicles: Vehicle[];
  settings: SiteSettings;
  onBookClick: (vehicle: Vehicle) => void;
  onContactSubmit: (inquiry: { name: string; phone: string; email?: string; message: string }) => void;
}

export default function HimalayanDarkDesign({ vehicles, settings, onBookClick, onContactSubmit }: DesignProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [contactForm, setContactForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const categories = ["All", "Cars", "Bikes", "Scooters"];
  const filteredVehicles = activeCategory === "All" 
    ? vehicles 
    : vehicles.filter(v => v.category === activeCategory);

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.phone || !contactForm.message) return;
    setSubmitting(true);
    setTimeout(() => {
      onContactSubmit(contactForm);
      setSubmitting(false);
      setSuccess(true);
      setContactForm({ name: "", phone: "", email: "", message: "" });
      setTimeout(() => setSuccess(false), 5000);
    }, 800);
  };

  return (
    <div className="bg-[#08100D] text-[#ECE8DF] min-h-screen font-serif overflow-x-hidden selection:bg-[#E07A5F] selection:text-white relative">
      
      {/* Topographic pattern overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#8ba888/4%_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>

      {/* Announcement Banner */}
      <div className="bg-[#10231C] text-[#F4A261] py-2.5 text-center text-xs tracking-widest font-mono border-b border-[#1C2E25]">
        🏔️ {settings.promoBannerText}
      </div>

      {/* Header */}
      <header className="px-4 py-3 sm:px-6 sm:py-6 border-b border-[#1C2E25] sticky top-0 bg-[#08100D]/95 backdrop-blur-md z-30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex flex-col shrink-0">
            <span className="text-base sm:text-xl font-bold tracking-tight text-[#E07A5F] flex items-center gap-1.5 font-serif">
              🌲 {settings.businessName}
            </span>
            <span className="text-[10px] font-mono tracking-widest text-[#8BA888] uppercase mt-0.5">MIDNIGHT_EXPEDITION</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <a 
              href={"tel:" + settings.phoneNumber}
              className="hidden sm:inline-block text-xs font-mono text-[#8BA888] hover:text-[#ECE8DF] transition-colors"
            >
              📞 {settings.phoneNumber}
            </a>
            <a
              href={"https://wa.me/" + settings.whatsappNumber.replace(/[^0-9]/g, "")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#E07A5F] hover:bg-[#F4A261] text-white px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-lg text-[10px] sm:text-xs font-mono font-black tracking-wider transition-all duration-150 active:scale-[0.97] hover:shadow-[0_0_15px_rgba(224,122,95,0.4)] shrink-0"
            >
              SIGNAL_EXPEDITION
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative py-20 lg:py-28 max-w-7xl mx-auto px-6 border-b border-[#1C2E25] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#10231C] via-transparent to-transparent">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 border border-[#1C2E25] bg-[#10231C]/60 px-3 py-1.5 rounded-full text-xs font-mono text-[#F4A261]">
            <span>🎯</span> Expedition Rentals // Guwahati
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight font-serif">
            {settings.heroHeadline}
          </h1>
          
          <p className="text-[#8BA888] text-sm md:text-base leading-relaxed max-w-xl font-sans">
            Guwahati's premium dark-spruce wilderness fleet. Gear up for the roads to Shillong, Cherrapunji, and the mountain loops of Arunachal. Fully inspected machines prepared for all terrains.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#explore"
              className="bg-[#E07A5F] hover:bg-[#F4A261] text-white px-8 py-3.5 rounded-lg text-xs font-mono font-bold tracking-wider transition-all duration-150 active:scale-[0.97]"
            >
              EXPLORE_FLEET
            </a>
            <a
              href="#contact"
              className="border border-[#1C2E25] bg-[#10231C]/40 text-[#ECE8DF] hover:bg-[#10231C] px-8 py-3.5 rounded-lg text-xs font-mono font-bold tracking-wider transition-all duration-150 active:scale-[0.97]"
            >
              SEND_SIGNAL
            </a>
          </div>
        </div>
      </section>

      {/* Fleet */}
      <section id="explore" className="py-20 max-w-7xl mx-auto px-6 border-b border-[#1C2E25]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-mono text-[#F4A261] uppercase tracking-[0.2em]">[ 01 // SELECTED_MACHINES ]</span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mt-1">INSPECTED RENTAL UNITS</h2>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-[#10231C]/50 p-1.5 rounded-xl border border-[#1C2E25] font-mono">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-lg text-xs tracking-wider transition-all duration-150 active:scale-[0.97] ${
                  activeCategory === cat
                    ? "bg-[#E07A5F] text-white font-bold"
                    : "text-[#8BA888] hover:text-[#ECE8DF]"
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVehicles.map((vehicle) => (
            <div 
              key={vehicle.id} 
              className="bg-[#0F1A15] border border-[#1C2E25] rounded-2xl overflow-hidden hover:border-[#E07A5F]/40 transition-all duration-300 flex flex-col group"
            >
              <div className="relative aspect-video bg-[#08100D] overflow-hidden">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name}
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-[#10231C] border border-[#1C2E25] text-[#F4A261] text-[10px] font-mono px-2 py-0.5 rounded-md">
                  {vehicle.category}
                </span>
                {!vehicle.available && (
                  <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center">
                    <span className="bg-[#E07A5F]/20 text-[#E07A5F] border border-[#E07A5F]/30 px-4 py-1.5 rounded-lg text-xs font-bold tracking-widest font-mono">
                      BOOKED_OUT
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight font-serif">{vehicle.name}</h3>
                  <p className="text-[#8BA888] text-xs mt-1 font-sans">{vehicle.subtitle}</p>
                  
                  {/* Features list */}
                  <div className="grid grid-cols-2 gap-2 mt-4 text-[11px] font-mono text-[#8BA888]">
                    <span className="flex items-center gap-1.5">🟢 {vehicle.fuel}</span>
                    <span className="flex items-center gap-1.5">⚙️ {vehicle.transmission}</span>
                  </div>
                </div>

                <div className="border-t border-[#1C2E25]/50 pt-4 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-[#8BA888] block uppercase">DAILY RATE</span>
                    <span className="text-lg font-bold text-[#F4A261] font-sans">₹{vehicle.pricePerDay}</span>
                  </div>
                  
                  <button
                    disabled={!vehicle.available}
                    onClick={() => onBookClick(vehicle)}
                    className="bg-[#10231C] border border-[#1C2E25] hover:bg-[#E07A5F] hover:text-white text-[#F4A261] text-xs font-mono px-4 py-2.5 rounded-lg transition-all duration-150 active:scale-[0.97] disabled:opacity-30 disabled:pointer-events-none"
                  >
                    RESERVE_UNIT
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono text-[#F4A261] uppercase tracking-[0.2em]">[ CONTACT // BASE ]</span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white font-serif">DISPATCH A SIGNAL</h2>
            <p className="text-[#8BA888] text-sm leading-relaxed max-w-md font-sans">
              Have customized expedition travel requirements or long term rental queries for Meghalaya & Assam? Dispatch a signal to our local team.
            </p>
            <div className="space-y-3 font-mono text-xs text-[#8BA888]">
              <p>📍 HEAD_OFFICE: GS Road, Christian Basti, Guwahati</p>
              <p>📧 DIRECT_MAIL: support@trailrunners.in</p>
              <p>📱 EMERGENCY_PH: {settings.phoneNumber}</p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <form onSubmit={handleContact} className="bg-[#0F1A15] border border-[#1C2E25] p-6 rounded-2xl space-y-4 font-mono text-xs">
              <div>
                <label className="block text-[#8BA888] mb-1.5">FULL_NAME</label>
                <input 
                  type="text" 
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  placeholder="e.g. Priyan Baruah"
                  className="w-full bg-[#08100D] border border-[#1C2E25] text-white rounded-lg p-3 outline-none focus:border-[#E07A5F] transition-colors"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#8BA888] mb-1.5">PHONE_NUMBER</label>
                  <input 
                    type="tel" 
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full bg-[#08100D] border border-[#1C2E25] text-white rounded-lg p-3 outline-none focus:border-[#E07A5F] transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[#8BA888] mb-1.5">EMAIL_ADDR (OPT)</label>
                  <input 
                    type="email" 
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="e.g. priyan@gmail.com"
                    className="w-full bg-[#08100D] border border-[#1C2E25] text-white rounded-lg p-3 outline-none focus:border-[#E07A5F] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#8BA888] mb-1.5">SIGNAL_MESSAGE</label>
                <textarea 
                  rows={4}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Request customized packages..."
                  className="w-full bg-[#08100D] border border-[#1C2E25] text-white rounded-lg p-3 outline-none focus:border-[#E07A5F] transition-colors resize-none"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#E07A5F] hover:bg-[#F4A261] text-white py-3.5 rounded-lg font-bold tracking-wider transition-all duration-150 active:scale-[0.97] hover:shadow-[0_0_15px_rgba(224,122,95,0.4)] disabled:opacity-50"
              >
                {submitting ? "SENDING..." : "DISPATCH_SIGNAL"}
              </button>

              {success && (
                <div className="bg-[#10231C] border border-[#E07A5F]/20 text-[#F4A261] p-3 rounded-lg text-center mt-2 animate-pulse">
                  ✓ Signal received. Expedition control will reach out shortly.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-[#1C2E25] bg-[#050A08] text-center font-mono text-[10px] text-[#8BA888]">
        <p className="uppercase tracking-widest">&copy; {new Date().getFullYear()} {settings.businessName} Rental Systems. Ground Control, Guwahati, Assam.</p>
        <p className="mt-2 opacity-50">TERRAIN CONDITIONS APPLY // SYSTEM SECURED</p>
      </footer>
    </div>
  );
}
