import React, { useState } from "react";
import type { Vehicle, SiteSettings } from "../../utils/db";
import {
  IconStar,
  IconUsers,
  IconGasStation,
  IconSettings,
  IconMapPin,
  IconBrandWhatsapp,
} from "../TablerIcons";

interface DesignProps {
  vehicles: Vehicle[];
  settings: SiteSettings;
  onBookClick: (vehicle: Vehicle) => void;
  onContactSubmit: (inquiry: { name: string; phone: string; email?: string; message: string }) => void;
}

export default function CleanAppDesign({ vehicles, settings, onBookClick, onContactSubmit }: DesignProps) {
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
    <div className="bg-[#F8FAFC] text-[#0F172A] min-h-screen font-sans selection:bg-[#2563EB] selection:text-white pb-24 relative">
      
      {/* Dynamic top message */}
      <div className="bg-[#2563EB] text-white py-2 text-center text-xs font-semibold px-4">
        ⚡ {settings.promoBannerText}
      </div>

      {/* Main Header */}
      <header className="bg-white border-b border-slate-100 px-4 py-3 sm:px-6 sm:py-4 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex flex-col shrink-0">
            <span className="text-base sm:text-lg font-black tracking-tight text-[#2563EB]">
              {settings.businessName}
            </span>
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">GUWAHATI HUB</span>
          </div>

          <a
            href={"https://wa.me/" + settings.whatsappNumber.replace(/[^0-9]/g, "")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 bg-[#10B981] hover:bg-[#059669] text-white px-3.5 py-2 sm:px-4 sm:py-2 rounded-full text-[10px] sm:text-xs font-bold transition-all duration-150 active:scale-[0.97] shadow-sm shrink-0"
          >
            <IconBrandWhatsapp size={14} /> Quick Chat
          </a>
        </div>
      </header>

      {/* Hero Search card */}
      <section className="bg-white border-b border-slate-100 py-12 px-6">
        <div className="max-w-3xl mx-auto space-y-6">
          <span className="inline-block bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1.5 rounded-full">
            📍 Guwahati Airport & City Delivery
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            {settings.heroHeadline}
          </h1>
          <p className="text-slate-500 text-sm leading-relaxed max-w-lg">
            Instantly book scooters, off-road bikes, and clean compact cars with instant delivery to the Airport or Paltan Bazar. Verified digital documentation.
          </p>
        </div>
      </section>

      {/* Category Icons Carousel */}
      <section className="py-8 max-w-7xl mx-auto px-6">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Select Category</h3>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none font-sans">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-3 rounded-2xl text-xs font-bold transition-all duration-150 shrink-0 border active:scale-[0.97] ${
                  isActive
                    ? "bg-[#2563EB] text-white border-[#2563EB] shadow-lg shadow-blue-500/20"
                    : "bg-white text-slate-600 border-slate-100 hover:border-slate-300"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Vehicles Grid - mobile horizontal carousel option */}
      <section className="py-6 max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-slate-800">Available Near You</h2>
          <span className="text-xs text-[#2563EB] font-bold">{filteredVehicles.length} active options</span>
        </div>

        {/* Dynamic Mobile Layout: Horizontal scroll list on smaller, grid on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVehicles.map((vehicle) => (
            <div 
              key={vehicle.id} 
              className="bg-white border border-slate-100 rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-slate-100 transition-all duration-300 flex flex-col group relative"
            >
              <div className="relative aspect-[16/10] bg-slate-50 overflow-hidden">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-slate-800 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                  {vehicle.category}
                </span>
                {!vehicle.available && (
                  <div className="absolute inset-0 bg-white/90 backdrop-blur-sm flex items-center justify-center">
                    <span className="bg-slate-900 text-white px-4 py-2 rounded-full text-xs font-bold tracking-wider">
                      Currently Rented
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-base font-bold text-slate-800 leading-tight">{vehicle.name}</h3>
                  <p className="text-slate-400 text-xs mt-1">{vehicle.subtitle}</p>
                  
                  {/* Metrics Row */}
                  <div className="flex items-center gap-4 mt-4 text-[11px] text-slate-500 font-medium">
                    <span className="flex items-center gap-1">⛽ {vehicle.fuel}</span>
                    <span className="flex items-center gap-1">⚙️ {vehicle.transmission}</span>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase">Daily Fare</span>
                    <span className="text-base font-black text-slate-900">₹{vehicle.pricePerDay}</span>
                  </div>
                  
                  <button
                    disabled={!vehicle.available}
                    onClick={() => onBookClick(vehicle)}
                    className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-xs font-bold px-5 py-2.5 rounded-2xl transition-all duration-150 active:scale-[0.97] shadow-sm disabled:opacity-30 disabled:pointer-events-none"
                  >
                    Select Option
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Reviews/Trust */}
      <section className="py-12 bg-white border-y border-slate-100 px-6 mt-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-lg font-bold text-slate-800 text-center mb-8">What Riders Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#F8FAFC] p-6 rounded-3xl space-y-3">
              <div className="flex text-amber-400 text-xs">⭐⭐⭐⭐⭐</div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                "Super convenient delivery to Guwahati Airport. The Himalayan bike was fully prepared with panniers. Strongly recommend."
              </p>
              <div className="text-[10px] text-slate-400 font-bold uppercase">— ADITYA S., TOURIST</div>
            </div>
            <div className="bg-[#F8FAFC] p-6 rounded-3xl space-y-3">
              <div className="flex text-amber-400 text-xs">⭐⭐⭐⭐⭐</div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                "Rented a scooter for 3 days to travel around Guwahati. The process was digital and took less than 2 minutes. Highly secure."
              </p>
              <div className="text-[10px] text-slate-400 font-bold uppercase">— MAYUR B., COMMUTER</div>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section id="contact" className="py-16 max-w-3xl mx-auto px-6">
        <h2 className="text-lg font-bold text-slate-800 text-center mb-2">Request Custody Offer</h2>
        <p className="text-slate-400 text-xs text-center max-w-sm mx-auto mb-8">
          Need customized tour rates, extra helmets, or drop-off packages? Dispatch a direct agent ping.
        </p>

        <form onSubmit={handleContact} className="bg-white border border-slate-100 p-6 rounded-3xl space-y-4 text-xs shadow-sm">
          <div>
            <label className="block text-slate-500 font-semibold mb-1">Your Full Name</label>
            <input 
              type="text" 
              value={contactForm.name}
              onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
              placeholder="e.g. Priyan Baruah"
              className="w-full bg-slate-50 border border-slate-100 text-slate-800 rounded-2xl p-3 outline-none focus:border-blue-500 focus:bg-white transition-colors"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-500 font-semibold mb-1">Phone Number</label>
              <input 
                type="tel" 
                value={contactForm.phone}
                onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                placeholder="e.g. +91 98765 43210"
                className="w-full bg-slate-50 border border-slate-100 text-slate-800 rounded-2xl p-3 outline-none focus:border-blue-500 focus:bg-white transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-slate-500 font-semibold mb-1">Email Address</label>
              <input 
                type="email" 
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                placeholder="e.g. mail@example.com"
                className="w-full bg-slate-50 border border-slate-100 text-slate-800 rounded-2xl p-3 outline-none focus:border-blue-500 focus:bg-white transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-500 font-semibold mb-1">Trip Details / Message</label>
            <textarea 
              rows={3}
              value={contactForm.message}
              onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
              placeholder="Enter dates, locations, or group requirements..."
              className="w-full bg-slate-50 border border-slate-100 text-slate-800 rounded-2xl p-3 outline-none focus:border-blue-500 focus:bg-white transition-colors resize-none"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#2563EB] hover:bg-[#1d4ed8] text-white py-3.5 rounded-2xl font-bold transition-all duration-150 active:scale-[0.97] shadow-sm disabled:opacity-50"
          >
            {submitting ? "Sending..." : "Submit Inquiry"}
          </button>

          {success && (
            <div className="bg-emerald-50 border border-emerald-100 text-emerald-600 p-3 rounded-2xl text-center mt-2 font-bold">
              ✓ Message delivered. An agent will contact you shortly.
            </div>
          )}
        </form>
      </section>

      {/* Mobile Sticky Bar - converts exceptionally well on phone view */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-100 px-6 py-3.5 flex items-center justify-between z-40 md:hidden max-w-md mx-auto">
        <div>
          <span className="text-[10px] text-slate-400 block font-bold uppercase">FLEET RATES FROM</span>
          <span className="text-base font-black text-[#2563EB]">₹400 / day</span>
        </div>
        <a
          href="#explore"
          className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white px-6 py-3 rounded-2xl text-xs font-bold transition-all duration-150 active:scale-[0.97] shadow-lg shadow-blue-500/20"
        >
          Book Now
        </a>
      </div>

    </div>
  );
}
