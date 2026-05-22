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

export default function RetroExplorerDesign({ vehicles, settings, onBookClick, onContactSubmit }: DesignProps) {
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
    <div className="bg-[#FAF7F0] text-[#443830] min-h-screen font-serif selection:bg-[#B85C38] selection:text-white relative">
      
      {/* Retro grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(125,139,122,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(125,139,122,0.03)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>

      {/* Retro Banner */}
      <div className="bg-[#7D8B7A] text-[#FAF7F0] py-2 text-center text-xs tracking-wider font-mono border-b-2 border-[#443830]">
        ⛺ {settings.promoBannerText}
      </div>

      {/* Navbar */}
      <header className="px-4 py-3 sm:px-6 sm:py-5 border-b-2 border-[#443830] bg-[#FAF7F0] sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex flex-col shrink-0">
            <span className="text-base sm:text-xl font-bold tracking-tight text-[#B85C38] flex items-center gap-1.5 font-mono">
              🛵 {settings.businessName}
            </span>
            <span className="text-[9px] font-mono tracking-widest text-[#7D8B7A] uppercase mt-0.5">VINTAGE_MOTOR_CLUB</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href={"https://wa.me/" + settings.whatsappNumber.replace(/[^0-9]/g, "")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#B85C38] hover:bg-[#964726] text-white px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-none border-2 border-[#443830] text-[10px] sm:text-xs font-mono font-bold tracking-wider transition-all duration-150 active:translate-x-[2px] active:translate-y-[2px] shadow-[3px_3px_0px_#443830] shrink-0"
            >
              BOOK_WHATSAPP
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative py-16 lg:py-24 max-w-7xl mx-auto px-6 border-b-2 border-[#443830]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-block border-2 border-[#443830] bg-[#7D8B7A]/10 text-[#7D8B7A] px-3.5 py-1 text-xs font-mono font-bold uppercase tracking-widest">
              Est. Guwahati, Assam
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#443830] leading-tight">
              {settings.heroHeadline}
            </h1>
            
            <p className="text-[#5C4D44] text-sm md:text-base leading-relaxed max-w-xl font-sans">
              Classic vintage cruisers, reliable touring bikes, and automatic gear scooters ready to carry you out of Guwahati. Every listing comes with safety gear, route maps, and round-the-clock backup assistance.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#listings"
                className="bg-[#7D8B7A] hover:bg-[#687565] text-white px-8 py-3.5 border-2 border-[#443830] text-xs font-mono font-bold tracking-wider transition-all duration-150 active:translate-x-[2px] active:translate-y-[2px] shadow-[3px_3px_0px_#443830]"
              >
                BROWSE_LISTINGS
              </a>
              <a
                href="#contact"
                className="bg-transparent hover:bg-[#7D8B7A]/5 text-[#443830] px-8 py-3.5 border-2 border-[#443830] text-xs font-mono font-bold tracking-wider transition-all duration-150 active:translate-x-[2px] active:translate-y-[2px] shadow-[3px_3px_0px_#443830]"
              >
                INQUIRE_CAMP
              </a>
            </div>
          </div>

          {/* Stamp/Badge card */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="border-2 border-dashed border-[#7D8B7A] p-6 bg-[#FAF7F0] max-w-sm rotate-2 hover:rotate-0 transition-transform duration-300 shadow-[5px_5px_0px_#7D8B7A]">
              <div className="border-2 border-[#443830] p-4 text-center space-y-3 bg-white">
                <span className="text-4xl">🌲</span>
                <h4 className="font-bold text-sm tracking-widest text-[#B85C38] font-mono">GUARANTEED_JOURNEY</h4>
                <p className="text-[11px] text-[#5C4D44] font-sans leading-relaxed">
                  "Guwahati's most trusted explorer service. Offering zero mileage caps on bikes so you ride unhindered."
                </p>
                <div className="border-t border-dashed border-[#443830]/50 pt-2 text-[10px] font-mono text-[#7D8B7A]">
                  PASSENGER CHECKED OK
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section id="listings" className="py-16 max-w-7xl mx-auto px-6 border-b-2 border-[#443830]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-mono text-[#B85C38] uppercase tracking-[0.2em]">[ 02 // MOTOR_FLEET ]</span>
            <h2 className="text-3xl font-bold tracking-tight text-[#443830] mt-1">SELECT YOUR COMPANION</h2>
          </div>

          <div className="flex flex-wrap gap-2 font-mono">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 border-2 border-[#443830] text-xs font-bold transition-all duration-150 ${
                  activeCategory === cat
                    ? "bg-[#B85C38] text-white shadow-none translate-x-[2px] translate-y-[2px]"
                    : "bg-[#FAF7F0] text-[#443830] hover:bg-[#7D8B7A]/10 shadow-[2px_2px_0px_#443830]"
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVehicles.map((vehicle) => (
            <div 
              key={vehicle.id} 
              className="bg-white border-2 border-[#443830] rounded-none hover:shadow-[6px_6px_0px_#7D8B7A] transition-all duration-200 flex flex-col group relative"
            >
              {/* Category tag */}
              <span className="absolute top-3 left-3 bg-[#7D8B7A] text-white text-[9px] font-mono px-2 py-0.5 border border-[#443830] z-10">
                {vehicle.category.toUpperCase()}
              </span>

              <div className="aspect-video bg-[#FAF7F0] overflow-hidden border-b-2 border-[#443830]">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                />
                {!vehicle.available && (
                  <div className="absolute inset-0 bg-white/90 flex items-center justify-center border-b-2 border-[#443830]">
                    <span className="bg-[#B85C38] text-white border-2 border-[#443830] px-4 py-1.5 text-xs font-bold tracking-widest font-mono">
                      OUT_ON_TRAIL
                    </span>
                  </div>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-[#443830] leading-tight">{vehicle.name}</h3>
                  <p className="text-[#7D8B7A] text-xs mt-1 font-sans">{vehicle.subtitle}</p>
                  
                  {/* Features badges */}
                  <div className="flex flex-wrap gap-2 mt-4 text-[10px] font-mono">
                    <span className="border border-[#443830] px-2 py-0.5 bg-[#FAF7F0]">⛽ {vehicle.fuel}</span>
                    <span className="border border-[#443830] px-2 py-0.5 bg-[#FAF7F0]">⚙️ {vehicle.transmission}</span>
                  </div>
                </div>

                <div className="border-t border-dashed border-[#443830]/30 pt-4 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] font-mono text-[#7D8B7A] block">RENT / DAY</span>
                    <span className="text-lg font-bold text-[#B85C38]">₹{vehicle.pricePerDay}</span>
                  </div>
                  
                  <button
                    disabled={!vehicle.available}
                    onClick={() => onBookClick(vehicle)}
                    className="bg-[#FAF7F0] hover:bg-[#B85C38] hover:text-white border-2 border-[#443830] text-[#443830] text-xs font-mono font-bold px-4 py-2 transition-all duration-150 active:translate-x-[1px] active:translate-y-[1px] shadow-[2px_2px_0px_#443830] disabled:opacity-30 disabled:pointer-events-none"
                  >
                    BOOK_CAMP
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Inquiry section */}
      <section id="contact" className="py-16 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-mono text-[#B85C38] uppercase tracking-[0.2em]">[ DISPATCH_DESK ]</span>
            <h2 className="text-3xl font-bold tracking-tight text-[#443830]">CAMP INQUIRIES</h2>
            <p className="text-[#5C4D44] text-sm leading-relaxed max-w-md font-sans">
              Planning a group ride to Cherrapunji, Tawang, or a custom camping route? Send details of your itinerary and vehicle requirements to our dispatch agents.
            </p>
            <div className="space-y-2 font-mono text-xs text-[#7D8B7A]">
              <p>📌 BASE: Christian Basti, GS Road, Guwahati</p>
              <p>☎️ PHONE: {settings.phoneNumber}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleContact} className="bg-white border-2 border-[#443830] p-6 space-y-4 font-mono text-xs shadow-[5px_5px_0px_#7D8B7A]">
              <div>
                <label className="block text-[#443830] font-bold mb-1">VISITOR_NAME</label>
                <input 
                  type="text" 
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  placeholder="e.g. Ranjit Das"
                  className="w-full bg-[#FAF7F0] border-2 border-[#443830] text-[#443830] p-3 outline-none focus:bg-white transition-colors"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#443830] font-bold mb-1">CONTACT_PHONE</label>
                  <input 
                    type="tel" 
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    placeholder="e.g. +91 98765 00000"
                    className="w-full bg-[#FAF7F0] border-2 border-[#443830] text-[#443830] p-3 outline-none focus:bg-white transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[#443830] font-bold mb-1">EMAIL_ADDRESS (OPT)</label>
                  <input 
                    type="email" 
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="e.g. ranjit@das.com"
                    className="w-full bg-[#FAF7F0] border-2 border-[#443830] text-[#443830] p-3 outline-none focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#443830] font-bold mb-1">ITINERARY_DETAILS</label>
                <textarea 
                  rows={4}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Tell us about your road trip plans..."
                  className="w-full bg-[#FAF7F0] border-2 border-[#443830] text-[#443830] p-3 outline-none focus:bg-white transition-colors resize-none"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#B85C38] hover:bg-[#964726] text-white py-3.5 font-bold border-2 border-[#443830] transition-all duration-150 active:translate-x-[2px] active:translate-y-[2px] shadow-[3px_3px_0px_#443830] disabled:opacity-50"
              >
                {submitting ? "DISPATCHING..." : "DISPATCH_INQUIRY"}
              </button>

              {success && (
                <div className="bg-[#7D8B7A]/20 border border-[#7D8B7A] text-[#443830] p-3 text-center mt-2 font-bold animate-pulse">
                  ✓ Dispatch sent. Ground control will signal back in 15 mins.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t-2 border-[#443830] bg-[#FAF7F0] text-center font-mono text-[10px] text-[#7D8B7A]">
        <p>&copy; {new Date().getFullYear()} {settings.businessName}. Registered Dispatch Office, Guwahati, Assam.</p>
        <p className="mt-1 opacity-60">SAFE ROADS // NO SPEED CAPS</p>
      </footer>
    </div>
  );
}
