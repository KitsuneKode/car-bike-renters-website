import React, { useState } from "react";
import type { Vehicle, SiteSettings } from "../../utils/db";
import {
  IconCar,
  IconBike,
  IconScooter,
  IconStar,
  IconUsers,
  IconGasStation,
  IconSettings,
  IconCalendar,
  IconBrandWhatsapp,
  IconMapPin,
  IconHelpCircle,
  IconRoute,
} from "../TablerIcons";

interface DesignProps {
  vehicles: Vehicle[];
  settings: SiteSettings;
  onBookClick: (vehicle: Vehicle) => void;
  onContactSubmit: (inquiry: { name: string; phone: string; email?: string; message: string }) => void;
}

export default function CyberpunkDesign({ vehicles, settings, onBookClick, onContactSubmit }: DesignProps) {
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
    <div className="bg-black text-white min-h-screen font-space-grotesk overflow-x-hidden selection:bg-[#FF6500] selection:text-black relative">
      {/* Scanline & Grid Effect overlay */}
      <div className="absolute inset-0 pointer-events-none z-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] opacity-20"></div>
      
      {/* Ticker / Promo */}
      <div className="bg-[#FF6500] text-black py-2 overflow-hidden border-b border-[#FF6500]/50 relative z-20">
        <div className="whitespace-nowrap animate-[marquee_25s_linear_infinite] inline-block font-black text-xs uppercase tracking-widest">
          {settings.promoBannerText} &nbsp;&nbsp;&bull;&nbsp;&nbsp; {settings.promoBannerText} &nbsp;&nbsp;&bull;&nbsp;&nbsp; {settings.promoBannerText}
        </div>
      </div>

      {/* Navbar */}
      <nav className="border-b border-[#1A1A1A] bg-black/90 backdrop-blur-md sticky top-0 z-40 px-4 py-3 sm:px-6 sm:py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group shrink-0">
            <span className="text-lg sm:text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-[#FF6500] group-hover:scale-105 transition-transform duration-200">
              {settings.businessName}
            </span>
            <span className="bg-[#FF6500]/10 text-[#FF6500] text-[9px] font-black border border-[#FF6500]/30 px-1.5 py-0.5 rounded tracking-widest uppercase">
              RALLY_v1
            </span>
          </a>
          
          <div className="hidden md:flex items-center gap-8 text-xs font-black uppercase tracking-widest text-neutral-400">
            <a href="#fleet" className="hover:text-[#FF6500] transition-colors duration-150 relative py-1 group">
              FLEET
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF6500] group-hover:w-full transition-all duration-200"></span>
            </a>
            <a href="#why" className="hover:text-[#FF6500] transition-colors duration-150 relative py-1 group">
              SPECS
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF6500] group-hover:w-full transition-all duration-200"></span>
            </a>
            <a href="#faq" className="hover:text-[#FF6500] transition-colors duration-150 relative py-1 group">
              FAQ
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF6500] group-hover:w-full transition-all duration-200"></span>
            </a>
            <a href="#contact" className="hover:text-[#FF6500] transition-colors duration-150 relative py-1 group">
              SIGNAL
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF6500] group-hover:w-full transition-all duration-200"></span>
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={"tel:" + settings.phoneNumber}
              className="hidden lg:flex items-center gap-1.5 border border-[#2A2A2A] hover:border-[#FF6500]/50 px-4 py-2 rounded-lg text-xs font-black tracking-wider transition-all duration-200 active:scale-[0.97]"
            >
              CALL_CENTER
            </a>
            <a
              href={"https://wa.me/" + settings.whatsappNumber.replace(/[^0-9]/g, "")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-[#FF6500] hover:bg-[#FF8C38] text-black px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-lg text-[10px] sm:text-xs font-black uppercase tracking-widest transition-all duration-150 active:scale-[0.97] shadow-[0_0_15px_rgba(255,101,0,0.3)] hover:shadow-[0_0_20px_rgba(255,101,0,0.5)] shrink-0"
            >
              WHATSAPP
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative py-24 lg:py-36 border-b border-[#1A1A1A] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#FF6500]/5 via-transparent to-transparent">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-block border border-[#FF6500]/30 bg-[#FF6500]/5 text-[#FF6500] px-3 py-1 rounded text-xs font-bold uppercase tracking-widest animate-pulse">
              [// RUN_GUWAHATI_ASSAM]
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none uppercase">
              {settings.heroHeadline.split(" ").slice(0, 3).join(" ")}
              <br />
              <span className="text-transparent" style={{ WebkitTextStroke: "2.5px #FFFFFF" }}>
                {settings.heroHeadline.split(" ").slice(3, 5).join(" ")}
              </span>
              <br />
              <span className="text-[#FF6500] tracking-tight relative">
                {settings.heroHeadline.split(" ").slice(5).join(" ") || "OWN TERMS"}
              </span>
            </h1>
            <p className="text-neutral-400 max-w-lg text-sm md:text-base leading-relaxed font-light">
              Premium car & bike rentals across Guwahati, Meghalaya, and Arunachal. Fully digital KYC in 60s. No queues, no warnings, just pure adrenaline.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#fleet"
                className="bg-[#FF6500] text-black font-black px-8 py-3.5 rounded-lg text-xs uppercase tracking-widest transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_0_25px_rgba(255,101,0,0.4)] active:scale-[0.97]"
              >
                INITIALIZE_FLEET
              </a>
              <a
                href="#why"
                className="border border-[#3A3A3A] hover:border-[#FF6500]/50 hover:bg-[#FF6500]/5 text-white font-black px-8 py-3.5 rounded-lg text-xs uppercase tracking-widest transition-all duration-200 active:scale-[0.97]"
              >
                SPECS // DATA
              </a>
            </div>
          </div>
          
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#FF6500]/10 to-transparent blur-2xl rounded-full"></div>
            <div className="relative border border-[#2A2A2A] bg-black/60 backdrop-blur-sm p-6 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)]">
              <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-4 mb-4">
                <span className="text-xs uppercase tracking-widest text-[#FF6500] font-black">[ TELEMETRY_SYS ]</span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
              </div>
              <div className="space-y-3 font-mono text-[11px] text-neutral-400">
                <div className="flex justify-between border-b border-[#141414] py-1">
                  <span>HUB_SECTOR:</span>
                  <span className="text-white font-bold">GUWAHATI_ASSAM</span>
                </div>
                <div className="flex justify-between border-b border-[#141414] py-1">
                  <span>ONLINE_FLEET:</span>
                  <span className="text-white font-bold">{vehicles.length} ACTIVE_UNITS</span>
                </div>
                <div className="flex justify-between border-b border-[#141414] py-1">
                  <span>KYC_VERIFICATION:</span>
                  <span className="text-emerald-500 font-bold">READY (DIGITAL)</span>
                </div>
                <div className="flex justify-between border-b border-[#141414] py-1">
                  <span>SYSTEM_STATUS:</span>
                  <span className="text-[#FF6500] font-bold">100% OPERATIONAL</span>
                </div>
              </div>
              <div className="mt-6 flex justify-center">
                <div className="h-1 bg-[#1A1A1A] w-full rounded overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#FF6500] to-orange-400 w-3/4 animate-[pulse_1.5s_infinite]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Catalog */}
      <section id="fleet" className="py-20 lg:py-28 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[#FF6500] text-xs font-black uppercase tracking-[0.25em] mb-2">[ CATALOG_LOADED ]</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase">SELECT MACHINE</h2>
          </div>
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all duration-150 active:scale-[0.96] border ${
                  activeCategory === cat
                    ? "bg-[#FF6500] text-black border-[#FF6500]"
                    : "bg-transparent text-neutral-400 border-[#2A2A2A] hover:border-neutral-700 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVehicles.map((vehicle, index) => (
            <div
              key={vehicle.id}
              style={{ animationDelay: `${index * 50}ms` }}
              className="border border-[#1A1A1A] bg-[#0A0A0A] rounded-2xl overflow-hidden hover:border-[#FF6500]/50 transition-all duration-300 flex flex-col group relative"
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900 border-b border-[#1A1A1A]">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                {vehicle.tag && (
                  <span className="absolute top-4 left-4 bg-[#FF6500] text-black font-black text-[9px] uppercase tracking-widest px-2.5 py-1 rounded border border-[#FF6500] shadow-[0_0_10px_rgba(255,101,0,0.4)]">
                    {vehicle.tag}
                  </span>
                )}
                
                {/* Category Spec Badge */}
                <span className="absolute bottom-4 left-4 bg-black/60 border border-white/10 text-white font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded">
                  {vehicle.category}
                </span>
              </div>

              {/* Info Area */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-xl font-black uppercase tracking-tight text-white group-hover:text-[#FF6500] transition-colors duration-150">
                        {vehicle.name}
                      </h3>
                      <p className="text-neutral-500 text-xs mt-0.5 lowercase tracking-wider">
                        {vehicle.subtitle}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 bg-[#141414] border border-[#2A2A2A] px-2 py-0.5 rounded">
                      <IconStar size={12} className="text-[#FF6500]" />
                      <span className="text-[10px] font-bold text-white">{vehicle.rating}</span>
                    </div>
                  </div>

                  {/* Specs List */}
                  <div className="grid grid-cols-2 gap-y-2 gap-x-4 my-6 font-mono text-[10px] text-neutral-400 border-t border-b border-[#141414] py-4">
                    <div className="flex items-center gap-1.5">
                      <IconUsers size={12} className="text-[#FF6500]/60" />
                      <span>{vehicle.seats} SEATER</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <IconGasStation size={12} className="text-[#FF6500]/60" />
                      <span className="uppercase">{vehicle.fuel}</span>
                    </div>
                    <div className="flex items-center gap-1.5 col-span-2">
                      <IconSettings size={12} className="text-[#FF6500]/60" />
                      <span className="uppercase">{vehicle.transmission} TRANSMISSION</span>
                    </div>
                  </div>
                </div>

                {/* Price & CTA */}
                <div>
                  <div className="flex items-end justify-between mb-4">
                    <div>
                      <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Daily rate</p>
                      <h4 className="text-2xl font-black text-white">
                        ₹{vehicle.pricePerDay}
                        <span className="text-xs font-normal text-neutral-500">/day</span>
                      </h4>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Hourly rate</p>
                      <h4 className="text-lg font-black text-[#FF6500]">
                        ₹{vehicle.pricePerHour}
                        <span className="text-xs font-normal text-neutral-500">/hr</span>
                      </h4>
                    </div>
                  </div>

                  <button
                    onClick={() => onBookClick(vehicle)}
                    className="w-full flex items-center justify-center gap-2 bg-[#FF6500] hover:bg-[#FF8C38] text-black font-black py-3 rounded-lg text-xs uppercase tracking-widest transition-all duration-150 active:scale-[0.97] group-hover:shadow-[0_0_15px_rgba(255,101,0,0.3)]"
                  >
                    <span>SECURE_RENTAL</span>
                    <span>&rarr;</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Section */}
      <section id="why" className="py-20 lg:py-28 bg-[#080808] border-t border-b border-[#1A1A1A] relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#FF6500] text-xs font-black uppercase tracking-[0.25em] mb-4">// ADVANTAGES_DIAGNOSTIC</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-tight">
              TRANSPARENT.<br />
              CLEANSED.<br />
              <span className="text-transparent" style={{ WebkitTextStroke: "2px #FFFFFF" }}>NORTHEAST READY.</span>
            </h2>
            <p className="text-neutral-400 mt-6 max-w-md text-sm md:text-base leading-relaxed">
              No hidden parameters in execution. Full transparency on rental contracts. Custom setups configured for Meghalaya (Shillong), Arunachal (Tawang), and Assam.
            </p>
          </div>
          
          <div className="space-y-4">
            {[
              {
                title: "Transparent Rates",
                desc: "No hidden fuel indices or overnight additions. Exact estimates calculated upfront.",
              },
              {
                title: "60-Second KYC Scan",
                desc: "Aadhaar and driver license validated instantly. Tap in, lock down, drive out.",
              },
              {
                title: "Pre-Inspected Units",
                desc: "Deep clean sanitization, electronic systems checks, and tire pressure verified before checkout.",
              },
              {
                title: "Northeast Road Kits",
                desc: "Custom bike racks, luggage straps, and route guides pre-loaded for high mountain passes.",
              },
            ].map((adv, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 p-5 bg-black border border-[#1C1C1C] rounded-xl hover:border-[#FF6500]/30 transition-colors duration-150"
              >
                <div className="w-1.5 h-1.5 mt-2 rounded-full bg-[#FF6500] shrink-0" />
                <div>
                  <h4 className="text-white font-bold text-sm uppercase tracking-tight">{adv.title}</h4>
                  <p className="text-neutral-500 text-xs mt-1 leading-relaxed">{adv.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 lg:py-28 max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-[#FF6500] text-xs font-black uppercase tracking-[0.25em] mb-2">[ INTERRUPT_HANDLERS ]</p>
          <h2 className="text-4xl font-black uppercase tracking-tighter">COMMON INQUIRIES</h2>
        </div>

        <div className="space-y-4">
          {[
            {
              q: "What credentials do I need for vehicle extraction?",
              a: "You need a valid Indian Driving License (DL) for the vehicle class (Cars/Bikes) and an Aadhaar Card. The name on both documents must match exactly.",
            },
            {
              q: "Can I take the units outside Assam territory?",
              a: "Yes! All our rental vehicles have valid permits for all Northeastern states including Meghalaya, Arunachal Pradesh, Nagaland, and Manipur.",
            },
            {
              q: "What is the policy on fuel storage levels?",
              a: "We deliver the vehicle with enough fuel to reach the nearest pump (usually 1/4 tank or more). You should return the vehicle with the equivalent fuel level.",
            },
            {
              q: "What happens in case of hardware malfunction or accidents?",
              a: "We offer 24/7 roadside assistance numbers. In case of malfunctions, contact our support signal immediately. Do not attempt manual repairs without validation.",
            },
          ].map((faq, idx) => (
            <div key={idx} className="border border-[#1A1A1A] bg-[#0A0A0A] p-6 rounded-xl hover:border-neutral-800 transition-colors duration-150">
              <h4 className="text-white font-black text-sm uppercase tracking-tight mb-2">Q: {faq.q}</h4>
              <p className="text-neutral-400 text-xs leading-relaxed font-light">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Signal / Contact */}
      <section id="contact" className="py-20 lg:py-28 border-t border-[#1A1A1A] bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-[#FF6500] text-xs font-black uppercase tracking-[0.25em] mb-4">// OUTGOING_SIGNAL</p>
            <h2 className="text-4xl font-black uppercase tracking-tighter">BROADCAST SIGNAL</h2>
            <p className="text-neutral-400 mt-4 text-xs max-w-sm leading-relaxed">
              Have questions about booking specific specs, customized route plans, or commercial corporate contracts? Ping us directly, our terminals respond immediately.
            </p>
            <div className="mt-8 space-y-3 text-xs font-mono text-neutral-400">
              <p className="flex items-center gap-2">
                <span className="text-[#FF6500]">[ADDR]</span> {settings.address}
              </p>
              <p className="flex items-center gap-2">
                <span className="text-[#FF6500]">[TEL]</span> {settings.phoneNumber}
              </p>
              <p className="flex items-center gap-2">
                <span className="text-[#FF6500]">[MAIL]</span> {settings.email}
              </p>
            </div>
          </div>

          <form onSubmit={handleContact} className="bg-black border border-[#1C1C1C] p-8 rounded-2xl space-y-4">
            <h3 className="text-lg font-black uppercase tracking-wider text-white border-b border-[#141414] pb-3 mb-4">[ INPUT_SIGNAL_FORM ]</h3>
            <div>
              <label className="block text-[10px] text-neutral-500 uppercase tracking-widest font-black mb-1.5">NAME (REQUIRED)</label>
              <input
                type="text"
                required
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                className="w-full bg-[#0A0A0A] border border-[#2A2A2A] rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-[#FF6500] transition-colors"
                placeholder="YOUR NAME"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] text-neutral-500 uppercase tracking-widest font-black mb-1.5">PHONE (REQUIRED)</label>
                <input
                  type="tel"
                  required
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-[#2A2A2A] rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-[#FF6500] transition-colors"
                  placeholder="+91"
                />
              </div>
              <div>
                <label className="block text-[10px] text-neutral-500 uppercase tracking-widest font-black mb-1.5">EMAIL (OPTIONAL)</label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-[#2A2A2A] rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-[#FF6500] transition-colors"
                  placeholder="EMAIL@DOMAIN.COM"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] text-neutral-500 uppercase tracking-widest font-black mb-1.5">MESSAGE (REQUIRED)</label>
              <textarea
                rows={4}
                required
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                className="w-full bg-[#0A0A0A] border border-[#2A2A2A] rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-[#FF6500] transition-colors"
                placeholder="TYPE TRANSMISSION..."
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#FF6500] hover:bg-[#FF8C38] disabled:bg-neutral-800 text-black font-black py-3.5 rounded-lg text-xs uppercase tracking-widest transition-all duration-150 active:scale-[0.97] hover:shadow-[0_0_20px_rgba(255,101,0,0.3)]"
            >
              {submitting ? "BROADCASTING..." : "SEND SIGNAL"}
            </button>
            {success && (
              <p className="text-emerald-500 text-xs font-mono text-center mt-2">
                [SUCCESS] Transmission delivered and logged!
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-[#1A1A1A] py-12 text-center text-xs text-neutral-500">
        <p className="uppercase tracking-widest font-bold">
          &copy; {new Date().getFullYear()} {settings.businessName} SYSTEM OPERATOR. ALL CHANNELS ENCRYPTED.
        </p>
        <p className="mt-2 text-neutral-700 font-mono">
          SECTOR: GUWAHATI // COORD: 26.1445&deg; N, 91.7362&deg; E
        </p>
      </footer>
    </div>
  );
}
