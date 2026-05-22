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

export default function BrahmaputraSandsDesign({ vehicles, settings, onBookClick, onContactSubmit }: DesignProps) {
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
    <div className="bg-[#FDF6E3] text-[#2A1810] min-h-screen font-barlow overflow-x-hidden selection:bg-[#C75B39] selection:text-[#FDF6E3] relative">
      {/* Topographic background pattern */}
      <div className="fixed inset-0 opacity-[0.04] pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23C75B39' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`
      }} />

      {/* Promo Banner */}
      <div className="bg-[#1A3A5C] py-2.5 text-center text-[10px] uppercase tracking-[0.25em] text-[#E6D5B8] font-barlow font-semibold">
        {settings.promoBannerText}
      </div>

      {/* Navbar */}
      <nav className="bg-[#FDF6E3]/95 backdrop-blur-md sticky top-0 z-40 border-b border-[#C75B39]/20 px-8 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="flex flex-col">
            <span className="text-3xl font-bebas-neue tracking-wider text-[#1A3A5C]">
              {settings.businessName}
            </span>
            <span className="text-[9px] tracking-[0.3em] uppercase text-[#C75B39] font-barlow font-semibold -mt-1">
              River Delta Rentals
            </span>
          </a>
          
          <div className="hidden md:flex items-center gap-10 text-[11px] uppercase tracking-[0.15em] text-[#5A4A3A] font-barlow font-semibold">
            <a href="#fleet" className="hover:text-[#C75B39] transition-colors duration-200">Fleet</a>
            <a href="#about" className="hover:text-[#C75B39] transition-colors duration-200">Routes</a>
            <a href="#faq" className="hover:text-[#C75B39] transition-colors duration-200">FAQ</a>
            <a href="#contact" className="hover:text-[#C75B39] transition-colors duration-200">Contact</a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${settings.phoneNumber}`}
              className="hidden lg:inline-block text-[10px] uppercase tracking-[0.15em] text-[#5A4A3A] hover:text-[#C75B39] transition-colors font-barlow font-semibold"
            >
              {settings.phoneNumber}
            </a>
            <a
              href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C75B39] hover:bg-[#A04020] text-[#FDF6E3] transition-all duration-300 px-6 py-2.5 text-[10px] uppercase tracking-[0.2em] font-barlow font-bold active:scale-[0.97]"
            >
              Book Now
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative py-24 lg:py-36 border-b border-[#C75B39]/20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="max-w-4xl space-y-8">
            <span className="inline-block text-[10px] uppercase tracking-[0.3em] text-[#C75B39] font-barlow font-semibold border border-[#C75B39]/30 px-3 py-1">
              Guwahati, Assam
            </span>
            <h1 className="text-6xl md:text-8xl font-bebas-neue text-[#1A3A5C] leading-[0.95] tracking-wide">
              {settings.heroHeadline}
            </h1>
            <p className="text-[#5A4A3A] max-w-2xl text-lg md:text-xl font-barlow font-medium leading-relaxed">
              From the golden sands of the Brahmaputra to the terracotta cliffs of Cherrapunji, 
              our fleet carries you across landscapes that shift like the river itself.
            </p>
            <div className="flex items-center gap-6 pt-4">
              <a
                href="#fleet"
                className="bg-[#1A3A5C] hover:bg-[#0F2440] text-[#FDF6E3] font-barlow font-bold px-9 py-4 text-[11px] uppercase tracking-[0.2em] transition-all duration-300 hover:scale-[1.02] active:scale-[0.97]"
              >
                View Fleet
              </a>
              <a
                href="#about"
                className="text-[#1A3A5C] hover:text-[#C75B39] border-b-2 border-[#1A3A5C] hover:border-[#C75B39] pb-1 text-[11px] uppercase tracking-[0.2em] font-barlow font-bold transition-all duration-200"
              >
                Explore Routes
              </a>
            </div>
          </div>
        </div>

        {/* Decorative wave */}
        <div className="absolute bottom-0 left-0 right-0 h-16 overflow-hidden">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute bottom-0 w-full h-full">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" fill="#C75B39" fillOpacity="0.1"></path>
            <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" fill="#1A3A5C" fillOpacity="0.05"></path>
          </svg>
        </div>
      </section>

      {/* Fleet Catalog */}
      <section id="fleet" className="py-24 lg:py-32 max-w-7xl mx-auto px-8">
        <div className="text-center space-y-4 mb-16">
          <p className="text-[#C75B39] text-[10px] uppercase tracking-[0.3em] font-barlow font-semibold">The Arsenal</p>
          <h2 className="text-5xl md:text-6xl font-bebas-neue text-[#1A3A5C]">Fleet</h2>
          <div className="w-16 h-1 bg-[#C75B39] mx-auto mt-4" />
          
          {/* Category Filter */}
          <div className="flex justify-center gap-4 pt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 text-[11px] uppercase tracking-[0.15em] transition-all duration-200 font-barlow font-bold ${
                  activeCategory === cat
                    ? "bg-[#1A3A5C] text-[#FDF6E3]"
                    : "bg-transparent text-[#5A4A3A] border border-[#C75B39]/30 hover:border-[#C75B39]"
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
              className="border border-[#C75B39]/20 bg-white hover:border-[#C75B39] transition-all duration-500 group flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[3/2] overflow-hidden bg-neutral-100">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  {vehicle.tag && (
                    <span className="absolute top-4 left-4 bg-[#C75B39] text-[#FDF6E3] font-barlow font-bold text-[9px] uppercase tracking-[0.15em] px-3 py-1">
                      {vehicle.tag}
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-baseline justify-between mb-2">
                    <h3 className="text-2xl font-bebas-neue text-[#1A3A5C] tracking-wide group-hover:text-[#C75B39] transition-colors">
                      {vehicle.name}
                    </h3>
                    <div className="flex items-center gap-1 text-[10px] text-[#5A4A3A] font-barlow font-semibold">
                      <IconStar size={10} className="text-[#C75B39]" />
                      <span>{vehicle.rating}</span>
                    </div>
                  </div>
                  <p className="text-[#5A4A3A] text-sm font-barlow font-medium mb-6">
                    {vehicle.subtitle}
                  </p>

                  <div className="flex gap-6 border-t border-[#C75B39]/20 py-4 text-[10px] uppercase tracking-[0.1em] text-[#5A4A3A] font-barlow font-semibold">
                    <div>
                      <span className="text-[#C75B39]">{vehicle.seats}</span> Seats
                    </div>
                    <div>
                      <span className="text-[#C75B39]">{vehicle.transmission}</span>
                    </div>
                    <div>
                      <span className="text-[#C75B39]">{vehicle.fuel}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <div className="flex items-end justify-between mb-4">
                  <div>
                    <span className="text-[9px] text-[#5A4A3A] uppercase tracking-widest block mb-1 font-barlow font-semibold">Per Day</span>
                    <span className="text-3xl font-bebas-neue text-[#1A3A5C]">
                      ₹{vehicle.pricePerDay}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-[#5A4A3A] uppercase tracking-widest block mb-1 font-barlow font-semibold">Per Hour</span>
                    <span className="text-lg font-barlow font-bold text-[#C75B39]">
                      ₹{vehicle.pricePerHour}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onBookClick(vehicle)}
                  className="w-full bg-[#1A3A5C] hover:bg-[#0F2440] text-[#FDF6E3] transition-all duration-300 py-3 text-[11px] uppercase tracking-[0.2em] font-barlow font-bold active:scale-[0.97]"
                >
                  Book This Ride
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Routes / Info */}
      <section id="about" className="py-24 lg:py-32 bg-[#1A3A5C] border-t border-b border-[#C75B39]/20">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="inline-block text-[10px] uppercase tracking-[0.3em] text-[#C75B39] font-barlow font-semibold border border-[#C75B39]/30 px-3 py-1">
              Routes
            </span>
            <h2 className="text-5xl md:text-6xl font-bebas-neue text-[#E6D5B8] leading-[0.95]">Follow the River</h2>
            <p className="text-[#A0B4C4] text-lg font-barlow font-medium leading-relaxed">
              The Brahmaputra has carved paths through the Northeast for millennia. 
              Our recommended routes follow its wisdom.
            </p>
            <div className="space-y-4 pt-4">
              {[
                { title: "Guwahati to Shillong", desc: "150km of ascending beauty through pine forests and living root bridges." },
                { title: "Kaziranga Loop", desc: "200km safari circuit through grasslands teeming with wildlife." },
                { title: "Tawang Expedition", desc: "500km high-altitude pilgrimage to the roof of Assam." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 border-l-2 border-[#C75B39] pl-4">
                  <div>
                    <h4 className="text-[#E6D5B8] text-lg font-bebas-neue tracking-wide">{item.title}</h4>
                    <p className="text-[#A0B4C4] text-sm font-barlow font-medium mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden border-4 border-[#E6D5B8]/20">
              <img
                src="https://images.unsplash.com/photo-1626245917164-21ed200bcc72?q=80&w=1200&auto=format&fit=crop"
                alt="Brahmaputra Route"
                className="w-full h-full object-cover opacity-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 lg:py-32 max-w-4xl mx-auto px-8">
        <div className="text-center space-y-4 mb-16">
          <p className="text-[#C75B39] text-[10px] uppercase tracking-[0.3em] font-barlow font-semibold">Questions</p>
          <h2 className="text-5xl font-bebas-neue text-[#1A3A5C]">FAQ</h2>
          <div className="w-16 h-1 bg-[#C75B39] mx-auto mt-2" />
        </div>

        <div className="space-y-6">
          {[
            {
              q: "Do I need special permits for Arunachal Pradesh?",
              a: "Yes, Arunachal Pradesh requires an Inner Line Permit (ILP) for Indian tourists. We assist with the digital application process.",
            },
            {
              q: "What is the best season to visit?",
              a: "October to April offers the clearest skies and driest roads. The monsoon season (June-September) is dramatic but challenging.",
            },
            {
              q: "Are the vehicles suitable for mountain roads?",
              a: "Absolutely. Our SUVs and adventure bikes are specifically chosen for the steep, winding roads of the Northeastern hills.",
            },
          ].map((faq, idx) => (
            <div key={idx} className="border-b border-[#C75B39]/20 pb-6 space-y-2">
              <h4 className="text-[#1A3A5C] font-bebas-neue text-2xl tracking-wide">
                {faq.q}
              </h4>
              <p className="text-[#5A4A3A] text-base font-barlow font-medium leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 lg:py-32 border-t border-[#C75B39]/20 bg-[#FDF6E3]">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-6">
            <span className="inline-block text-[10px] uppercase tracking-[0.3em] text-[#C75B39] font-barlow font-semibold border border-[#C75B39]/30 px-3 py-1">
              Contact
            </span>
            <h2 className="text-5xl font-bebas-neue text-[#1A3A5C]">Get in Touch</h2>
            <p className="text-[#5A4A3A] text-base font-barlow font-medium leading-relaxed max-w-sm">
              Ready to explore? Drop us a message and we will craft your perfect Northeast itinerary.
            </p>
            <div className="pt-8 space-y-3 text-sm uppercase tracking-[0.1em] text-[#5A4A3A] font-barlow font-semibold">
              <p><span className="text-[#C75B39]">Email:</span> {settings.email}</p>
              <p><span className="text-[#C75B39]">Phone:</span> {settings.phoneNumber}</p>
              <p><span className="text-[#C75B39]">Base:</span> {settings.address}</p>
            </div>
          </div>

          <form onSubmit={handleContact} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5A4A3A] font-barlow font-semibold">Name</label>
              <input
                type="text"
                required
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                className="w-full bg-white border border-[#C75B39]/20 focus:border-[#C75B39] focus:outline-none px-4 py-3 text-base text-[#2A1810] transition-colors font-barlow"
                placeholder="Your name"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5A4A3A] font-barlow font-semibold">Phone</label>
                <input
                  type="tel"
                  required
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  className="w-full bg-white border border-[#C75B39]/20 focus:border-[#C75B39] focus:outline-none px-4 py-3 text-base text-[#2A1810] transition-colors font-barlow"
                  placeholder="+91"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5A4A3A] font-barlow font-semibold">Email</label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full bg-white border border-[#C75B39]/20 focus:border-[#C75B39] focus:outline-none px-4 py-3 text-base text-[#2A1810] transition-colors font-barlow"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5A4A3A] font-barlow font-semibold">Message</label>
              <textarea
                rows={4}
                required
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                className="w-full bg-white border border-[#C75B39]/20 focus:border-[#C75B39] focus:outline-none px-4 py-3 text-base text-[#2A1810] transition-colors font-barlow"
                placeholder="Tell us about your trip..."
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#C75B39] hover:bg-[#A04020] disabled:bg-[#C75B39]/50 text-[#FDF6E3] py-4 text-[11px] uppercase tracking-[0.2em] font-barlow font-bold transition-all duration-300 active:scale-[0.97]"
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
            {success && (
              <p className="text-[#C75B39] text-base text-center font-barlow font-semibold mt-2">
                Message sent! We will get back to you soon.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A3A5C] py-16 text-center text-[10px] text-[#A0B4C4] tracking-[0.2em] uppercase font-barlow font-semibold">
        <p>&copy; {new Date().getFullYear()} {settings.businessName}. All Rights Reserved.</p>
        <p className="mt-2 text-[#E6D5B8]/40 text-[8px] tracking-[0.3em]">Guwahati // Assam // Northeast India</p>
      </footer>
    </div>
  );
}
