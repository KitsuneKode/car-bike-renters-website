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

export default function KazirangaSafariDesign({ vehicles, settings, onBookClick, onContactSubmit }: DesignProps) {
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
    <div className="bg-[#E8DCC4] text-[#3D2B1F] min-h-screen font-source-sans-3 overflow-x-hidden selection:bg-[#8B6914] selection:text-[#E8DCC4] relative">
      {/* Subtle canvas texture */}
      <div className="fixed inset-0 opacity-[0.08] pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='4' height='4' viewBox='0 0 4 4' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 3h1v1H1V3zm2-2h1v1H3V1z' fill='%233D2B1F' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`
      }} />

      {/* Promo Banner */}
      <div className="bg-[#2F3E2E] py-2.5 text-center text-[10px] uppercase tracking-[0.25em] text-[#C4A35A] font-source-sans-3 font-bold">
        {settings.promoBannerText}
      </div>

      {/* Navbar */}
      <nav className="bg-[#E8DCC4]/95 backdrop-blur-md sticky top-0 z-40 border-b border-[#8B6914]/30 px-8 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="flex flex-col">
            <span className="text-2xl font-ibarra-real-nova font-bold tracking-wide text-[#3D2B1F]">
              {settings.businessName}
            </span>
            <span className="text-[8px] tracking-[0.3em] uppercase text-[#8B6914] font-source-sans-3 font-bold -mt-0.5">
              Safari Expeditions // Northeast India
            </span>
          </a>
          
          <div className="hidden md:flex items-center gap-10 text-[11px] uppercase tracking-[0.15em] text-[#5C4A3A] font-source-sans-3 font-bold">
            <a href="#fleet" className="hover:text-[#8B6914] transition-colors duration-200">Fleet</a>
            <a href="#about" className="hover:text-[#8B6914] transition-colors duration-200">Expeditions</a>
            <a href="#faq" className="hover:text-[#8B6914] transition-colors duration-200">FAQ</a>
            <a href="#contact" className="hover:text-[#8B6914] transition-colors duration-200">Base Camp</a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${settings.phoneNumber}`}
              className="hidden lg:inline-block text-[10px] uppercase tracking-[0.15em] text-[#5C4A3A] hover:text-[#8B6914] transition-colors font-source-sans-3 font-bold"
            >
              {settings.phoneNumber}
            </a>
            <a
              href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#8B6914] hover:bg-[#6B500E] text-[#E8DCC4] transition-all duration-300 px-6 py-2.5 text-[10px] uppercase tracking-[0.2em] font-source-sans-3 font-bold active:scale-[0.97]"
            >
              Book Safari
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative py-28 lg:py-40 border-b border-[#8B6914]/30">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 bg-[#2F3E2E] text-[#C4A35A] px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-source-sans-3 font-bold">
              <span className="w-2 h-2 bg-[#C4A35A] rounded-full animate-pulse" />
              Expedition Base: Guwahati
            </div>
            <h1 className="text-5xl md:text-7xl font-ibarra-real-nova font-bold text-[#3D2B1F] leading-[1.05] tracking-wide">
              {settings.heroHeadline}
            </h1>
            <p className="text-[#5C4A3A] max-w-xl text-base md:text-lg font-source-sans-3 font-medium leading-relaxed">
              The wild calls. From the grasslands of Kaziranga to the misty hills of Meghalaya, 
              our expedition vehicles are built for the untamed Northeast.
            </p>
            <div className="flex items-center gap-6 pt-4">
              <a
                href="#fleet"
                className="bg-[#8B6914] hover:bg-[#6B500E] text-[#E8DCC4] font-source-sans-3 font-bold px-9 py-4 text-[10px] uppercase tracking-[0.25em] transition-all duration-300 hover:scale-[1.02] active:scale-[0.97]"
              >
                View Fleet
              </a>
              <a
                href="#about"
                className="text-[#3D2B1F] hover:text-[#8B6914] border-b-2 border-[#3D2B1F] hover:border-[#8B6914] pb-1 text-[10px] uppercase tracking-[0.25em] font-source-sans-3 font-bold transition-all duration-200"
              >
                Expeditions
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 hidden lg:block">
            <div className="relative">
              <div className="absolute -top-3 -left-3 w-full h-full border-2 border-[#8B6914]" />
              <div className="relative border-2 border-[#3D2B1F] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1200&auto=format&fit=crop"
                  alt="Safari Vehicle"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-[#3D2B1F]/90 border-t-2 border-[#8B6914]">
                  <h4 className="font-ibarra-real-nova text-xl text-[#E8DCC4] font-bold">Fortuner Expedition</h4>
                  <p className="text-[#C4A35A] text-[10px] tracking-[0.2em] uppercase mt-1 font-source-sans-3 font-bold">Safari Rated // ₹5,500/Day</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coordinates Strip */}
      <section className="py-4 bg-[#3D2B1F] border-b border-[#8B6914]/30">
        <div className="max-w-7xl mx-auto px-8 flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.2em] text-[#C4A35A] font-source-sans-3 font-bold">
          <span>Lat: 26.1445 N</span>
          <span className="hidden sm:inline">//</span>
          <span>Long: 91.7362 E</span>
          <span className="hidden sm:inline">//</span>
          <span>Alt: 55m ASL</span>
          <span className="hidden sm:inline">//</span>
          <span>Zone: IST +5:30</span>
          <span className="hidden sm:inline">//</span>
          <span>Temp: 24°C</span>
        </div>
      </section>

      {/* Fleet Catalog */}
      <section id="fleet" className="py-24 lg:py-32 max-w-7xl mx-auto px-8">
        <div className="text-center space-y-4 mb-16">
          <p className="text-[#8B6914] text-[10px] uppercase tracking-[0.3em] font-source-sans-3 font-bold">The Arsenal</p>
          <h2 className="text-4xl md:text-5xl font-ibarra-real-nova text-[#3D2B1F] font-bold">Expedition Fleet</h2>
          <div className="w-16 h-[1px] bg-[#8B6914] mx-auto mt-4" />
          
          {/* Category Filter */}
          <div className="flex justify-center gap-6 pt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`pb-1 text-[11px] uppercase tracking-[0.2em] transition-all duration-200 font-source-sans-3 font-bold ${
                  activeCategory === cat
                    ? "text-[#8B6914] border-b-2 border-[#8B6914]"
                    : "text-[#5C4A3A] border-b-2 border-transparent hover:text-[#8B6914]"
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
              className="border border-[#8B6914]/30 bg-[#F5F0E0] hover:border-[#8B6914] transition-all duration-500 group flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[3/2] overflow-hidden bg-neutral-200">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 sepia-[0.2] group-hover:sepia-0"
                  />
                  {vehicle.tag && (
                    <span className="absolute top-4 left-4 bg-[#2F3E2E] text-[#C4A35A] font-source-sans-3 font-bold text-[8px] uppercase tracking-[0.2em] px-3 py-1">
                      {vehicle.tag}
                    </span>
                  )}
                </div>

                <div className="p-8">
                  <div className="flex items-baseline justify-between mb-2">
                    <h3 className="text-xl font-ibarra-real-nova text-[#3D2B1F] font-bold group-hover:text-[#8B6914] transition-colors">
                      {vehicle.name}
                    </h3>
                    <div className="flex items-center gap-1 text-[10px] text-[#5C4A3A] font-source-sans-3 font-bold">
                      <IconStar size={10} className="text-[#8B6914]" />
                      <span>{vehicle.rating} ({vehicle.reviews})</span>
                    </div>
                  </div>
                  <p className="text-[#5C4A3A] text-sm font-source-sans-3 font-medium italic mb-6">
                    {vehicle.subtitle}
                  </p>

                  <div className="grid grid-cols-3 gap-4 border-t border-b border-[#8B6914]/20 py-4 my-6 text-[10px] uppercase tracking-[0.15em] text-[#5C4A3A] font-source-sans-3 font-bold">
                    <div className="text-center">
                      <p className="text-[8px] text-[#8B6914]/60 mb-1">Seats</p>
                      <p className="text-[#3D2B1F] font-bold">{vehicle.seats}</p>
                    </div>
                    <div className="text-center border-l border-r border-[#8B6914]/20">
                      <p className="text-[8px] text-[#8B6914]/60 mb-1">Drive</p>
                      <p className="text-[#3D2B1F] font-bold">{vehicle.transmission.slice(0, 4)}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[8px] text-[#8B6914]/60 mb-1">Fuel</p>
                      <p className="text-[#3D2B1F] font-bold">{vehicle.fuel}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-8 pb-8 pt-2">
                <div className="flex items-end justify-between mb-6">
                  <div>
                    <span className="text-[8px] text-[#5C4A3A] uppercase tracking-widest block mb-1 font-source-sans-3 font-bold">Daily Rate</span>
                    <span className="text-2xl font-ibarra-real-nova text-[#3D2B1F] font-bold">
                      ₹{vehicle.pricePerDay}
                      <span className="text-[10px] font-source-sans-3 text-[#5C4A3A] lowercase tracking-normal font-bold">/day</span>
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[8px] text-[#5C4A3A] uppercase tracking-widest block mb-1 font-source-sans-3 font-bold">Hourly</span>
                    <span className="text-base text-[#8B6914] font-source-sans-3 font-bold">
                      ₹{vehicle.pricePerHour}
                      <span className="text-[10px] text-[#5C4A3A] lowercase tracking-normal font-bold">/hr</span>
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onBookClick(vehicle)}
                  className="w-full bg-[#8B6914] hover:bg-[#6B500E] text-[#E8DCC4] transition-all duration-300 py-3 text-[10px] uppercase tracking-[0.25em] font-source-sans-3 font-bold active:scale-[0.97]"
                >
                  Book Expedition
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Expeditions / Info */}
      <section id="about" className="py-24 lg:py-32 bg-[#D4C9B0] border-t border-b border-[#8B6914]/30">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#3D2B1F] text-[#C4A35A] px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-source-sans-3 font-bold">
              <span className="w-2 h-2 bg-[#C4A35A] rounded-full animate-pulse" />
              Field Report
            </div>
            <h2 className="text-4xl font-ibarra-real-nova text-[#3D2B1F] font-bold leading-tight">Built for the Wild</h2>
            <p className="text-[#5C4A3A] text-base font-source-sans-3 font-medium leading-relaxed">
              The Northeast is not a destination. It is an expedition. Our vehicles are prepared for 
              river crossings, elephant corridors, and the unpaved roads that lead to the extraordinary.
            </p>
            <div className="space-y-4 pt-4">
              {[
                { title: "Kaziranga Safari Ready", desc: "Open-top configurations and elevated seating for wildlife spotting." },
                { title: "GPS Tracking", desc: "Every vehicle is equipped with satellite tracking for remote area safety." },
                { title: "Recovery Kit", desc: "Winch, tow straps, and emergency supplies standard in all 4x4 units." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <span className="text-[#8B6914] font-ibarra-real-nova font-bold text-lg">0{idx + 1}.</span>
                  <div>
                    <h4 className="text-[#3D2B1F] text-sm uppercase tracking-wider font-source-sans-3 font-bold">{item.title}</h4>
                    <p className="text-[#5C4A3A] text-sm font-source-sans-3 font-medium mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-3 -right-3 w-full h-full border-2 border-[#8B6914]" />
            <div className="relative border-2 border-[#3D2B1F] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1626245917164-21ed200bcc72?q=80&w=1200&auto=format&fit=crop"
                alt="Safari Expedition"
                className="w-full h-full object-cover sepia-[0.3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 lg:py-32 max-w-4xl mx-auto px-8">
        <div className="text-center space-y-4 mb-16">
          <p className="text-[#8B6914] text-[10px] uppercase tracking-[0.3em] font-source-sans-3 font-bold">Field Notes</p>
          <h2 className="text-3xl font-ibarra-real-nova text-[#3D2B1F] font-bold">Common Questions</h2>
          <div className="w-10 h-[1px] bg-[#8B6914] mx-auto mt-2" />
        </div>

        <div className="space-y-8">
          {[
            {
              q: "Is Kaziranga National Park open year-round?",
              a: "Kaziranga is closed during the monsoon season (May-October). The best time to visit is November to April when the park is fully open and wildlife sightings are frequent.",
            },
            {
              q: "Do I need a guide for the safari routes?",
              a: "For Kaziranga, park guides are mandatory and arranged by the park authorities. For general Northeast travel, our team provides detailed route maps and recommendations.",
            },
            {
              q: "Are the vehicles insured for off-road use?",
              a: "Yes, all our 4x4 vehicles carry comprehensive insurance that covers approved off-road routes and national park entry roads.",
            },
          ].map((faq, idx) => (
            <div key={idx} className="border-b border-[#8B6914]/20 pb-6 space-y-2">
              <h4 className="text-[#3D2B1F] font-ibarra-real-nova text-lg font-bold">
                {faq.q}
              </h4>
              <p className="text-[#5C4A3A] text-sm font-source-sans-3 font-medium leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 lg:py-32 border-t border-[#8B6914]/30 bg-[#E8DCC4]">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#2F3E2E] text-[#C4A35A] px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-source-sans-3 font-bold">
              <span className="w-2 h-2 bg-[#C4A35A] rounded-full animate-pulse" />
              Base Camp
            </div>
            <h2 className="text-4xl font-ibarra-real-nova text-[#3D2B1F] font-bold">Establish Contact</h2>
            <p className="text-[#5C4A3A] text-sm leading-relaxed max-w-sm font-source-sans-3 font-medium">
              Ready for your expedition? Send us your travel dates and destination. Our field team will prepare your vehicle and itinerary.
            </p>
            <div className="pt-8 space-y-2 text-[11px] uppercase tracking-[0.15em] text-[#5C4A3A] font-source-sans-3 font-bold">
              <p><span className="text-[#8B6914]">Email:</span> {settings.email}</p>
              <p><span className="text-[#8B6914]">Phone:</span> {settings.phoneNumber}</p>
              <p><span className="text-[#8B6914]">Base:</span> {settings.address}</p>
            </div>
          </div>

          <form onSubmit={handleContact} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-[9px] uppercase tracking-[0.25em] text-[#5C4A3A] font-source-sans-3 font-bold">Name</label>
              <input
                type="text"
                required
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                className="w-full bg-[#F5F0E0] border-b border-[#8B6914]/40 focus:border-[#8B6914] focus:outline-none py-3 text-sm text-[#3D2B1F] transition-colors font-source-sans-3"
                placeholder="Your name"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-[9px] uppercase tracking-[0.25em] text-[#5C4A3A] font-source-sans-3 font-bold">Phone</label>
                <input
                  type="tel"
                  required
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  className="w-full bg-[#F5F0E0] border-b border-[#8B6914]/40 focus:border-[#8B6914] focus:outline-none py-3 text-sm text-[#3D2B1F] transition-colors font-source-sans-3"
                  placeholder="+91"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[9px] uppercase tracking-[0.25em] text-[#5C4A3A] font-source-sans-3 font-bold">Email</label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full bg-[#F5F0E0] border-b border-[#8B6914]/40 focus:border-[#8B6914] focus:outline-none py-3 text-sm text-[#3D2B1F] transition-colors font-source-sans-3"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-[9px] uppercase tracking-[0.25em] text-[#5C4A3A] font-source-sans-3 font-bold">Message</label>
              <textarea
                rows={4}
                required
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                className="w-full bg-[#F5F0E0] border-b border-[#8B6914]/40 focus:border-[#8B6914] focus:outline-none py-3 text-sm text-[#3D2B1F] transition-colors font-source-sans-3"
                placeholder="Destination, dates, group size..."
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#8B6914] hover:bg-[#6B500E] disabled:bg-[#8B6914]/50 text-[#E8DCC4] py-4 text-[10px] uppercase tracking-[0.25em] font-source-sans-3 font-bold transition-all duration-300 active:scale-[0.97]"
            >
              {submitting ? "Transmitting..." : "Send Message"}
            </button>
            {success && (
              <p className="text-[#8B6914] text-sm text-center font-source-sans-3 font-bold mt-2">
                Message received. Our field team will respond shortly.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#3D2B1F] border-t border-[#8B6914]/30 py-16 text-center text-[10px] text-[#C4A35A] tracking-[0.2em] uppercase font-source-sans-3 font-bold">
        <p>&copy; {new Date().getFullYear()} {settings.businessName} Expeditions. All Rights Reserved.</p>
        <p className="mt-2 text-[#8B6914]/40 text-[8px] tracking-[0.3em]">Guwahati // Assam // Northeast India</p>
      </footer>
    </div>
  );
}
