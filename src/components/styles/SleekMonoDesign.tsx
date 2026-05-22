import React, { useState } from "react";
import type { Vehicle, SiteSettings } from "../../utils/db";
import {
  IconStar,
  IconUsers,
  IconGasStation,
  IconSettings,
  IconArrowRight,
} from "../TablerIcons";

interface DesignProps {
  vehicles: Vehicle[];
  settings: SiteSettings;
  onBookClick: (vehicle: Vehicle) => void;
  onContactSubmit: (inquiry: { name: string; phone: string; email?: string; message: string }) => void;
}

export default function SleekMonoDesign({ vehicles, settings, onBookClick, onContactSubmit }: DesignProps) {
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
    <div className="bg-black text-white min-h-screen font-mono selection:bg-white selection:text-black relative">
      
      {/* Ticker bar */}
      <div className="bg-white text-black py-2.5 overflow-hidden border-b border-white z-20">
        <div className="whitespace-nowrap animate-[marquee_30s_linear_infinite] inline-block text-[10px] font-black uppercase tracking-[0.25em]">
          {settings.promoBannerText} &nbsp;&bull;&nbsp; {settings.promoBannerText} &nbsp;&bull;&nbsp; {settings.promoBannerText}
        </div>
      </div>

      {/* Navbar */}
      <header className="px-4 py-3 sm:px-6 sm:py-5 border-b border-white/20 bg-black/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="text-sm sm:text-lg font-black tracking-widest text-white uppercase shrink-0">
            {settings.businessName}
          </span>
          
          <a
            href={"https://wa.me/" + settings.whatsappNumber.replace(/[^0-9]/g, "")}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white hover:bg-neutral-200 text-black px-3.5 py-2 sm:px-5 sm:py-2.5 text-[10px] sm:text-xs font-black uppercase tracking-widest transition-all duration-150 active:scale-[0.97] shrink-0"
          >
            WhatsApp
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 lg:py-28 max-w-7xl mx-auto px-6 border-b border-white/20">
        <div className="max-w-4xl space-y-6">
          <span className="text-[10px] text-neutral-500 uppercase tracking-[0.2em] font-black">[ 00 // LOCATION_GUWAHATI ]</span>
          <h1 className="text-4xl md:text-7xl font-black tracking-tighter leading-none uppercase">
            {settings.heroHeadline}
          </h1>
          <p className="text-neutral-400 text-xs md:text-sm leading-relaxed max-w-md uppercase tracking-wider font-light">
            No deposits. Instant digital KYC checks. Premium cars & bikes directly from your mobile. Pick up in 30 minutes.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#explore"
              className="bg-white text-black px-8 py-4 text-xs font-black uppercase tracking-widest transition-all duration-150 active:scale-[0.97]"
            >
              Initialize Fleet
            </a>
            <a
              href="#contact"
              className="border border-white hover:bg-white hover:text-black text-white px-8 py-4 text-xs font-black uppercase tracking-widest transition-all duration-150 active:scale-[0.97]"
            >
              Dispatch Signal
            </a>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section id="explore" className="py-20 max-w-7xl mx-auto px-6 border-b border-white/20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[10px] text-neutral-500 uppercase tracking-[0.2em] font-black">[ 01 // MACHINES ]</span>
            <h2 className="text-3xl font-black uppercase tracking-tighter mt-1">THE INVENTORY</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 border text-xs font-black uppercase tracking-wider transition-all duration-150 active:scale-[0.97] ${
                  activeCategory === cat
                    ? "bg-white text-black border-white"
                    : "bg-transparent text-neutral-400 border-neutral-800 hover:border-white hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVehicles.map((vehicle) => (
            <div 
              key={vehicle.id} 
              className="bg-black border border-white/10 overflow-hidden hover:border-white transition-all duration-300 flex flex-col group relative"
            >
              <span className="absolute top-4 left-4 bg-white text-black text-[9px] font-black px-2 py-0.5 z-10 uppercase tracking-widest">
                {vehicle.category}
              </span>

              <div className="aspect-video bg-neutral-950 overflow-hidden border-b border-white/10">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-102 transition-transform duration-500"
                />
                {!vehicle.available && (
                  <div className="absolute inset-0 bg-black/90 flex items-center justify-center">
                    <span className="bg-white text-black border border-black px-4 py-2 text-xs font-black tracking-widest uppercase">
                      ENGAGED
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <div>
                  <h3 className="text-lg font-black uppercase tracking-tight text-white">{vehicle.name}</h3>
                  <p className="text-neutral-500 text-xs uppercase tracking-wide mt-1">{vehicle.subtitle}</p>
                  
                  {/* Stats */}
                  <div className="flex gap-4 mt-6 text-[10px] text-neutral-400 font-bold uppercase tracking-wider">
                    <span>⛽ {vehicle.fuel}</span>
                    <span>⚡ {vehicle.transmission}</span>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-neutral-500 block uppercase tracking-wider">RATE/DAY</span>
                    <span className="text-lg font-black text-white">₹{vehicle.pricePerDay}</span>
                  </div>
                  
                  <button
                    disabled={!vehicle.available}
                    onClick={() => onBookClick(vehicle)}
                    className="bg-white hover:bg-neutral-200 text-black text-xs font-black px-4 py-2.5 uppercase tracking-widest transition-all duration-150 active:scale-[0.97] disabled:opacity-20 disabled:pointer-events-none"
                  >
                    Reserve
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dispatch form */}
      <section id="contact" className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[10px] text-neutral-500 uppercase tracking-[0.2em] font-black">[ 02 // COMMUNICATIONS ]</span>
            <h2 className="text-3xl font-black uppercase tracking-tighter">DISPATCH DESK</h2>
            <p className="text-neutral-400 text-xs leading-relaxed max-w-md uppercase tracking-wider">
              Need custom rental intervals or long-term packages for Assam/Meghalaya excursions? Dispatch your query details to ground staff.
            </p>
            <div className="space-y-1 text-xs text-white/60">
              <p>📍 HEAD_OFFICE: GS Road, Christian Basti, Guwahati</p>
              <p>📱 HOTLINE_VAL: {settings.phoneNumber}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleContact} className="bg-black border border-white/20 p-6 space-y-5 text-xs">
              <div>
                <label className="block text-neutral-400 mb-1.5 uppercase font-bold tracking-wider">NAME</label>
                <input 
                  type="text" 
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  placeholder="e.g. RANJAN BARUAH"
                  className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-white transition-colors"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-neutral-400 mb-1.5 uppercase font-bold tracking-wider">PHONE SIGNAL</label>
                  <input 
                    type="tel" 
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    placeholder="e.g. +91 98765 00000"
                    className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-white transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-neutral-400 mb-1.5 uppercase font-bold tracking-wider">MAIL CHANNEL</label>
                  <input 
                    type="email" 
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="e.g. RANJAN@DOMAIN.COM"
                    className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-neutral-400 mb-1.5 uppercase font-bold tracking-wider">DETAILS</label>
                <textarea 
                  rows={4}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="ENTER EXPEDITION DATES AND REQUIREMENTS..."
                  className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-white transition-colors resize-none"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-white hover:bg-neutral-200 text-black py-4 font-black uppercase tracking-widest transition-all duration-150 active:scale-[0.97] disabled:opacity-50"
              >
                {submitting ? "SENDING..." : "DISPATCH SIGNAL"}
              </button>

              {success && (
                <div className="bg-white text-black p-3 text-center mt-2 font-bold uppercase tracking-widest">
                  ✓ Dispatch confirmed. Ground agent will reply in 15 mins.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 bg-black text-center text-[10px] text-neutral-600">
        <p>&copy; {new Date().getFullYear()} {settings.businessName}. Ground Control, Guwahati, Assam.</p>
        <p className="mt-1 text-neutral-800 uppercase tracking-widest">System secured // 256-bit hash</p>
      </footer>
    </div>
  );
}
