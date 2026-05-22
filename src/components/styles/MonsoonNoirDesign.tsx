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

export default function MonsoonNoirDesign({ vehicles, settings, onBookClick, onContactSubmit }: DesignProps) {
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
    <div className="bg-[#0F1419] text-[#A0B4C4] min-h-screen font-eb-garamond overflow-x-hidden selection:bg-[#00D4AA] selection:text-[#0F1419] relative">
      {/* Animated rain gradient overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E2A33]/50 via-transparent to-[#0F1419]" />
      </div>

      {/* Storm glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#00D4AA]/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Promo Banner */}
      <div className="border-b border-[#1E2A33] py-2.5 text-center text-[10px] uppercase tracking-[0.25em] text-[#00D4AA] font-ibm-plex-mono font-medium bg-[#0A0E13]">
        {settings.promoBannerText}
      </div>

      {/* Navbar */}
      <nav className="border-b border-[#1E2A33] bg-[#0F1419]/90 backdrop-blur-xl sticky top-0 z-40 px-4 py-3 sm:px-8 sm:py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="flex flex-col shrink-0">
            <span className="text-base sm:text-xl font-eb-garamond font-bold tracking-wide text-[#E8EEF2]">
              {settings.businessName}
            </span>
            <span className="text-[8px] tracking-[0.3em] uppercase text-[#00D4AA] font-ibm-plex-mono -mt-0.5">
              Monsoon Operations // Guwahati
            </span>
          </a>
          
          <div className="hidden md:flex items-center gap-10 text-[10px] uppercase tracking-[0.2em] text-[#5A6B7A] font-ibm-plex-mono">
            <a href="#fleet" className="hover:text-[#00D4AA] transition-colors duration-200">Fleet</a>
            <a href="#about" className="hover:text-[#00D4AA] transition-colors duration-200">Intel</a>
            <a href="#faq" className="hover:text-[#00D4AA] transition-colors duration-200">FAQ</a>
            <a href="#contact" className="hover:text-[#00D4AA] transition-colors duration-200">Signal</a>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 font-ibm-plex-mono">
            <a
              href={"tel:" + settings.phoneNumber}
              className="hidden lg:inline-block text-[10px] uppercase tracking-[0.15em] text-[#5A6B7A] hover:text-[#00D4AA] transition-colors"
            >
              {settings.phoneNumber}
            </a>
            <a
              href={"https://wa.me/" + settings.whatsappNumber.replace(/[^0-9]/g, "")}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#00D4AA] text-[#00D4AA] hover:bg-[#00D4AA] hover:text-[#0F1419] transition-all duration-300 px-3.5 py-2 sm:px-6 sm:py-2.5 text-[9px] sm:text-[10px] uppercase tracking-[0.2em] active:scale-[0.97] shrink-0"
            >
              Book
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative py-28 lg:py-44 border-b border-[#1E2A33]">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#00D4AA] font-ibm-plex-mono">
              // Rain-Ready Fleet &bull; Guwahati
            </div>
            <h1 className="text-5xl md:text-7xl font-eb-garamond font-bold text-[#E8EEF2] leading-[1.05] tracking-wide">
              {settings.heroHeadline}
            </h1>
            <p className="text-[#5A6B7A] max-w-xl text-base md:text-lg font-eb-garamond leading-relaxed">
              When the monsoons descend upon the Northeast, the roads demand respect. 
              Our fleet is battle-tested for the heaviest rains, from GS Road to the mountain passes of Tawang.
            </p>
            <div className="flex items-center gap-6 pt-4">
              <a
                href="#fleet"
                className="bg-[#00D4AA] hover:bg-[#00B894] text-[#0F1419] font-ibm-plex-mono font-bold px-9 py-4 text-[10px] uppercase tracking-[0.25em] transition-all duration-300 hover:scale-[1.02] active:scale-[0.97]"
              >
                Enter Fleet
              </a>
              <a
                href="#about"
                className="text-[#E8EEF2] hover:text-[#00D4AA] border-b border-[#E8EEF2] hover:border-[#00D4AA] pb-1 text-[10px] uppercase tracking-[0.25em] font-ibm-plex-mono transition-all duration-200"
              >
                Mission Brief
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 hidden lg:block">
            <div className="relative border border-[#1E2A33] p-2 bg-[#0A0E13]">
              <div className="w-full h-full border border-[#1E2A33] relative overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1200&auto=format&fit=crop"
                  alt="Monsoon SUV"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-[1.5s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1419] via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 p-6 bg-[#0F1419]/90 backdrop-blur border border-[#1E2A33]">
                  <h4 className="font-eb-garamond text-xl text-[#E8EEF2] font-bold">Fortuner Legender</h4>
                  <p className="text-[#00D4AA] text-[10px] tracking-[0.2em] uppercase mt-1 font-ibm-plex-mono">Monsoon Rated // ₹5,500/Day</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Catalog */}
      <section id="fleet" className="py-24 lg:py-32 max-w-7xl mx-auto px-8">
        <div className="text-center space-y-4 mb-16">
          <p className="text-[#00D4AA] text-[10px] uppercase tracking-[0.3em] font-ibm-plex-mono">Active Assets</p>
          <h2 className="text-4xl md:text-5xl font-eb-garamond text-[#E8EEF2] font-bold">Fleet Manifest</h2>
          <div className="w-16 h-[1px] bg-[#00D4AA] mx-auto mt-4" />
          
          {/* Category Filter */}
          <div className="flex justify-center gap-8 pt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`pb-1 text-[11px] uppercase tracking-[0.2em] transition-all duration-200 font-ibm-plex-mono ${
                  activeCategory === cat
                    ? "text-[#00D4AA] border-b border-[#00D4AA]"
                    : "text-[#5A6B7A] border-b border-transparent hover:text-[#A0B4C4]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredVehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              className="border border-[#1E2A33] bg-[#0A0E13] hover:border-[#00D4AA]/50 transition-all duration-500 group flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[3/2] overflow-hidden bg-neutral-900 group-hover:brightness-110 transition-all duration-500">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E13] via-transparent to-transparent opacity-60" />
                  {vehicle.tag && (
                    <span className="absolute top-4 left-4 border border-[#00D4AA] text-[#00D4AA] font-ibm-plex-mono font-medium text-[8px] uppercase tracking-[0.2em] bg-[#0F1419]/80 px-3 py-1">
                      {vehicle.tag}
                    </span>
                  )}
                </div>

                <div className="p-8">
                  <div className="flex items-baseline justify-between mb-2">
                    <h3 className="text-xl font-eb-garamond text-[#E8EEF2] font-bold group-hover:text-[#00D4AA] transition-colors">
                      {vehicle.name}
                    </h3>
                    <div className="flex items-center gap-1 text-[10px] text-[#5A6B7A] font-ibm-plex-mono">
                      <IconStar size={10} className="text-[#00D4AA]" />
                      <span>{vehicle.rating} ({vehicle.reviews})</span>
                    </div>
                  </div>
                  <p className="text-[#5A6B7A] text-sm font-eb-garamond italic mb-6">
                    {vehicle.subtitle}
                  </p>

                  <div className="grid grid-cols-3 gap-4 border-t border-b border-[#1E2A33] py-4 my-6 text-[10px] uppercase tracking-[0.15em] text-[#5A6B7A] font-ibm-plex-mono">
                    <div className="text-center">
                      <p className="text-[8px] text-[#5A6B7A]/60 mb-1">Seats</p>
                      <p className="text-[#E8EEF2] font-medium">{vehicle.seats}</p>
                    </div>
                    <div className="text-center border-l border-r border-[#1E2A33]">
                      <p className="text-[8px] text-[#5A6B7A]/60 mb-1">Drive</p>
                      <p className="text-[#E8EEF2] font-medium">{vehicle.transmission.slice(0, 4)}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[8px] text-[#5A6B7A]/60 mb-1">Fuel</p>
                      <p className="text-[#E8EEF2] font-medium">{vehicle.fuel}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-8 pb-8 pt-2">
                <div className="flex items-end justify-between mb-6">
                  <div>
                    <span className="text-[8px] text-[#5A6B7A] uppercase tracking-widest block mb-1 font-ibm-plex-mono">Daily</span>
                    <span className="text-2xl font-eb-garamond text-[#E8EEF2] font-bold">
                      ₹{vehicle.pricePerDay}
                      <span className="text-[10px] font-ibm-plex-mono text-[#5A6B7A] lowercase tracking-normal">/day</span>
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[8px] text-[#5A6B7A] uppercase tracking-widest block mb-1 font-ibm-plex-mono">Hourly</span>
                    <span className="text-base text-[#00D4AA] font-ibm-plex-mono font-medium">
                      ₹{vehicle.pricePerHour}
                      <span className="text-[10px] text-[#5A6B7A] lowercase tracking-normal">/hr</span>
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onBookClick(vehicle)}
                  className="w-full border border-[#00D4AA] text-[#00D4AA] hover:bg-[#00D4AA] hover:text-[#0F1419] transition-all duration-300 py-3 text-[10px] uppercase tracking-[0.25em] font-ibm-plex-mono font-medium active:scale-[0.97]"
                >
                  Initiate Booking
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Intel / Info */}
      <section id="about" className="py-24 lg:py-32 bg-[#0A0E13] border-t border-b border-[#1E2A33]">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <p className="text-[#00D4AA] text-[10px] uppercase tracking-[0.3em] font-ibm-plex-mono">Operational Intel</p>
            <h2 className="text-4xl font-eb-garamond text-[#E8EEF2] font-bold leading-tight">Built for the Storm</h2>
            <p className="text-[#5A6B7A] text-base font-eb-garamond leading-relaxed">
              The Northeast does not forgive the unprepared. Every vehicle in our fleet is equipped and maintained 
              for extreme precipitation, landslide-prone routes, and the unpredictable terrain of the monsoon months.
            </p>
            <div className="space-y-4 pt-4">
              {[
                { title: "All-Terrain Tires", desc: "Monsoon-rated tread patterns for wet tarmac and mud." },
                { title: "Sealed Electronics", desc: "Water-resistant ignition and fuse systems as standard." },
                { title: "24/7 Recovery", desc: "Stranded in the hills? Our recovery network covers all major routes." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <span className="text-[#00D4AA] font-ibm-plex-mono font-bold text-sm">0{idx + 1}.</span>
                  <div>
                    <h4 className="text-[#E8EEF2] text-xs uppercase tracking-wider font-ibm-plex-mono font-medium">{item.title}</h4>
                    <p className="text-[#5A6B7A] text-sm font-eb-garamond mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative border border-[#1E2A33] p-3 bg-[#0F1419]">
            <div className="aspect-[4/3] overflow-hidden border border-[#1E2A33]">
              <img
                src="https://images.unsplash.com/photo-1626245917164-21ed200bcc72?q=80&w=1200&auto=format&fit=crop"
                alt="Monsoon Vehicle"
                className="w-full h-full object-cover opacity-50"
              />
              <div className="absolute inset-0 bg-[#00D4AA]/5 mix-blend-overlay" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 lg:py-32 max-w-4xl mx-auto px-8">
        <div className="text-center space-y-4 mb-16">
          <p className="text-[#00D4AA] text-[10px] uppercase tracking-[0.3em] font-ibm-plex-mono">Declassified</p>
          <h2 className="text-3xl font-eb-garamond text-[#E8EEF2] font-bold">Frequently Asked</h2>
          <div className="w-10 h-[1px] bg-[#00D4AA] mx-auto mt-2" />
        </div>

        <div className="space-y-8">
          {[
            {
              q: "Is it safe to drive during the monsoon?",
              a: "Our fleet is specifically maintained for monsoon conditions. We also provide real-time weather advisories and route recommendations for every booking.",
            },
            {
              q: "What if I get stranded due to a landslide?",
              a: "Our 24/7 roadside assistance covers all major Northeast routes. We coordinate recovery and alternative transport immediately.",
            },
            {
              q: "Are the vehicles waterproof?",
              a: "All electronics are sealed, and interiors are treated with water-resistant materials. Convertibles and soft-tops are not available during peak monsoon.",
            },
          ].map((faq, idx) => (
            <div key={idx} className="border-b border-[#1E2A33] pb-6 space-y-2">
              <h4 className="text-[#E8EEF2] font-eb-garamond text-lg font-bold">
                {faq.q}
              </h4>
              <p className="text-[#5A6B7A] text-sm font-eb-garamond leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 lg:py-32 border-t border-[#1E2A33] bg-[#0A0E13]">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-6">
            <p className="text-[#00D4AA] text-[10px] uppercase tracking-[0.3em] font-ibm-plex-mono">Signal</p>
            <h2 className="text-4xl font-eb-garamond text-[#E8EEF2] font-bold">Establish Contact</h2>
            <p className="text-[#5A6B7A] text-sm leading-relaxed max-w-sm font-eb-garamond">
              Transmit your travel parameters. Our operations team will respond with route intelligence and availability.
            </p>
            <div className="pt-8 space-y-2 text-[11px] uppercase tracking-[0.15em] text-[#5A6B7A] font-ibm-plex-mono">
              <p><span className="text-[#00D4AA]">Email:</span> {settings.email}</p>
              <p><span className="text-[#00D4AA]">Phone:</span> {settings.phoneNumber}</p>
              <p><span className="text-[#00D4AA]">Base:</span> {settings.address}</p>
            </div>
          </div>

          <form onSubmit={handleContact} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-[8px] uppercase tracking-[0.25em] text-[#5A6B7A] font-ibm-plex-mono">Codename</label>
              <input
                type="text"
                required
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                className="w-full bg-[#0F1419] border-b border-[#1E2A33] focus:border-[#00D4AA] focus:outline-none py-3 text-sm text-[#E8EEF2] transition-colors font-eb-garamond"
                placeholder="Enter name"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-[8px] uppercase tracking-[0.25em] text-[#5A6B7A] font-ibm-plex-mono">Comms Line</label>
                <input
                  type="tel"
                  required
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  className="w-full bg-[#0F1419] border-b border-[#1E2A33] focus:border-[#00D4AA] focus:outline-none py-3 text-sm text-[#E8EEF2] transition-colors font-eb-garamond"
                  placeholder="+91"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[8px] uppercase tracking-[0.25em] text-[#5A6B7A] font-ibm-plex-mono">Email (optional)</label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full bg-[#0F1419] border-b border-[#1E2A33] focus:border-[#00D4AA] focus:outline-none py-3 text-sm text-[#E8EEF2] transition-colors font-eb-garamond"
                  placeholder="email@domain.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-[8px] uppercase tracking-[0.25em] text-[#5A6B7A] font-ibm-plex-mono">Mission Details</label>
              <textarea
                rows={4}
                required
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                className="w-full bg-[#0F1419] border-b border-[#1E2A33] focus:border-[#00D4AA] focus:outline-none py-3 text-sm text-[#E8EEF2] transition-colors font-eb-garamond"
                placeholder="Route, dates, vehicle preference..."
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#00D4AA] hover:bg-[#00B894] disabled:bg-[#1E2A33] text-[#0F1419] py-4 text-[10px] uppercase tracking-[0.25em] font-ibm-plex-mono font-bold transition-all duration-300 active:scale-[0.97]"
            >
              {submitting ? "Transmitting..." : "Send Signal"}
            </button>
            {success && (
              <p className="text-[#00D4AA] text-sm text-center font-eb-garamond mt-2">
                Signal received. Awaiting response.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-[#1E2A33] py-16 text-center text-[10px] text-[#5A6B7A] tracking-[0.2em] uppercase font-ibm-plex-mono">
        <p>&copy; {new Date().getFullYear()} {settings.businessName} Operations. All Rights Reserved.</p>
        <p className="mt-2 text-[#1E2A33] text-[8px] tracking-[0.3em]">Guwahati // Assam // Monsoon Sector</p>
      </footer>
    </div>
  );
}
