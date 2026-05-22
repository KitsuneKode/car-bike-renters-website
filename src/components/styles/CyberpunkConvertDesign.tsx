import React, { useState } from "react";
import type { Vehicle, SiteSettings } from "../../utils/db";
import {
  IconStar,
  IconUsers,
  IconGasStation,
  IconSettings,
  IconCheck,
  IconMapPin,
  IconBrandWhatsapp,
} from "../TablerIcons";

interface DesignProps {
  vehicles: Vehicle[];
  settings: SiteSettings;
  onBookClick: (vehicle: Vehicle) => void;
  onContactSubmit: (inquiry: { name: string; phone: string; email?: string; message: string }) => void;
}

export default function CyberpunkConvertDesign({ vehicles, settings, onBookClick, onContactSubmit }: DesignProps) {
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

  const trustBadges = [
    { label: "SECURE KYC", desc: "Digital verification in 60s", icon: "🛡️" },
    { label: "ZERO HIDDEN", desc: "No deposits, clear rates", icon: "🚫" },
    { label: "FREE HELMETS", desc: "Complimentary safety gear", icon: "🪖" },
    { label: "24/7 SUPPORT", desc: "Full roadside mechanical backup", icon: "🛠️" },
  ];

  const steps = [
    { num: "01", title: "SELECT VEHICLE", desc: "Choose from our active fleet listings" },
    { num: "02", title: "VERIFY IDENTITY", desc: "Quick secure online KYC upload" },
    { num: "03", title: "HIT THE ROUTE", desc: "Pick up listing at nearest hub" },
  ];

  return (
    <div className="bg-[#030303] text-[#00F0FF] min-h-screen font-mono selection:bg-[#FF0055] selection:text-white relative">
      
      {/* High tech grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,240,255,0.02)_1px,transparent_1px),linear-gradient(to_right,rgba(0,240,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

      {/* Cyber banner */}
      <div className="bg-[#FF0055] text-black py-2 overflow-hidden border-b border-[#FF0055]/30">
        <div className="whitespace-nowrap animate-[marquee_20s_linear_infinite] inline-block font-black text-xs uppercase tracking-widest">
          ⚡ {settings.promoBannerText} &nbsp;&bull;&nbsp; ⚡ {settings.promoBannerText} &nbsp;&bull;&nbsp; ⚡ {settings.promoBannerText}
        </div>
      </div>

      {/* Navigation */}
      <header className="px-4 py-3 sm:px-6 sm:py-5 border-b border-[#00F0FF]/20 bg-black/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-lg sm:text-xl font-black tracking-tight text-white flex items-center gap-1.5">
              ⚡ {settings.businessName}
            </span>
            <span className="bg-[#FF0055]/10 text-[#FF0055] text-[9px] font-bold border border-[#FF0055]/30 px-1.5 py-0.5 rounded tracking-widest">
              CONVERT_v2
            </span>
          </div>

          <a
            href={"https://wa.me/" + settings.whatsappNumber.replace(/[^0-9]/g, "")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-[#00F0FF]/10 border border-[#00F0FF] hover:bg-[#00F0FF] hover:text-black text-[#00F0FF] px-3.5 py-2 sm:px-4 sm:py-2 rounded-lg text-[10px] sm:text-xs font-bold transition-all duration-150 active:scale-[0.97] shadow-[0_0_12px_rgba(0,240,255,0.2)] shrink-0"
          >
            <IconBrandWhatsapp size={14} /> WhatsApp Quickbook
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative py-16 lg:py-24 max-w-7xl mx-auto px-6 border-b border-[#00F0FF]/10">
        <div className="max-w-3xl space-y-6">
          <div className="inline-block bg-[#00F0FF]/5 border border-[#00F0FF]/30 text-white px-3 py-1 rounded text-xs tracking-wider">
            [ LOCATIONS // GUWAHATI_ASSAM ]
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white uppercase leading-none">
            RENT THE STREETS. <br />
            <span className="text-[#FF0055]">{settings.heroHeadline}</span>
          </h1>
          
          <p className="text-neutral-400 text-sm md:text-base leading-relaxed max-w-xl">
            Skip the paperwork. Rent premium verified bikes, cars, and gear directly from your phone. Secure instant confirmation and pick up within 30 minutes in Guwahati.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#fleet"
              className="bg-[#FF0055] hover:bg-[#ff2a70] text-white px-8 py-3.5 rounded-lg text-xs font-bold tracking-wider transition-all duration-150 active:scale-[0.97] shadow-[0_0_20px_rgba(255,0,85,0.3)]"
            >
              INITIALIZE_BOOKING
            </a>
            <a
              href="#inquire"
              className="border border-[#00F0FF]/30 bg-transparent text-white px-8 py-3.5 rounded-lg text-xs font-bold tracking-wider hover:bg-[#00F0FF]/5 transition-all duration-150 active:scale-[0.97]"
            >
              SEND_SIGNAL
            </a>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-black/40 border-b border-[#00F0FF]/10 py-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {trustBadges.map((badge, idx) => (
            <div key={idx} className="border border-[#00F0FF]/10 bg-black/60 p-4 rounded-xl flex items-start gap-3">
              <span className="text-xl">{badge.icon}</span>
              <div>
                <h4 className="text-xs font-bold text-white tracking-widest">{badge.label}</h4>
                <p className="text-[10px] text-neutral-400 mt-0.5 leading-normal">{badge.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Steps timeline */}
      <section className="py-12 max-w-7xl mx-auto px-6 border-b border-[#00F0FF]/10">
        <h3 className="text-xs tracking-widest text-[#FF0055] uppercase text-center mb-8">[ RENTAL_PROTOCOL ]</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-black/60 border border-[#00F0FF]/10 p-6 rounded-2xl relative group hover:border-[#FF0055]/30 transition-all duration-200">
              <span className="absolute -top-3 left-4 bg-black border border-[#00F0FF]/20 text-[#00F0FF] text-[10px] font-bold px-2 py-0.5 rounded">
                STEP_{step.num}
              </span>
              <h4 className="text-xs font-bold text-white mt-2">{step.title}</h4>
              <p className="text-[11px] text-neutral-400 mt-2 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Fleet Catalog */}
      <section id="fleet" className="py-16 max-w-7xl mx-auto px-6 border-b border-[#00F0FF]/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs text-[#FF0055] tracking-widest uppercase">[ 03 // ACTIVE_FLEET ]</span>
            <h2 className="text-3xl font-black text-white mt-1">AVAILABLE MACHINES</h2>
          </div>

          <div className="flex flex-wrap gap-1.5 border border-[#00F0FF]/20 p-1 bg-black rounded-lg">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-md text-xs tracking-wider transition-all duration-150 active:scale-[0.97] ${
                  activeCategory === cat
                    ? "bg-[#00F0FF] text-black font-bold"
                    : "text-neutral-400 hover:text-white"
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
              className="bg-black border border-[#00F0FF]/15 rounded-2xl overflow-hidden hover:border-[#FF0055]/40 transition-all duration-300 flex flex-col group relative"
            >
              <span className="absolute top-3 left-3 bg-[#030303] border border-[#00F0FF]/20 text-[#00F0FF] text-[9px] px-2 py-0.5 rounded-md z-10">
                {vehicle.category}
              </span>

              <div className="aspect-video bg-neutral-900 overflow-hidden relative">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-102 transition-transform duration-500"
                />
                {!vehicle.available && (
                  <div className="absolute inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center border-b border-[#00F0FF]/10">
                    <span className="bg-[#FF0055]/15 text-[#FF0055] border border-[#FF0055]/30 px-4 py-1.5 rounded-lg text-xs font-bold tracking-widest font-mono">
                      UNIT_ENGAGED
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-base font-bold text-white tracking-tight">{vehicle.name}</h3>
                  <p className="text-neutral-500 text-xs mt-1">{vehicle.subtitle}</p>
                  
                  {/* Features */}
                  <div className="grid grid-cols-2 gap-2 mt-4 text-[10px] text-neutral-400">
                    <span>🟢 {vehicle.fuel}</span>
                    <span>⚡ {vehicle.transmission}</span>
                  </div>
                </div>

                <div className="border-t border-[#00F0FF]/10 pt-4 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-neutral-500 block">TARIFF</span>
                    <span className="text-base font-bold text-[#00F0FF]">₹{vehicle.pricePerDay} / day</span>
                  </div>
                  
                  <button
                    disabled={!vehicle.available}
                    onClick={() => onBookClick(vehicle)}
                    className="bg-[#00F0FF]/10 border border-[#00F0FF] text-[#00F0FF] hover:bg-[#FF0055] hover:text-white hover:border-[#FF0055] text-xs font-bold px-4 py-2.5 rounded-lg transition-all duration-150 active:scale-[0.97] disabled:opacity-30 disabled:pointer-events-none"
                  >
                    RESERVE
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Inquiry Form */}
      <section id="inquire" className="py-16 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs text-[#FF0055] tracking-widest uppercase">[ CONTACT_SIGNAL ]</span>
            <h2 className="text-3xl font-black text-white">ITINERARY DISPATCH</h2>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-md">
              Need custom rental intervals or long-term packages for Assam/Meghalaya excursions? Dispatch your query details to ground staff.
            </p>
            <div className="space-y-2 text-xs text-[#00F0FF]/70">
              <p>📍 HEAD_OFFICE: GS Road, Christian Basti, Guwahati</p>
              <p>📱 HOTLINE_VAL: {settings.phoneNumber}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleContact} className="bg-black/60 border border-[#00F0FF]/20 p-6 rounded-2xl space-y-4 text-xs">
              <div>
                <label className="block text-neutral-400 mb-1.5">CLIENT_NAME</label>
                <input 
                  type="text" 
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  placeholder="e.g. Ranjan Baruah"
                  className="w-full bg-black border border-[#00F0FF]/30 text-white rounded-lg p-3 outline-none focus:border-[#FF0055] transition-colors"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-neutral-400 mb-1.5">PHONE_SIGNAL</label>
                  <input 
                    type="tel" 
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    placeholder="e.g. +91 98765 00000"
                    className="w-full bg-black border border-[#00F0FF]/30 text-white rounded-lg p-3 outline-none focus:border-[#FF0055] transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-neutral-400 mb-1.5">MAIL_CHANNEL (OPT)</label>
                  <input 
                    type="email" 
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="e.g. ranjan@domain.com"
                    className="w-full bg-black border border-[#00F0FF]/30 text-white rounded-lg p-3 outline-none focus:border-[#FF0055] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-neutral-400 mb-1.5">INQUIRY_PAYLOAD</label>
                <textarea 
                  rows={4}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Enter details of your trip itinerary..."
                  className="w-full bg-black border border-[#00F0FF]/30 text-white rounded-lg p-3 outline-none focus:border-[#FF0055] transition-colors resize-none"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#FF0055] hover:bg-[#ff2a70] text-white py-3.5 rounded-lg font-bold tracking-widest transition-all duration-150 active:scale-[0.97] disabled:opacity-50"
              >
                {submitting ? "DISPATCHING..." : "DISPATCH_SIGNAL"}
              </button>

              {success && (
                <div className="bg-[#FF0055]/10 border border-[#FF0055]/30 text-white p-3 rounded-lg text-center mt-2 animate-pulse">
                  ✓ Dispatch confirmed. Ground agent reaching out within 15 minutes.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-[#00F0FF]/15 bg-black text-center text-[10px] text-neutral-600">
        <p>&copy; {new Date().getFullYear()} {settings.businessName}. Registered Dispatch Hub, Guwahati, Assam.</p>
        <p className="mt-1 text-neutral-800">ENCRYPTION PROTOCOL SECURED</p>
      </footer>
    </div>
  );
}
