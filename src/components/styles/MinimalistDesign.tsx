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

export default function MinimalistDesign({ vehicles, settings, onBookClick, onContactSubmit }: DesignProps) {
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
    <div className="bg-[#0b0f19] text-[#e2e8f0] min-h-screen font-outfit overflow-x-hidden selection:bg-[#38BDF8] selection:text-black relative">
      
      {/* Dynamic Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-tr from-[#38BDF8]/10 to-transparent blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-bl from-indigo-500/10 to-transparent blur-[120px] pointer-events-none"></div>

      {/* Floating alert pill */}
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-6 py-2.5 text-center text-xs text-[#38BDF8] tracking-wide shadow-lg">
          ✨ {settings.promoBannerText}
        </div>
      </div>

      {/* Navbar - Glassmorphic Pill */}
      <nav className="max-w-7xl mx-auto px-4 py-3 sm:px-6 sm:py-6">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-between shadow-xl">
          <a href="#" className="flex items-center gap-2 shrink-0">
            <span className="text-base sm:text-xl font-bold tracking-tight text-white flex items-center gap-1">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#38BDF8] animate-pulse"></span>
              {settings.businessName}
            </span>
          </a>
          
          <div className="hidden md:flex items-center gap-8 text-xs tracking-wider text-slate-300 font-light">
            <a href="#fleet" className="hover:text-white transition-colors">Fleet</a>
            <a href="#features" className="hover:text-white transition-colors">Services</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={"tel:" + settings.phoneNumber}
              className="hidden sm:inline-block text-xs text-slate-400 hover:text-white px-3 py-1 transition-colors"
            >
              Call
            </a>
            <a
              href={"https://wa.me/" + settings.whatsappNumber.replace(/[^0-9]/g, "")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#38BDF8]/10 hover:bg-[#38BDF8] border border-[#38BDF8]/20 hover:border-[#38BDF8] text-[#38BDF8] hover:text-black transition-all duration-300 px-3.5 py-2 sm:px-5 sm:py-2 rounded-xl text-[10px] sm:text-xs font-semibold active:scale-[0.97] shrink-0"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-20 lg:py-32 relative text-center">
        <div className="max-w-4xl mx-auto px-6 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-slate-400 uppercase tracking-widest">
            <span>Guwahati, India</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extralight text-white leading-tight tracking-tight">
            {settings.heroHeadline.split(" ").slice(0, 3).join(" ")} <br className="hidden sm:inline" />
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-indigo-400">
              {settings.heroHeadline.split(" ").slice(3).join(" ")}
            </span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed font-light">
            Sleek vehicle booking in the Northeast. Access a curated selection of pristine vehicles with zero delay, digital Aadhaar checks, and instant WhatsApp support.
          </p>
          <div className="flex items-center justify-center gap-4 pt-4">
            <a
              href="#fleet"
              className="bg-white hover:bg-slate-100 text-black font-semibold px-8 py-3.5 rounded-xl text-xs transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] shadow-lg"
            >
              Explore Fleet
            </a>
            <a
              href="#contact"
              className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium px-8 py-3.5 rounded-xl text-xs transition-all duration-200 active:scale-[0.97]"
            >
              Contact Support
            </a>
          </div>
        </div>
      </section>

      {/* Fleet Catalog */}
      <section id="fleet" className="py-20 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-white/5 pb-8">
          <div>
            <p className="text-[#38BDF8] text-xs font-semibold uppercase tracking-wider mb-1">Catalog</p>
            <h2 className="text-3xl font-light text-white">Select Your Journey</h2>
          </div>
          
          <div className="flex bg-white/5 border border-white/10 p-1 rounded-xl">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs tracking-wider transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-[#38BDF8] text-black font-semibold"
                    : "text-slate-400 hover:text-white"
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
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-[#38BDF8]/40 transition-all duration-300 flex flex-col justify-between group shadow-xl"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-950">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover opacity-90 group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-transparent to-transparent"></div>
                  {vehicle.tag && (
                    <span className="absolute top-4 left-4 bg-white/10 backdrop-blur-md border border-white/20 text-[#38BDF8] font-medium text-[9px] uppercase tracking-widest px-3 py-1 rounded-full">
                      {vehicle.tag}
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-medium text-white group-hover:text-[#38BDF8] transition-colors">
                      {vehicle.name}
                    </h3>
                    <div className="flex items-center gap-1 text-[11px] text-slate-400 bg-white/5 px-2 py-0.5 rounded-lg border border-white/5">
                      <IconStar size={10} className="text-[#38BDF8]" />
                      <span>{vehicle.rating}</span>
                    </div>
                  </div>
                  <p className="text-slate-400 text-xs font-light tracking-wide mb-6">
                    {vehicle.subtitle}
                  </p>

                  <div className="grid grid-cols-3 gap-2 border-t border-b border-white/5 py-4 my-6 text-[10px] text-slate-400 font-light">
                    <div className="text-center">
                      <p className="text-neutral-500 mb-0.5">Capacity</p>
                      <p className="text-slate-300 font-normal">{vehicle.seats} Seats</p>
                    </div>
                    <div className="text-center border-l border-r border-white/5">
                      <p className="text-neutral-500 mb-0.5">Transmission</p>
                      <p className="text-slate-300 font-normal">{vehicle.transmission.slice(0, 4)}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-neutral-500 mb-0.5">Fuel</p>
                      <p className="text-slate-300 font-normal">{vehicle.fuel}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <div className="flex justify-between items-end mb-6">
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block mb-0.5">Daily rate</span>
                    <span className="text-xl font-medium text-white">
                      ₹{vehicle.pricePerDay}
                      <span className="text-xs text-slate-500 font-light lowercase">/day</span>
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-slate-500 uppercase block mb-0.5">Hourly rate</span>
                    <span className="text-sm font-semibold text-[#38BDF8]">
                      ₹{vehicle.pricePerHour}
                      <span className="text-xs text-slate-500 font-light lowercase">/hr</span>
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onBookClick(vehicle)}
                  className="w-full bg-[#38BDF8]/10 hover:bg-[#38BDF8] border border-[#38BDF8]/20 hover:border-[#38BDF8] text-[#38BDF8] hover:text-black transition-all duration-300 py-3 rounded-xl text-xs font-semibold active:scale-[0.97]"
                >
                  Book Instant
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Features */}
      <section id="features" className="py-20 bg-white/[0.02] border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <p className="text-[#38BDF8] text-xs font-semibold uppercase tracking-wider">Features</p>
            <h2 className="text-3xl font-light text-white leading-tight">Elevated Booking Quality</h2>
            <p className="text-slate-400 text-sm font-light leading-relaxed">
              We focus on delivering high-quality, frictionless rental transactions. Our digital KYC scanner validates your credentials online in under 60 seconds, eliminating long rental office lines.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {[
                { title: "No Paperwork", desc: "100% online verification check using digital security providers." },
                { title: "Airport Pickup", desc: "Arrive at GAU Guwahati airport and collect your keys directly at the gate." },
                { title: "Deep Cleaned Fleet", desc: "Every unit is thoroughly detailed and inspected before handover." },
                { title: "24/7 Road Side Help", desc: "Support calls are active all day for any unexpected highway events." },
              ].map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <h4 className="text-white text-xs font-semibold">{item.title}</h4>
                  <p className="text-slate-400 text-xs font-light leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative p-6 bg-white/5 border border-white/10 rounded-2xl">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-neutral-900 border border-white/5">
              <img
                src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop"
                alt="Minimalist Creta"
                className="w-full h-full object-cover opacity-80 filter brightness-90"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 max-w-4xl mx-auto px-6">
        <div className="text-center space-y-2 mb-16">
          <p className="text-[#38BDF8] text-xs font-semibold uppercase tracking-wider">Concierge</p>
          <h2 className="text-3xl font-light text-white">Help Desk</h2>
        </div>

        <div className="space-y-6">
          {[
            {
              q: "What credentials do I need?",
              a: "A valid Indian Driving License and Aadhaar Card. Our system verifies these documents online in under 60 seconds during checkout.",
            },
            {
              q: "Is there transit permit fee for Meghalaya / Arunachal?",
              a: "No extra permit charges. All active units possess valid commercial registration permitting travel inside all Northeast regions.",
            },
            {
              q: "How is fuel handled?",
              a: "Our rental rates exclude fuel. The vehicle is delivered with a baseline fuel load, and should be returned with the equivalent volume.",
            },
          ].map((faq, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-white/20 transition-all">
              <h4 className="text-white font-medium text-sm mb-2">{faq.q}</h4>
              <p className="text-slate-400 text-xs font-light leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 border-t border-white/5 bg-black/40">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-6">
            <p className="text-[#38BDF8] text-xs font-semibold uppercase tracking-wider">Contact</p>
            <h2 className="text-3xl font-light text-white">Message Us</h2>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm font-light">
              Send us details about your dates and vehicle needs, and our desk team will outline a customized rental plan for you.
            </p>
            
            <div className="space-y-2 text-xs font-light text-slate-400 pt-6">
              <p><span className="text-white font-normal">Location:</span> {settings.address}</p>
              <p><span className="text-white font-normal">Hotline:</span> {settings.phoneNumber}</p>
              <p><span className="text-white font-normal">Email:</span> {settings.email}</p>
            </div>
          </div>

          <form onSubmit={handleContact} className="bg-white/5 border border-white/10 p-8 rounded-2xl space-y-4 shadow-xl">
            <div>
              <label className="block text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-1.5">Name</label>
              <input
                type="text"
                required
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#38BDF8] focus:bg-white/10 transition-all"
                placeholder="Byron Sharma"
              />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-1.5">Phone</label>
                <input
                  type="tel"
                  required
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#38BDF8] focus:bg-white/10 transition-all"
                  placeholder="+91"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-1.5">Email</label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#38BDF8] focus:bg-white/10 transition-all"
                  placeholder="name@domain.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-1.5">Message</label>
              <textarea
                rows={4}
                required
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#38BDF8] focus:bg-white/10 transition-all"
                placeholder="Detail your request..."
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#38BDF8] hover:bg-[#38BDF8]/90 text-black py-3.5 rounded-xl text-xs font-semibold transition-all duration-300 active:scale-[0.98] shadow-lg shadow-[#38BDF8]/10"
            >
              {submitting ? "Transmitting..." : "Send Message"}
            </button>
            {success && (
              <p className="text-[#38BDF8] text-xs text-center font-light mt-2">
                Message transmitted successfully! Our coordinator will phone you soon.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#080b13] border-t border-white/5 py-12 text-center text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} {settings.businessName}. Zero Complexity Transport.</p>
        <p className="mt-2 text-neutral-600 text-[10px]">Guwahati &bull; Shillong &bull; Cherrapunji &bull; Tawang</p>
      </footer>
    </div>
  );
}
