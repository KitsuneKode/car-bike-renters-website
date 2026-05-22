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

export default function AdventureDesign({ vehicles, settings, onBookClick, onContactSubmit }: DesignProps) {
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
    <div className="bg-[#FAF8F5] text-[#1E3F20] min-h-screen font-plus-jakarta-sans overflow-x-hidden selection:bg-[#E27D60] selection:text-white relative">
      
      {/* Topology Overlay pattern simulated by background colors */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e3f20/3%_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>

      {/* Top Banner */}
      <div className="bg-[#1E3F20] text-[#FAF8F5] py-2 text-center text-xs tracking-wider font-medium">
        ⛰️ {settings.promoBannerText}
      </div>

      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-[#E6E2DA] sticky top-0 z-40 px-4 py-3 sm:px-6 sm:py-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <span className="text-base sm:text-2xl font-lora font-bold text-[#1E3F20] flex items-center gap-1.5">
              <span>🌲</span>
              {settings.businessName}
            </span>
          </a>
          
          <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-wider text-[#4E5B4E]">
            <a href="#fleet" className="hover:text-[#E27D60] transition-colors">The Fleet</a>
            <a href="#himalayan" className="hover:text-[#E27D60] transition-colors">Route Maps</a>
            <a href="#faq" className="hover:text-[#E27D60] transition-colors">FAQ</a>
            <a href="#contact" className="hover:text-[#E27D60] transition-colors">Register</a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={"tel:" + settings.phoneNumber}
              className="hidden lg:inline-block text-xs font-semibold text-[#1E3F20] hover:text-[#E27D60]"
            >
              Emergency Call
            </a>
            <a
              href={"https://wa.me/" + settings.whatsappNumber.replace(/[^0-9]/g, "")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#E27D60] hover:bg-[#D36B4E] text-white px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all active:scale-[0.97] shadow-md shadow-[#E27D60]/20 shrink-0"
            >
              Start Trail
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-20 lg:py-28 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1E3F20]/10 text-[#1E3F20] text-xs font-bold uppercase tracking-wider">
            <span>⛺ Guwahati Adventure Base</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-lora font-bold text-[#1E3F20] leading-tight">
            Explore the Heights of <span className="text-[#E27D60]">the Northeast.</span>
          </h1>
          <p className="text-[#4E5B4E] max-w-lg text-sm sm:text-base leading-relaxed">
            Cherrapunji, Shillong, Tawang, Kaziranga. We furnish pristine mechanical setups ready for rugged mountain paths. Digital KYC completes in seconds so you can begin the trail.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#fleet"
              className="bg-[#1E3F20] hover:bg-[#2C522D] text-white font-bold px-8 py-3.5 rounded-full text-xs uppercase tracking-wider transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
            >
              Select Vehicle
            </a>
            <a
              href="#himalayan"
              className="border-2 border-[#1E3F20] hover:bg-[#1E3F20]/5 text-[#1E3F20] font-bold px-8 py-3.5 rounded-full text-xs uppercase tracking-wider transition-all active:scale-[0.97]"
            >
              Trails Index
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-neutral-200">
            <img
              src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1200&auto=format&fit=crop"
              alt="Himalayan Adventure Bike"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Circular Route Badge Overlay */}
          <div className="absolute -bottom-6 -left-6 bg-[#E27D60] text-white p-6 rounded-full w-28 h-28 flex flex-col items-center justify-center shadow-lg border-2 border-white rotate-[-12deg]">
            <span className="text-[10px] tracking-widest uppercase font-bold text-center">Tawang</span>
            <span className="text-[9px] tracking-widest uppercase font-light text-center">Ready</span>
          </div>
        </div>
      </section>

      {/* Trail Routes Callouts */}
      <section id="himalayan" className="bg-[#F0EDE6] py-16 border-t border-b border-[#E6E2DA]">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-center font-lora text-2xl font-bold mb-10">Popular Trails From Guwahati</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { path: "Guwahati ➔ Shillong ➔ Cherrapunji", dist: "150 KM", terrain: "Mist & Waterfalls", desc: "Perfect asphalt trails winding through pine forests. Ideal for cruiser bikes and compact cars." },
              { path: "Guwahati ➔ Kaziranga Forest", dist: "190 KM", terrain: "Wild Grasslands", desc: "Straight highway trails. Suitable for family SUVs and smooth scooters for local routes." },
              { path: "Guwahati ➔ Bomdila ➔ Tawang", dist: "440 KM", terrain: "High Altitude Passes", desc: "Challenging trails through Sela Pass. Adventure SUV or high ground clearance dual ABS motorbikes recommended." }
            ].map((route, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-[#E6E2DA] shadow-sm">
                <span className="text-[9px] uppercase tracking-widest text-[#E27D60] font-bold">ROUTE 0{idx + 1}</span>
                <h4 className="font-lora text-base font-bold my-2">{route.path}</h4>
                <div className="flex gap-4 text-[10px] uppercase font-bold text-[#4E5B4E] mb-4 bg-[#FAF8F5] p-2 rounded">
                  <span>📏 {route.dist}</span>
                  <span>🏔️ {route.terrain}</span>
                </div>
                <p className="text-xs text-[#4E5B4E] leading-relaxed">{route.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Catalog */}
      <section id="fleet" className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <p className="text-[#E27D60] text-xs font-bold uppercase tracking-wider">Himalayan Fleet</p>
          <h2 className="text-3xl sm:text-4xl font-lora font-bold text-[#1E3F20]">Curated Adventure Vehicles</h2>
          <div className="w-12 h-1 bg-[#E27D60] mx-auto rounded-full mt-4"></div>
          
          <div className="flex flex-wrap justify-center gap-3 pt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                  activeCategory === cat
                    ? "bg-[#1E3F20] text-white"
                    : "bg-white text-[#4E5B4E] border border-[#E6E2DA] hover:border-neutral-400"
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
              className="bg-white rounded-3xl overflow-hidden border border-[#E6E2DA] hover:border-[#1E3F20]/30 transition-all duration-300 shadow-sm flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900 border-b border-[#E6E2DA]">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  {vehicle.tag && (
                    <span className="absolute top-4 left-4 bg-[#E27D60] text-white font-bold text-[9px] uppercase tracking-wider px-3 py-1 rounded-full border border-white/20 shadow-md">
                      {vehicle.tag}
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-lora font-bold text-[#1E3F20] group-hover:text-[#E27D60] transition-colors">
                      {vehicle.name}
                    </h3>
                    <div className="flex items-center gap-1 text-xs text-[#4E5B4E] bg-[#FAF8F5] border border-[#E6E2DA] px-2 py-0.5 rounded-full">
                      <IconStar size={10} className="text-[#E27D60]" />
                      <span>{vehicle.rating}</span>
                    </div>
                  </div>
                  <p className="text-[#4E5B4E] text-xs font-light mb-6">
                    {vehicle.subtitle}
                  </p>

                  <div className="grid grid-cols-3 gap-2 border-t border-b border-[#E6E2DA] py-4 my-6 text-[10px] text-[#4E5B4E] font-medium uppercase">
                    <div className="text-center">
                      <p className="text-[9px] text-neutral-400 mb-0.5">Capacity</p>
                      <p className="text-[#1E3F20]">{vehicle.seats} Seats</p>
                    </div>
                    <div className="text-center border-l border-r border-[#E6E2DA]">
                      <p className="text-[9px] text-neutral-400 mb-0.5">Transmission</p>
                      <p className="text-[#1E3F20]">{vehicle.transmission.slice(0, 4)}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[9px] text-neutral-400 mb-0.5">Engine Type</p>
                      <p className="text-[#1E3F20]">{vehicle.fuel}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <div className="flex justify-between items-end mb-6">
                  <div>
                    <span className="text-[9px] text-neutral-400 uppercase block mb-0.5">Daily rate</span>
                    <span className="text-xl font-lora font-bold text-[#1E3F20]">
                      ₹{vehicle.pricePerDay}
                      <span className="text-xs text-neutral-400 font-light lowercase">/day</span>
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-neutral-400 uppercase block mb-0.5">Hourly rate</span>
                    <span className="text-sm font-semibold text-[#E27D60]">
                      ₹{vehicle.pricePerHour}
                      <span className="text-xs text-neutral-400 font-light lowercase">/hr</span>
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onBookClick(vehicle)}
                  className="w-full bg-[#1E3F20] hover:bg-[#2C522D] text-white py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 active:scale-[0.97]"
                >
                  Book Secure Slot
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-28 bg-[#FAF8F5] border-t border-b border-[#E6E2DA]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#E27D60] text-xs font-bold uppercase tracking-wider mb-2">Heritage Standard</p>
            <h2 className="text-3xl font-lora font-bold text-[#1E3F20] leading-tight">Built For Assam & Beyond</h2>
            <p className="text-[#4E5B4E] mt-4 text-sm leading-relaxed max-w-md">
              We focus on building reliable road trip networks. Our support points extend past Guwahati to handle mountain trails safely.
            </p>
            
            <div className="space-y-4 pt-6 text-xs text-[#4E5B4E]">
              <div className="flex gap-3">
                <span className="w-1.5 h-1.5 bg-[#E27D60] rounded-full mt-1.5 shrink-0"></span>
                <p><span className="text-black font-bold uppercase">Pre-Cleaned & Inspected:</span> Sanitized and mechanically inspected for safety checks.</p>
              </div>
              <div className="flex gap-3">
                <span className="w-1.5 h-1.5 bg-[#E27D60] rounded-full mt-1.5 shrink-0"></span>
                <p><span className="text-black font-bold uppercase">60s Digital KYC:</span> Online checks verify your Aadhaar card instantly. No complex office queues.</p>
              </div>
              <div className="flex gap-3">
                <span className="w-1.5 h-1.5 bg-[#E27D60] rounded-full mt-1.5 shrink-0"></span>
                <p><span className="text-black font-bold uppercase">Luggage Carriers Included:</span> Specify mounts for mountain bikes or luggage carrier cases.</p>
              </div>
            </div>
          </div>

          <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-[#E6E2DA] bg-neutral-200">
            <img
              src="https://images.unsplash.com/photo-1626245917164-21ed200bcc72?q=80&w=1200&auto=format&fit=crop"
              alt="Himalayan Thar"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 max-w-4xl mx-auto px-6">
        <h2 className="text-center font-lora text-3xl font-bold text-[#1E3F20] mb-12">FAQ Checkpoints</h2>
        
        <div className="space-y-4">
          {[
            { q: "What credentials do I need?", a: "An Indian Driving License and an Aadhaar Card. Our system processes these digitally inside 60 seconds." },
            { q: "Can I enter Tawang / Shillong?", a: "Yes, our vehicles possess national commercial registration and permit papers needed for tourist entry." },
            { q: "What is the policy on fuel storage?", a: "We operate on a fair tank-to-tank match. Settle with the same fuel levels present at checkout." }
          ].map((faq, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-[#E6E2DA]">
              <h4 className="font-lora text-base font-bold text-[#1E3F20] mb-2">{faq.q}</h4>
              <p className="text-xs text-[#4E5B4E] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 border-t border-[#E6E2DA] bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <p className="text-[#E27D60] text-xs font-bold uppercase tracking-wider">Contact</p>
            <h2 className="text-3xl font-lora font-bold text-[#1E3F20]">Excursion Registry</h2>
            <p className="text-xs text-[#4E5B4E] leading-relaxed max-w-sm">
              Send us details about your dates and vehicle needs, and our base desk will outline a customized trail plan.
            </p>
            
            <div className="space-y-2 text-xs text-[#4E5B4E] pt-6 font-mono">
              <p><span className="text-[#1E3F20] font-bold">BASE:</span> {settings.address}</p>
              <p><span className="text-[#1E3F20] font-bold">HOTLINE:</span> {settings.phoneNumber}</p>
              <p><span className="text-[#1E3F20] font-bold">EMAIL:</span> {settings.email}</p>
            </div>
          </div>

          <form onSubmit={handleContact} className="bg-white p-8 rounded-3xl border border-[#E6E2DA] space-y-4 shadow-sm">
            <div>
              <label className="block text-[10px] text-[#4E5B4E] uppercase tracking-wider font-bold mb-1.5">Your Name</label>
              <input
                type="text"
                required
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-[#E6E2DA] rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#E27D60] focus:bg-white transition-colors"
                placeholder="Rohan Das"
              />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] text-[#4E5B4E] uppercase tracking-wider font-bold mb-1.5">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#E6E2DA] rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#E27D60] focus:bg-white transition-colors"
                  placeholder="+91"
                />
              </div>
              <div>
                <label className="block text-[10px] text-[#4E5B4E] uppercase tracking-wider font-bold mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#E6E2DA] rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#E27D60] focus:bg-white transition-colors"
                  placeholder="name@domain.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] text-[#4E5B4E] uppercase tracking-wider font-bold mb-1.5">Message</label>
              <textarea
                rows={4}
                required
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-[#E6E2DA] rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#E27D60] focus:bg-white transition-colors"
                placeholder="Details of your excursion..."
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#1E3F20] hover:bg-[#2C522D] text-white py-3.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 active:scale-[0.97]"
            >
              {submitting ? "Transmitting..." : "Send Request"}
            </button>
            {success && (
              <p className="text-[#E27D60] text-xs text-center font-bold mt-2">
                Inquiry registered successfully! A dispatcher will call your line soon.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1E3F20] py-16 text-center text-xs text-[#FAF8F5]/60 font-light">
        <p>&copy; {new Date().getFullYear()} {settings.businessName}. Trail Guides and Transport Outfitters.</p>
        <p className="mt-2 text-[10px] text-[#FAF8F5]/30">Guwahati sector Base Camp // Assam, India</p>
      </footer>
    </div>
  );
}
