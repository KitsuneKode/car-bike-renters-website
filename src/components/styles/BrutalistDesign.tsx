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

export default function BrutalistDesign({ vehicles, settings, onBookClick, onContactSubmit }: DesignProps) {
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
    <div className="bg-[#FFFCEE] text-black min-h-screen font-space-mono overflow-x-hidden selection:bg-[#FFE600] selection:text-black relative p-4 sm:p-6 md:p-8">
      
      {/* Flashing Alert Banner */}
      <div className="border-4 border-black bg-[#FFE600] p-4 text-center font-black uppercase text-xs sm:text-sm tracking-wider mb-6 shadow-[4px_4px_0px_0px_#000]">
        *** ALERT: {settings.promoBannerText.toUpperCase()} ***
      </div>

      {/* Navbar */}
      <nav className="border-4 border-black bg-white p-3 sm:p-5 sticky top-2 sm:top-6 z-40 shadow-[4px_4px_0px_0px_#000] mb-8 md:mb-12 flex flex-row items-center justify-between gap-2">
        <a href="#" className="text-xl sm:text-2xl font-black uppercase tracking-tight flex items-center gap-1.5 shrink-0">
          <span className="bg-[#FFE600] border-2 border-black px-1.5 py-0.5 text-sm sm:text-base">{settings.businessName}</span>
        </a>
        
        <div className="hidden md:flex flex-wrap items-center justify-center gap-4 text-xs font-bold uppercase">
          <a href="#fleet" className="border-2 border-transparent hover:border-black px-3 py-1 bg-white hover:bg-[#FFE600] transition-all">FLEET</a>
          <a href="#rules" className="border-2 border-transparent hover:border-black px-3 py-1 bg-white hover:bg-[#FFE600] transition-all">RULES</a>
          <a href="#faq" className="border-2 border-transparent hover:border-black px-3 py-1 bg-white hover:bg-[#FFE600] transition-all">FAQ</a>
          <a href="#contact" className="border-2 border-transparent hover:border-black px-3 py-1 bg-white hover:bg-[#FFE600] transition-all">SIGNAL</a>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${settings.phoneNumber}`}
            className="hidden sm:inline-block border-2 border-black bg-white px-3 py-1.5 text-[10px] font-bold hover:bg-neutral-100 transition-colors active:translate-x-0.5 active:translate-y-0.5"
          >
            CALL
          </a>
          <a
            href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-black bg-[#FFE600] hover:bg-[#FFF] hover:shadow-[4px_4px_0px_0px_#000] transition-all px-3 py-1.5 text-[10px] font-black uppercase active:translate-x-0.5 active:translate-y-0.5 shrink-0"
          >
            WHATSAPP
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        <div className="lg:col-span-8 border-4 border-black bg-white p-8 md:p-12 shadow-[6px_6px_0px_0px_#000] flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <span className="inline-block border-2 border-black bg-black text-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
              LOC: GUWAHATI_HUB
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase leading-none tracking-tight">
              {settings.heroHeadline.replace(/\.$/, "")}!!
            </h1>
            <p className="text-neutral-700 text-sm max-w-xl leading-relaxed border-l-4 border-black pl-4">
              We rent cars, adventure motorbikes, and city scooters. Clean tanks, absolute pricing honesty, digital KYC. Book, verify, drive away.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 pt-6">
            <a
              href="#fleet"
              className="border-2 border-black bg-[#FFE600] text-black font-black px-6 py-3.5 text-xs uppercase tracking-wider hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#000] transition-all active:translate-x-0 active:translate-y-0 active:shadow-[2px_2px_0px_0px_#000]"
            >
              CHOOSE YOUR VEHICLE &rarr;
            </a>
            <a
              href="#rules"
              className="border-2 border-black bg-white hover:bg-neutral-100 px-6 py-3.5 text-xs font-black uppercase tracking-wider active:translate-x-0.5 active:translate-y-0.5"
            >
              VIEW CONDITIONS
            </a>
          </div>
        </div>

        <div className="lg:col-span-4 border-4 border-black bg-[#FFE600] p-6 shadow-[6px_6px_0px_0px_#000] flex flex-col justify-between">
          <div className="border-2 border-black bg-white p-4 font-mono text-xs space-y-2">
            <div className="border-b border-black pb-1 mb-2 font-black uppercase tracking-wider text-center bg-neutral-100">
              SYS STATUS REPORT
            </div>
            <p>ACTIVE_UNITS: {vehicles.length}</p>
            <p>LOCATION: GS_ROAD_GUWAHATI</p>
            <p>PERMITS: ALL_NORTHEAST</p>
            <p>DIGITAL_KYC: VERIFIED</p>
          </div>

          <div className="mt-8 border-2 border-black bg-white p-4 text-center font-bold text-xs uppercase">
            🚀 60-SEC KYC &bull; NO DELAYS
          </div>
        </div>
      </section>

      {/* Fleet Catalog */}
      <section id="fleet" className="mb-16">
        <div className="border-4 border-black bg-white p-6 shadow-[6px_6px_0px_0px_#000] mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="text-3xl font-black uppercase tracking-tight">FLEET SELECTION</h2>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`border-2 border-black px-4 py-2 text-xs font-black uppercase transition-all ${
                  activeCategory === cat
                    ? "bg-[#FFE600] shadow-[2px_2px_0px_0px_#000]"
                    : "bg-white hover:bg-neutral-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              className="border-4 border-black bg-white shadow-[6px_6px_0px_0px_#000] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#000] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] bg-neutral-100 border-b-4 border-black overflow-hidden">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover"
                  />
                  {vehicle.tag && (
                    <span className="absolute top-4 left-4 border-2 border-black bg-[#FFE600] text-black font-black text-[10px] uppercase tracking-wider px-3 py-1">
                      {vehicle.tag}
                    </span>
                  )}
                  <span className="absolute bottom-4 right-4 border-2 border-black bg-white text-black font-mono text-[9px] uppercase px-2 py-0.5">
                    {vehicle.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-black uppercase">{vehicle.name}</h3>
                    <span className="border border-black px-2 py-0.5 text-[10px] font-bold bg-[#FFE600] shrink-0">
                      ★ {vehicle.rating}
                    </span>
                  </div>
                  <p className="text-neutral-600 text-xs lowercase italic mb-6">
                    {vehicle.subtitle}
                  </p>

                  <div className="border-t border-b border-black py-3 mb-6 space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span>CAPACITY:</span>
                      <span className="font-bold">{vehicle.seats} SEATS</span>
                    </div>
                    <div className="flex justify-between">
                      <span>TRANSMISSION:</span>
                      <span className="font-bold">{vehicle.transmission.toUpperCase()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>FUEL SYSTEM:</span>
                      <span className="font-bold">{vehicle.fuel.toUpperCase()}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <div className="flex justify-between items-end mb-4 border-2 border-black bg-neutral-50 p-3">
                  <div>
                    <span className="text-[9px] text-neutral-500 block mb-0.5">RATE / DAY:</span>
                    <span className="text-lg font-black">₹{vehicle.pricePerDay}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-neutral-500 block mb-0.5">RATE / HOUR:</span>
                    <span className="text-sm font-bold text-neutral-700">₹{vehicle.pricePerHour}</span>
                  </div>
                </div>

                <button
                  onClick={() => onBookClick(vehicle)}
                  className="w-full border-2 border-black bg-[#FFE600] hover:bg-white text-black font-black py-3 text-xs uppercase tracking-wider transition-all hover:shadow-[4px_4px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5"
                >
                  RESERVE UNIT
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Rules Conditions */}
      <section id="rules" className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        <div className="border-4 border-black bg-[#FFE600] p-8 shadow-[6px_6px_0px_0px_#000]">
          <h2 className="text-3xl font-black uppercase mb-6">RENTAL TERMS</h2>
          <p className="text-sm leading-relaxed mb-6 font-bold">
            THESE ARE THE SYSTEM CONSTANTS. READ CAREFULLY.
          </p>
          <div className="space-y-4 text-xs">
            {[
              { t: "NO HIDDEN COSTS", d: "Exact rates are computed by time indices. Fuel levels are verified at checkout." },
              { t: "INSTANT KYC SCAN", d: "Aadhaar Card and Indian Driving License are scanned digitally. Under 60s." },
              { t: "NORTHEAST COVERAGE", d: "All active units possess commercial registration allowing travel in AS, ML, AR, NL." }
            ].map((term, i) => (
              <div key={i} className="border-2 border-black bg-white p-4">
                <h4 className="font-black text-sm uppercase mb-1">{term.t}</h4>
                <p className="text-neutral-600">{term.d}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-4 border-black bg-white p-8 shadow-[6px_6px_0px_0px_#000] flex flex-col justify-center">
          <div className="aspect-[4/3] bg-neutral-200 border-2 border-black overflow-hidden relative">
            <img
              src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1200&auto=format&fit=crop"
              alt="RE Himalayan"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#FFE600]/20 mix-blend-color"></div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-4 border-black bg-white p-8 shadow-[6px_6px_0px_0px_#000] mb-16">
        <h2 className="text-3xl font-black uppercase text-center mb-8">FAQ REPORT</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs">
          {[
            {
              q: "WHAT PAPERS ARE MANDATORY?",
              a: "Indian DL and Aadhaar Card. Names must align. Soft copies verified online via verification systems.",
            },
            {
              q: "CAN VEHICLES GO TO SHILLONG / CHERRAPUNJI?",
              a: "Absolutely. All permits are commercial and valid for tourist entry inside Meghalaya state gates.",
            },
            {
              q: "HOW DO WE SETTLE FUEL?",
              a: "Return the tank level at the same volume index it possessed during checkout. Simple tank-to-tank match.",
            },
            {
              q: "IS DEPOSIT REQUIRED?",
              a: "Minimal security deposit is charged depending on vehicle class. Settle and get refunded inside 24 hours.",
            },
          ].map((faq, idx) => (
            <div key={idx} className="border-2 border-black p-4 bg-[#FFFCEE]">
              <h4 className="font-black uppercase mb-2">Q: {faq.q}</h4>
              <p className="text-neutral-700 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-4 border-black bg-white p-8 md:p-12 shadow-[6px_6px_0px_0px_#000]">
        <div className="lg:col-span-5 space-y-6">
          <h2 className="text-3xl font-black uppercase">CONTACT PORT</h2>
          <p className="text-xs text-neutral-600 leading-relaxed border-l-4 border-black pl-4">
            Send transmission messages directly. Our team resolves support signals instantly.
          </p>
          <div className="space-y-2 text-xs font-bold uppercase pt-6">
            <p>ADD: {settings.address}</p>
            <p>TEL: {settings.phoneNumber}</p>
            <p>EML: {settings.email}</p>
          </div>
        </div>

        <form onSubmit={handleContact} className="lg:col-span-7 space-y-4">
          <div>
            <label className="block text-xs font-black uppercase mb-1.5">Your Name (string)</label>
            <input
              type="text"
              required
              value={contactForm.name}
              onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
              className="w-full bg-[#FFFCEE] border-2 border-black px-4 py-3 text-xs text-black focus:outline-none focus:bg-white focus:shadow-[2px_2px_0px_0px_#000] transition-all"
              placeholder="e.g. Anand Sharma"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black uppercase mb-1.5">Phone Number (int)</label>
              <input
                type="tel"
                required
                value={contactForm.phone}
                onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                className="w-full bg-[#FFFCEE] border-2 border-black px-4 py-3 text-xs text-black focus:outline-none focus:bg-white focus:shadow-[2px_2px_0px_0px_#000] transition-all"
                placeholder="+91"
              />
            </div>
            <div>
              <label className="block text-xs font-black uppercase mb-1.5">Email (optional)</label>
              <input
                type="email"
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                className="w-full bg-[#FFFCEE] border-2 border-black px-4 py-3 text-xs text-black focus:outline-none focus:bg-white focus:shadow-[2px_2px_0px_0px_#000] transition-all"
                placeholder="name@domain.com"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-black uppercase mb-1.5">Message Text</label>
            <textarea
              rows={4}
              required
              value={contactForm.message}
              onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
              className="w-full bg-[#FFFCEE] border-2 border-black px-4 py-3 text-xs text-black focus:outline-none focus:bg-white focus:shadow-[2px_2px_0px_0px_#000] transition-all"
              placeholder="Input query details here..."
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full border-2 border-black bg-[#FFE600] hover:bg-black hover:text-[#FFE600] disabled:bg-neutral-300 disabled:text-neutral-500 text-black font-black py-3 text-xs uppercase tracking-wider transition-all hover:shadow-[4px_4px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5"
          >
            {submitting ? "SENDING DATA..." : "BROADCAST TRANSMISSION"}
          </button>
          {success && (
            <p className="text-emerald-600 text-xs font-bold text-center mt-2 border-2 border-emerald-600 p-2 bg-emerald-50">
              [SYSTEM] Message delivered successfully!
            </p>
          )}
        </form>
      </section>

      {/* Footer */}
      <footer className="mt-16 border-t-4 border-black pt-12 text-center text-xs font-bold text-neutral-600 space-y-2">
        <p>&copy; {new Date().getFullYear()} {settings.businessName.toUpperCase()} BRUTAL_INFRASTRUCTURE.</p>
        <p className="text-[10px] text-neutral-400 font-mono">COMPILED BY ANTIGRAVITY ENGINE // GUWAHATI HUB</p>
      </footer>
    </div>
  );
}
