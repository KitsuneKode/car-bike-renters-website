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

export default function LuxuryDesign({ vehicles, settings, onBookClick, onContactSubmit }: DesignProps) {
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
    <div className="bg-[#121212] text-[#F3EFE0] min-h-screen font-outfit overflow-x-hidden selection:bg-[#D4AF37] selection:text-[#121212] relative">
      {/* Subtle Warm Background Glow */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Top Banner */}
      <div className="border-b border-[#2C2A20] py-2.5 text-center text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold bg-[#0C0B08]">
        {settings.promoBannerText}
      </div>

      {/* Navbar */}
      <nav className="border-b border-[#2C2A20] bg-[#121212]/95 backdrop-blur-md sticky top-0 z-40 px-4 py-3 sm:px-8 sm:py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="flex flex-col shrink-0">
            <span className="text-base sm:text-xl font-young-serif font-normal tracking-wide text-white">
              {settings.businessName.split(" ").map(w => w.charAt(0) + w.slice(1).toLowerCase()).join(" ")}
            </span>
            <span className="text-[8px] tracking-[0.3em] uppercase text-[#D4AF37] -mt-0.5">
              The Collection
            </span>
          </a>
          
          <div className="hidden md:flex items-center gap-10 text-[10px] uppercase tracking-[0.2em] text-[#A69C86] font-light">
            <a href="#fleet" className="hover:text-white transition-colors duration-200">The Fleet</a>
            <a href="#about" className="hover:text-white transition-colors duration-200">Our Heritage</a>
            <a href="#faq" className="hover:text-white transition-colors duration-200">Concierge FAQ</a>
            <a href="#contact" className="hover:text-white transition-colors duration-200">Inquire</a>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href={"tel:" + settings.phoneNumber}
              className="hidden lg:inline-block text-[10px] uppercase tracking-[0.15em] hover:text-[#D4AF37] transition-colors"
            >
              Support
            </a>
            <a
              href={"https://wa.me/" + settings.whatsappNumber.replace(/[^0-9]/g, "")}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all duration-300 px-3.5 py-2 sm:px-6 sm:py-2.5 rounded-none text-[9px] sm:text-[10px] uppercase tracking-[0.2em] active:scale-[0.97] shrink-0"
            >
              Book Concierge
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative py-28 lg:py-40 border-b border-[#2C2A20]">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
              // Premium Transport Services &bull; Guwahati
            </div>
            <h1 className="text-5xl md:text-7xl font-young-serif font-light text-white leading-tight tracking-wide">
              {settings.heroHeadline.split(" ").map(w => w.charAt(0) + w.slice(1).toLowerCase()).join(" ")}
            </h1>
            <p className="text-[#A69C86] max-w-xl text-sm md:text-base font-light leading-relaxed">
              Experience the breathtaking routes of the Northeast in absolute sophistication. From pristine SUVs for rugged hills to class-defining cruisers, we provide the ultimate transport experience.
            </p>
            <div className="flex items-center gap-6 pt-4">
              <a
                href="#fleet"
                className="bg-[#D4AF37] hover:bg-[#E5C050] text-black font-semibold px-9 py-4 text-[10px] uppercase tracking-[0.25em] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                Browse Collection
              </a>
              <a
                href="#about"
                className="text-white hover:text-[#D4AF37] border-b border-white hover:border-[#D4AF37] pb-1 text-[10px] uppercase tracking-[0.25em] transition-all duration-200"
              >
                Our Heritage
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 hidden lg:block">
            <div className="relative border border-[#2C2A20] p-3 aspect-[4/5] bg-[#0E0E0E]">
              <div className="w-full h-full border border-[#2C2A20] relative overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1200&auto=format&fit=crop"
                  alt="Luxury SUV"
                  className="w-full h-full object-cover opacity-80 filter grayscale group-hover:scale-105 group-hover:grayscale-0 transition-all duration-[1.5s]"
                />
                <div className="absolute bottom-6 left-6 right-6 p-6 bg-[#121212]/90 backdrop-blur border border-[#2C2A20] text-center">
                  <h4 className="font-young-serif text-lg text-white font-normal">Fortuner Legender</h4>
                  <p className="text-[#D4AF37] text-[10px] tracking-[0.2em] uppercase mt-1">Starting from ₹5,500/Day</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Catalog */}
      <section id="fleet" className="py-24 lg:py-32 max-w-7xl mx-auto px-8">
        <div className="text-center space-y-4 mb-16">
          <p className="text-[#D4AF37] text-[10px] uppercase tracking-[0.3em] font-semibold">The Collection</p>
          <h2 className="text-4xl md:text-5xl font-young-serif text-white font-light">Explore Our Selected Fleet</h2>
          <div className="w-16 h-[1px] bg-[#D4AF37] mx-auto mt-4"></div>
          
          {/* Category Filter */}
          <div className="flex justify-center gap-8 pt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`pb-1 text-[11px] uppercase tracking-[0.2em] transition-all duration-200 ${
                  activeCategory === cat
                    ? "text-[#D4AF37] border-b border-[#D4AF37]"
                    : "text-[#A69C86] border-b border-transparent hover:text-white"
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
              className="border border-[#2C2A20] bg-[#171717] hover:border-[#D4AF37]/50 transition-all duration-500 group flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[3/2] overflow-hidden bg-neutral-900 filter grayscale-[20%] group-hover:grayscale-0 transition-all duration-500">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  {vehicle.tag && (
                    <span className="absolute top-4 left-4 border border-[#D4AF37] text-[#D4AF37] font-semibold text-[8px] uppercase tracking-[0.2em] bg-black/80 px-3 py-1">
                      {vehicle.tag}
                    </span>
                  )}
                </div>

                <div className="p-8">
                  <div className="flex items-baseline justify-between mb-2">
                    <h3 className="text-xl font-young-serif text-white font-normal group-hover:text-[#D4AF37] transition-colors">
                      {vehicle.name}
                    </h3>
                    <div className="flex items-center gap-1 text-[10px] text-[#A69C86]">
                      <IconStar size={10} className="text-[#D4AF37]" />
                      <span>{vehicle.rating} ({vehicle.reviews})</span>
                    </div>
                  </div>
                  <p className="text-[#A69C86] text-xs font-light tracking-wide italic mb-6">
                    {vehicle.subtitle}
                  </p>

                  <div className="grid grid-cols-3 gap-4 border-t border-b border-[#2C2A20] py-4 my-6 text-[10px] uppercase tracking-[0.15em] text-[#A69C86]">
                    <div className="text-center">
                      <p className="text-[8px] text-neutral-500 font-light mb-1">Seats</p>
                      <p className="text-white font-medium">{vehicle.seats} Cabin</p>
                    </div>
                    <div className="text-center border-l border-r border-[#2C2A20]">
                      <p className="text-[8px] text-neutral-500 font-light mb-1">Drive</p>
                      <p className="text-white font-medium">{vehicle.transmission.slice(0, 4)}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[8px] text-neutral-500 font-light mb-1">Propulsion</p>
                      <p className="text-white font-medium">{vehicle.fuel}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-8 pb-8 pt-2">
                <div className="flex items-end justify-between mb-6">
                  <div>
                    <span className="text-[8px] text-neutral-500 uppercase tracking-widest block mb-1">Daily Rental</span>
                    <span className="text-2xl font-young-serif text-white font-light">
                      ₹{vehicle.pricePerDay}
                      <span className="text-[10px] font-outfit text-neutral-500 lowercase tracking-normal">/day</span>
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[8px] text-neutral-500 uppercase tracking-widest block mb-1">Hourly rate</span>
                    <span className="text-base text-[#D4AF37] font-semibold">
                      ₹{vehicle.pricePerHour}
                      <span className="text-[10px] font-outfit text-neutral-500 lowercase tracking-normal">/hr</span>
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onBookClick(vehicle)}
                  className="w-full border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all duration-300 py-3 text-[10px] uppercase tracking-[0.25em] font-semibold active:scale-[0.98]"
                >
                  Secure Reservation
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Heritage / Info */}
      <section id="about" className="py-24 lg:py-32 bg-[#0D0D0D] border-t border-b border-[#2C2A20]">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <p className="text-[#D4AF37] text-[10px] uppercase tracking-[0.3em] font-semibold">The Standard</p>
            <h2 className="text-4xl font-young-serif text-white font-light leading-tight">Unparalleled Attention to Detail</h2>
            <p className="text-[#A69C86] text-sm font-light leading-relaxed">
              We operate with a philosophy centered around visual purity and pristine mechanics. Every return is followed by an extensive inspection and restoration process, ensuring your driving comfort is never compromised.
            </p>
            <div className="space-y-4 pt-4">
              {[
                { title: "Premium Sanitization", desc: "Before every handover, vehicles undergo a detailed detailing checklist." },
                { title: "Bespoke Delivery Options", desc: "Get your vehicle delivered to the airport gates, GS Road hotels, or city hubs." },
                { title: "Hassle-Free Approvals", desc: "No complex stacks of paper. Digital Aadhaar checks get you moving immediately." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <span className="text-[#D4AF37] font-bold text-sm">0{idx + 1}.</span>
                  <div>
                    <h4 className="text-white text-xs uppercase tracking-wider font-semibold">{item.title}</h4>
                    <p className="text-[#A69C86] text-xs font-light mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative border border-[#2C2A20] p-4 bg-[#121212]">
            <div className="aspect-[4/3] overflow-hidden border border-[#2C2A20]">
              <img
                src="https://images.unsplash.com/photo-1626245917164-21ed200bcc72?q=80&w=1200&auto=format&fit=crop"
                alt="Luxury Thar"
                className="w-full h-full object-cover opacity-70 filter grayscale"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 lg:py-32 max-w-4xl mx-auto px-8">
        <div className="text-center space-y-4 mb-16">
          <p className="text-[#D4AF37] text-[10px] uppercase tracking-[0.3em] font-semibold">Concierge Desk</p>
          <h2 className="text-3xl font-young-serif text-white font-light">Frequently Asked Questions</h2>
          <div className="w-10 h-[1px] bg-[#D4AF37] mx-auto mt-2"></div>
        </div>

        <div className="space-y-8">
          {[
            {
              q: "What documentation does the Concierge require?",
              a: "We require a government-issued Driving License and Aadhaar Card. The credentials are check digitally via secure verification, taking less than a minute.",
            },
            {
              q: "Can I extend my journey outside of Assam?",
              a: "Certainly. Our vehicles have national commercial permits allowing transit through Meghalaya, Arunachal Pradesh, and other states of the Northeast.",
            },
            {
              q: "How is the fuel level managed?",
              a: "We operate on a fair tank-to-tank exchange policy. The vehicle will have ample fuel for checkout, and we expect it returned at the same levels.",
            },
          ].map((faq, idx) => (
            <div key={idx} className="border-b border-[#2C2A20] pb-6 space-y-2">
              <h4 className="text-white font-young-serif text-lg font-light">
                {faq.q}
              </h4>
              <p className="text-[#A69C86] text-xs font-light leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Inquire Form */}
      <section id="contact" className="py-24 lg:py-32 border-t border-[#2C2A20] bg-[#0E0E0E]">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-6">
            <p className="text-[#D4AF37] text-[10px] uppercase tracking-[0.3em] font-semibold">Inquiries</p>
            <h2 className="text-4xl font-young-serif text-white font-light">Arrange Your Excursion</h2>
            <p className="text-[#A69C86] text-xs leading-relaxed max-w-sm font-light">
              Send us details about your travel dates and vehicle selection, and our concierge team will outline a customized plan and quote.
            </p>
            <div className="pt-8 space-y-2 text-[11px] uppercase tracking-[0.15em] text-[#A69C86]">
              <p><span className="text-[#D4AF37]">Mailing:</span> {settings.email}</p>
              <p><span className="text-[#D4AF37]">Hotline:</span> {settings.phoneNumber}</p>
              <p><span className="text-[#D4AF37]">Salon:</span> {settings.address}</p>
            </div>
          </div>

          <form onSubmit={handleContact} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-[8px] uppercase tracking-[0.25em] text-[#A69C86]">Your Name</label>
              <input
                type="text"
                required
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                className="w-full bg-[#171717] border-b border-[#2C2A20] focus:border-[#D4AF37] focus:outline-none py-3 text-xs text-white transition-colors"
                placeholder="Lord Byron"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-[8px] uppercase tracking-[0.25em] text-[#A69C86]">Telephone</label>
                <input
                  type="tel"
                  required
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  className="w-full bg-[#171717] border-b border-[#2C2A20] focus:border-[#D4AF37] focus:outline-none py-3 text-xs text-white transition-colors"
                  placeholder="+91"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[8px] uppercase tracking-[0.25em] text-[#A69C86]">Email Address</label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full bg-[#171717] border-b border-[#2C2A20] focus:border-[#D4AF37] focus:outline-none py-3 text-xs text-white transition-colors"
                  placeholder="byron@domain.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-[8px] uppercase tracking-[0.25em] text-[#A69C86]">Your Message</label>
              <textarea
                rows={4}
                required
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                className="w-full bg-[#171717] border-b border-[#2C2A20] focus:border-[#D4AF37] focus:outline-none py-3 text-xs text-white transition-colors"
                placeholder="Specify dates, hubs or additional features..."
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#D4AF37] hover:bg-[#E5C050] disabled:bg-neutral-800 text-black py-4 text-[10px] uppercase tracking-[0.25em] font-semibold transition-all duration-300 active:scale-[0.98]"
            >
              {submitting ? "Transmitting..." : "Send Request"}
            </button>
            {success && (
              <p className="text-[#D4AF37] text-xs text-center font-light italic mt-2">
                Inquiry registered successfully. A client representative will call you soon.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-[#2C2A20] py-16 text-center text-[10px] text-[#A69C86] tracking-[0.2em] uppercase font-light">
        <p>&copy; {new Date().getFullYear()} {settings.businessName} Atelier. All Rights Reserved.</p>
        <p className="mt-2 text-neutral-600 text-[8px] tracking-[0.3em]">Assam &bull; Meghalaya &bull; Arunachal</p>
      </footer>
    </div>
  );
}
