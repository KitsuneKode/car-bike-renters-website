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

export default function SaaSDesign({ vehicles, settings, onBookClick, onContactSubmit }: DesignProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [contactForm, setContactForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Interactive Calculator State
  const [calcVehicleId, setCalcVehicleId] = useState<number>(vehicles[0]?.id || 1);
  const [calcType, setCalcType] = useState<"daily" | "hourly">("daily");
  const [calcDuration, setCalcDuration] = useState<number>(3);

  const categories = ["All", "Cars", "Bikes", "Scooters"];
  const filteredVehicles = activeCategory === "All" 
    ? vehicles 
    : vehicles.filter(v => v.category === activeCategory);

  const selectedCalcVehicle = vehicles.find(v => v.id === calcVehicleId) || vehicles[0];

  const calculateEstimate = () => {
    if (!selectedCalcVehicle) return 0;
    const rate = calcType === "daily" ? selectedCalcVehicle.pricePerDay : selectedCalcVehicle.pricePerHour;
    return rate * calcDuration;
  };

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
    <div className="bg-[#FAFBFD] text-[#1E293B] min-h-screen font-plus-jakarta-sans overflow-x-hidden selection:bg-[#4F46E5] selection:text-white relative">
      
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-40"></div>

      {/* Top Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-[#4F46E5] text-white py-2 text-center text-xs font-semibold tracking-wide">
        ⚡ {settings.promoBannerText}
      </div>

      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40 px-4 py-3 sm:px-6 sm:py-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <span className="text-lg sm:text-2xl font-black tracking-tight text-[#4F46E5] flex items-center gap-1">
              <span>⚡</span>
              {settings.businessName}
            </span>
          </a>
          
          <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-wider text-slate-500">
            <a href="#fleet" className="hover:text-[#4F46E5] transition-colors">Catalog</a>
            <a href="#calculator" className="hover:text-[#4F46E5] transition-colors">Cost Estimator</a>
            <a href="#faq" className="hover:text-[#4F46E5] transition-colors">Help FAQ</a>
            <a href="#contact" className="hover:text-[#4F46E5] transition-colors">Get In Touch</a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={"tel:" + settings.phoneNumber}
              className="hidden lg:inline-block text-xs font-semibold text-slate-500 hover:text-[#4F46E5]"
            >
              Call Center
            </a>
            <a
              href={"https://wa.me/" + settings.whatsappNumber.replace(/[^0-9]/g, "")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#4F46E5] hover:bg-indigo-700 text-white px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all active:scale-[0.97] shadow-lg shadow-indigo-600/10 shrink-0"
            >
              Contact Support
            </a>
          </div>
        </div>
      </nav>

      {/* Hero & Side-by-Side Calculator */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-xs text-[#4F46E5] font-semibold">
            <span>✨ Rated 4.9/5 by 1,000+ Travellers</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-[#0F172A] leading-tight tracking-tight">
            {settings.heroHeadline.split(" ").slice(0, 3).join(" ")} <br className="hidden sm:inline" />
            <span className="text-[#4F46E5]">{settings.heroHeadline.split(" ").slice(3).join(" ")}</span>
          </h1>
          <p className="text-slate-600 max-w-lg text-sm sm:text-base leading-relaxed">
            High-converting vehicle rental services based in Guwahati, Assam. Fast digital KYC checking in under 60 seconds. Settle everything on-the-fly.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#fleet"
              className="bg-[#4F46E5] hover:bg-indigo-700 text-white font-bold px-8 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
            >
              Browse Fleet catalog
            </a>
            <a
              href="#calculator"
              className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold px-8 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all active:scale-[0.97]"
            >
              Cost Calculator
            </a>
          </div>
        </div>

        {/* Live Estimator Calculator */}
        <div id="calculator" className="lg:col-span-5 bg-white border border-slate-200 p-8 rounded-2xl shadow-xl space-y-6 relative">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold text-slate-800">Rent Calculator</h3>
            <p className="text-xs text-slate-500 mt-1">Get an instant quote and book directly.</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-1.5">Select Vehicle</label>
              <select
                value={calcVehicleId}
                onChange={(e) => setCalcVehicleId(parseInt(e.target.value))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#4F46E5] transition-colors"
              >
                {vehicles.map((v) => (
                  <option key={v.id} value={v.id}>{v.name} ({v.type})</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-1.5">Rental Type</label>
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  <button
                    onClick={() => { setCalcType("daily"); setCalcDuration(3); }}
                    className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                      calcType === "daily" ? "bg-white text-black shadow-sm" : "text-slate-500"
                    }`}
                  >
                    Daily
                  </button>
                  <button
                    onClick={() => { setCalcType("hourly"); setCalcDuration(6); }}
                    className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                      calcType === "hourly" ? "bg-white text-black shadow-sm" : "text-slate-500"
                    }`}
                  >
                    Hourly
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-1.5">
                  Duration ({calcType === "daily" ? "Days" : "Hours"})
                </label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={calcDuration}
                  onChange={(e) => setCalcDuration(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#4F46E5] transition-colors"
                />
              </div>
            </div>

            {selectedCalcVehicle && (
              <div className="bg-indigo-50 border border-indigo-100/50 p-4 rounded-xl flex justify-between items-center mt-6">
                <div>
                  <span className="text-[10px] text-[#4F46E5] uppercase tracking-wider font-bold block">Estimated Total</span>
                  <span className="text-2xl font-black text-slate-900">₹{calculateEstimate().toLocaleString()}</span>
                </div>
                <button
                  onClick={() => onBookClick(selectedCalcVehicle)}
                  className="bg-[#4F46E5] hover:bg-indigo-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition-all duration-200 active:scale-[0.97]"
                >
                  Book Unit
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Metrics Banner */}
      <section className="bg-white border-t border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { metric: "60s", label: "Instant Digital KYC" },
            { metric: "99%", label: "Handover Success Rate" },
            { metric: "4 Hubs", label: "Guwahati-wide Pickup" },
            { metric: "24/7", label: "Emergency Road Help" }
          ].map((item, idx) => (
            <div key={idx} className="space-y-1">
              <h4 className="text-3xl font-black text-[#4F46E5]">{item.metric}</h4>
              <p className="text-slate-500 text-xs font-semibold">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Fleet Catalog */}
      <section id="fleet" className="py-20 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[#4F46E5] text-xs font-semibold uppercase tracking-wider mb-1">Guwahati Fleet</p>
            <h2 className="text-3xl font-extrabold text-slate-800">Our Curated Fleet Catalog</h2>
          </div>
          
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  activeCategory === cat
                    ? "bg-white text-black shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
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
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-[#4F46E5]/40 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-md"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-50 border-b border-slate-100">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  {vehicle.tag && (
                    <span className="absolute top-4 left-4 bg-[#4F46E5] text-white font-bold text-[9px] uppercase tracking-wider px-3 py-1 rounded-md shadow-md border border-[#4F46E5]">
                      {vehicle.tag}
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-slate-800 group-hover:text-[#4F46E5] transition-colors">
                      {vehicle.name}
                    </h3>
                    <div className="flex items-center gap-1 text-[11px] text-slate-500 bg-slate-50 border border-slate-150 px-2 py-0.5 rounded-md">
                      <IconStar size={10} className="text-amber-500 fill-amber-500" />
                      <span>{vehicle.rating}</span>
                    </div>
                  </div>
                  <p className="text-slate-500 text-xs mb-6">
                    {vehicle.subtitle}
                  </p>

                  <div className="grid grid-cols-3 gap-2 border-t border-b border-slate-100 py-4 my-6 text-[10px] text-slate-500 uppercase font-semibold">
                    <div className="text-center">
                      <p className="text-neutral-400 text-[8px] mb-0.5">Seats</p>
                      <p className="text-slate-700">{vehicle.seats} Cabin</p>
                    </div>
                    <div className="text-center border-l border-r border-slate-100">
                      <p className="text-neutral-400 text-[8px] mb-0.5">Transmission</p>
                      <p className="text-slate-700">{vehicle.transmission.slice(0, 4)}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-neutral-400 text-[8px] mb-0.5">Fuel</p>
                      <p className="text-slate-700">{vehicle.fuel}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <div className="flex justify-between items-end mb-6">
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase block mb-0.5">Daily rate</span>
                    <span className="text-xl font-extrabold text-slate-800">
                      ₹{vehicle.pricePerDay}
                      <span className="text-xs text-slate-400 font-light lowercase">/day</span>
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-slate-400 uppercase block mb-0.5">Hourly rate</span>
                    <span className="text-sm font-semibold text-[#4F46E5]">
                      ₹{vehicle.pricePerHour}
                      <span className="text-xs text-slate-400 font-light lowercase">/hr</span>
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onBookClick(vehicle)}
                  className="w-full bg-[#4F46E5] hover:bg-indigo-700 text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 active:scale-[0.97]"
                >
                  Book Instant
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-28 bg-[#F8FAFC] border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-[#4F46E5] text-xs font-bold uppercase tracking-wider">Features</p>
            <h2 className="text-3xl font-extrabold text-slate-800 leading-tight">Designed For Modern Travelers</h2>
            <p className="text-slate-500 text-sm leading-relaxed max-w-md">
              We eliminate rental friction points. Settle contracts online via simple checkups, bypass paperwork queues, and enjoy pre-inspected fleet units.
            </p>
            
            <div className="space-y-4 pt-4 text-xs text-slate-600">
              {[
                { title: "Digital KYC System", desc: "Digital verification checks Aadhaar details in under 60 seconds." },
                { title: "Sanitized & Detailed Cars", desc: "Every checkout undergoes a strict cleaning checkup process." },
                { title: "24/7 Helpline Support", desc: "Reach us easily on WhatsApp for general questions or emergency help." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-3">
                  <span className="w-1.5 h-1.5 bg-[#4F46E5] rounded-full mt-1.5 shrink-0"></span>
                  <p><span className="text-slate-800 font-bold">{item.title}:</span> {item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-md">
            <img
              src="https://images.unsplash.com/photo-1626245917164-21ed200bcc72?q=80&w=1200&auto=format&fit=crop"
              alt="SaaS Thar"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 max-w-4xl mx-auto px-6">
        <h2 className="text-center font-extrabold text-3xl text-slate-800 mb-12">Frequently Asked Questions</h2>
        
        <div className="space-y-4">
          {[
            { q: "What credentials do I need?", a: "A valid Indian Driving License and an Aadhaar Card. Our system processes these digitally inside 60 seconds during checkout." },
            { q: "Can I transit through other states?", a: "Yes, our vehicles possess national commercial permit papers needed for tourist entry in Meghalaya, Arunachal Pradesh, etc." },
            { q: "What is the policy on fuel storage?", a: "We operate on a fair tank-to-tank match. Settle with the same fuel levels present at checkout." }
          ].map((faq, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200">
              <h4 className="font-bold text-slate-800 mb-2">{faq.q}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <p className="text-[#4F46E5] text-xs font-bold uppercase tracking-wider">Contact</p>
            <h2 className="text-3xl font-extrabold text-slate-800">Support Desk</h2>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Send us details about your dates and vehicle needs, and our base desk will outline a customized plan.
            </p>
            
            <div className="space-y-2 text-xs text-slate-500 pt-6">
              <p><span className="text-slate-800 font-bold">Office Hub:</span> {settings.address}</p>
              <p><span className="text-slate-800 font-bold">Hotline:</span> {settings.phoneNumber}</p>
              <p><span className="text-slate-800 font-bold">Email Desk:</span> {settings.email}</p>
            </div>
          </div>

          <form onSubmit={handleContact} className="bg-slate-50 p-8 rounded-2xl border border-slate-200 space-y-4">
            <div>
              <label className="block text-[10px] text-slate-500 uppercase tracking-wider font-bold mb-1.5">Your Name</label>
              <input
                type="text"
                required
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#4F46E5] transition-colors"
                placeholder="Lord Byron"
              />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] text-slate-500 uppercase tracking-wider font-bold mb-1.5">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#4F46E5] transition-colors"
                  placeholder="+91"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 uppercase tracking-wider font-bold mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#4F46E5] transition-colors"
                  placeholder="name@domain.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] text-slate-500 uppercase tracking-wider font-bold mb-1.5">Message</label>
              <textarea
                rows={4}
                required
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#4F46E5] transition-colors"
                placeholder="Details of your request..."
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#4F46E5] hover:bg-indigo-700 text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 active:scale-[0.97] shadow-lg shadow-indigo-600/10"
            >
              {submitting ? "Transmitting..." : "Send Message"}
            </button>
            {success && (
              <p className="text-indigo-600 text-xs text-center font-bold mt-2">
                Inquiry registered successfully! A dispatcher will call your line soon.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-16 text-center text-xs text-slate-400 font-light">
        <p>&copy; {new Date().getFullYear()} {settings.businessName}. High-Octane Logistics.</p>
        <p className="mt-2 text-[10px] text-slate-500">Guwahati Sector Base // Assam, India</p>
      </footer>
    </div>
  );
}
