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

export default function BihuElectricDesign({ vehicles, settings, onBookClick, onContactSubmit }: DesignProps) {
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
    <div className="bg-[#1A0B2E] text-[#F0E6FF] min-h-screen font-raleway overflow-x-hidden selection:bg-[#FF006E] selection:text-white relative">
      {/* Geometric folk pattern background */}
      <div className="fixed inset-0 opacity-[0.06] pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23FF006E' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`
      }} />

      {/* Promo Banner */}
      <div className="bg-[#FF006E] py-2.5 text-center text-[10px] uppercase tracking-[0.25em] text-white font-rubik-mono-one">
        {settings.promoBannerText}
      </div>

      {/* Navbar */}
      <nav className="bg-[#1A0B2E]/95 backdrop-blur-xl sticky top-0 z-40 border-b border-[#FF006E]/30 px-8 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="flex flex-col">
            <span className="text-xl font-rubik-mono-one tracking-tight text-white">
              {settings.businessName}
            </span>
            <span className="text-[8px] tracking-[0.3em] uppercase text-[#06FFA5] font-raleway font-bold -mt-0.5">
              Festival Energy // Guwahati
            </span>
          </a>
          
          <div className="hidden md:flex items-center gap-10 text-[10px] uppercase tracking-[0.2em] text-[#A080C0] font-raleway font-bold">
            <a href="#fleet" className="hover:text-[#FF006E] transition-colors duration-200">Fleet</a>
            <a href="#about" className="hover:text-[#06FFA5] transition-colors duration-200">Vibe</a>
            <a href="#faq" className="hover:text-[#FFBE0B] transition-colors duration-200">FAQ</a>
            <a href="#contact" className="hover:text-[#FF006E] transition-colors duration-200">Hit Us Up</a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${settings.phoneNumber}`}
              className="hidden lg:inline-block text-[10px] uppercase tracking-[0.15em] text-[#A080C0] hover:text-[#FF006E] transition-colors font-raleway font-bold"
            >
              {settings.phoneNumber}
            </a>
            <a
              href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#06FFA5] hover:bg-[#00D4AA] text-[#1A0B2E] transition-all duration-300 px-6 py-2.5 text-[10px] uppercase tracking-[0.2em] font-rubik-mono-one active:scale-[0.97]"
            >
              Book
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative py-24 lg:py-40 border-b border-[#FF006E]/30 overflow-hidden">
        {/* Diagonal accent */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#FF006E]/5 -skew-x-12 transform origin-top-right" />
        <div className="absolute bottom-0 left-0 w-1/3 h-full bg-[#06FFA5]/5 skew-x-12 transform origin-bottom-left" />

        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-block bg-[#FFBE0B] text-[#1A0B2E] px-3 py-1 text-[10px] uppercase tracking-[0.3em] font-rubik-mono-one">
              Bihu Season is Here
            </div>
            <h1 className="text-5xl md:text-7xl font-rubik-mono-one text-white leading-[1.1] tracking-tight">
              RIDE THE<br />
              <span className="text-[#FF006E]">RHYTHM</span>
            </h1>
            <p className="text-[#A080C0] max-w-xl text-base md:text-lg font-raleway font-medium leading-relaxed">
              The drums are beating. The streets are alive. Grab your keys and join the procession. 
              From city runs to village hops, we have the wheels for your Bihu adventures.
            </p>
            <div className="flex items-center gap-6 pt-4">
              <a
                href="#fleet"
                className="bg-[#FF006E] hover:bg-[#D4005C] text-white font-rubik-mono-one px-9 py-4 text-[10px] uppercase tracking-[0.2em] transition-all duration-300 hover:scale-[1.02] active:scale-[0.97]"
              >
                Find Your Ride
              </a>
              <a
                href="#about"
                className="text-[#06FFA5] hover:text-[#FFBE0B] border-b-2 border-[#06FFA5] hover:border-[#FFBE0B] pb-1 text-[10px] uppercase tracking-[0.25em] font-rubik-mono-one transition-all duration-200"
              >
                Feel the Vibe
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 hidden lg:block">
            <div className="relative transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="absolute inset-0 bg-[#FF006E] transform translate-x-3 translate-y-3" />
              <div className="relative border-2 border-[#FFBE0B] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1200&auto=format&fit=crop"
                  alt="Festival Vehicle"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-[#1A0B2E]/90 border-t-2 border-[#FFBE0B]">
                  <h4 className="font-rubik-mono-one text-lg text-white">Thar 4x4</h4>
                  <p className="text-[#06FFA5] text-[10px] tracking-[0.2em] uppercase mt-1 font-raleway font-bold">Festival Ready // ₹3,500/Day</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Catalog */}
      <section id="fleet" className="py-24 lg:py-32 max-w-7xl mx-auto px-8">
        <div className="text-center space-y-4 mb-16">
          <p className="text-[#FFBE0B] text-[10px] uppercase tracking-[0.3em] font-rubik-mono-one">The Lineup</p>
          <h2 className="text-4xl md:text-5xl font-rubik-mono-one text-white">Fleet</h2>
          <div className="w-16 h-1 bg-[#FF006E] mx-auto mt-4" />
          
          {/* Category Filter */}
          <div className="flex justify-center gap-4 pt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 text-[10px] uppercase tracking-[0.15em] transition-all duration-200 font-rubik-mono-one ${
                  activeCategory === cat
                    ? "bg-[#FF006E] text-white"
                    : "bg-transparent text-[#A080C0] border border-[#FF006E]/30 hover:border-[#FF006E]"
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
              className="border border-[#FF006E]/30 bg-[#240F3D] hover:border-[#FF006E] hover:bg-[#2A1147] transition-all duration-500 group flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[3/2] overflow-hidden bg-neutral-900">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  {vehicle.tag && (
                    <span className="absolute top-4 left-4 bg-[#FFBE0B] text-[#1A0B2E] font-rubik-mono-one text-[8px] uppercase tracking-[0.15em] px-3 py-1">
                      {vehicle.tag}
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-baseline justify-between mb-2">
                    <h3 className="text-xl font-rubik-mono-one text-white group-hover:text-[#FF006E] transition-colors">
                      {vehicle.name}
                    </h3>
                    <div className="flex items-center gap-1 text-[10px] text-[#A080C0] font-raleway font-bold">
                      <IconStar size={10} className="text-[#FFBE0B]" />
                      <span>{vehicle.rating}</span>
                    </div>
                  </div>
                  <p className="text-[#A080C0] text-sm font-raleway font-medium mb-6">
                    {vehicle.subtitle}
                  </p>

                  <div className="flex gap-6 border-t border-[#FF006E]/20 py-4 text-[10px] uppercase tracking-[0.1em] text-[#A080C0] font-raleway font-bold">
                    <div>
                      <span className="text-[#06FFA5]">{vehicle.seats}</span> Seats
                    </div>
                    <div>
                      <span className="text-[#06FFA5]">{vehicle.transmission.slice(0, 4)}</span>
                    </div>
                    <div>
                      <span className="text-[#06FFA5]">{vehicle.fuel}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <div className="flex items-end justify-between mb-4">
                  <div>
                    <span className="text-[9px] text-[#A080C0] uppercase tracking-widest block mb-1 font-raleway font-bold">Daily</span>
                    <span className="text-2xl font-rubik-mono-one text-white">
                      ₹{vehicle.pricePerDay}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-[#A080C0] uppercase tracking-widest block mb-1 font-raleway font-bold">Hourly</span>
                    <span className="text-base text-[#06FFA5] font-rubik-mono-one">
                      ₹{vehicle.pricePerHour}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onBookClick(vehicle)}
                  className="w-full bg-[#FF006E] hover:bg-[#D4005C] text-white transition-all duration-300 py-3 text-[10px] uppercase tracking-[0.2em] font-rubik-mono-one active:scale-[0.97]"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Vibe / Info */}
      <section id="about" className="py-24 lg:py-32 bg-[#240F3D] border-t border-b border-[#FF006E]/30">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-block bg-[#06FFA5] text-[#1A0B2E] px-3 py-1 text-[10px] uppercase tracking-[0.3em] font-rubik-mono-one">
              The Energy
            </div>
            <h2 className="text-4xl md:text-5xl font-rubik-mono-one text-white leading-[1.1]">Ride With the<br /><span className="text-[#FFBE0B]">Festival</span></h2>
            <p className="text-[#A080C0] text-base font-raleway font-medium leading-relaxed">
              Bihu is not just a festival. It is a state of mind. The music, the dance, the open roads 
              calling you to the next village feast. Our wheels keep up with your rhythm.
            </p>
            <div className="space-y-4 pt-4">
              {[
                { title: "Group Rides", desc: "Multiple vehicles for your entire Bihu squad. Coordinated pickup and drop." },
                { title: "Village Routes", desc: "We know the backroads to every major Bihu celebration in Assam." },
                { title: "Late Night Returns", desc: "Flexible return times because the dhol does not stop at midnight." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 border-l-2 border-[#FF006E] pl-4">
                  <div>
                    <h4 className="text-white text-sm uppercase tracking-wider font-rubik-mono-one">{item.title}</h4>
                    <p className="text-[#A080C0] text-sm font-raleway font-medium mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-[#06FFA5] transform translate-x-3 translate-y-3" />
            <div className="relative border-2 border-[#FFBE0B] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1626245917164-21ed200bcc72?q=80&w=1200&auto=format&fit=crop"
                alt="Festival Ride"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 lg:py-32 max-w-4xl mx-auto px-8">
        <div className="text-center space-y-4 mb-16">
          <p className="text-[#FFBE0B] text-[10px] uppercase tracking-[0.3em] font-rubik-mono-one">Questions</p>
          <h2 className="text-3xl font-rubik-mono-one text-white">FAQ</h2>
          <div className="w-16 h-1 bg-[#FF006E] mx-auto mt-2" />
        </div>

        <div className="space-y-6">
          {[
            {
              q: "Can I book multiple vehicles for my group?",
              a: "Absolutely. We offer group bookings with coordinated pickup times and locations. Perfect for Bihu hopping with your crew.",
            },
            {
              q: "What are the pickup and drop-off timings?",
              a: "We offer flexible timings during festival season. Early morning pickups and late night returns are available on request.",
            },
            {
              q: "Do you provide drivers?",
              a: "Self-drive is our standard offering, but chauffeur services can be arranged in advance for an additional charge.",
            },
          ].map((faq, idx) => (
            <div key={idx} className="border-b border-[#FF006E]/30 pb-6 space-y-2">
              <h4 className="text-white font-rubik-mono-one text-lg">
                {faq.q}
              </h4>
              <p className="text-[#A080C0] text-sm font-raleway font-medium leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 lg:py-32 border-t border-[#FF006E]/30 bg-[#1A0B2E]">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-6">
            <div className="inline-block bg-[#FF006E] text-white px-3 py-1 text-[10px] uppercase tracking-[0.3em] font-rubik-mono-one">
              Contact
            </div>
            <h2 className="text-4xl font-rubik-mono-one text-white">Hit Us Up</h2>
            <p className="text-[#A080C0] text-sm font-raleway font-medium leading-relaxed max-w-sm">
              Ready to ride? Drop us a message and we will get you rolling before the next Bihu beat drops.
            </p>
            <div className="pt-8 space-y-3 text-sm uppercase tracking-[0.1em] text-[#A080C0] font-raleway font-bold">
              <p><span className="text-[#FF006E]">Email:</span> {settings.email}</p>
              <p><span className="text-[#06FFA5]">Phone:</span> {settings.phoneNumber}</p>
              <p><span className="text-[#FFBE0B]">Base:</span> {settings.address}</p>
            </div>
          </div>

          <form onSubmit={handleContact} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#A080C0] font-rubik-mono-one">Name</label>
              <input
                type="text"
                required
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                className="w-full bg-[#240F3D] border border-[#FF006E]/30 focus:border-[#FF006E] focus:outline-none px-4 py-3 text-base text-white transition-colors font-raleway"
                placeholder="Your name"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#A080C0] font-rubik-mono-one">Phone</label>
                <input
                  type="tel"
                  required
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  className="w-full bg-[#240F3D] border border-[#FF006E]/30 focus:border-[#FF006E] focus:outline-none px-4 py-3 text-base text-white transition-colors font-raleway"
                  placeholder="+91"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#A080C0] font-rubik-mono-one">Email</label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full bg-[#240F3D] border border-[#FF006E]/30 focus:border-[#FF006E] focus:outline-none px-4 py-3 text-base text-white transition-colors font-raleway"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#A080C0] font-rubik-mono-one">Message</label>
              <textarea
                rows={4}
                required
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                className="w-full bg-[#240F3D] border border-[#FF006E]/30 focus:border-[#FF006E] focus:outline-none px-4 py-3 text-base text-white transition-colors font-raleway"
                placeholder="Tell us about your plans..."
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#FF006E] hover:bg-[#D4005C] disabled:bg-[#FF006E]/50 text-white py-4 text-[10px] uppercase tracking-[0.2em] font-rubik-mono-one transition-all duration-300 active:scale-[0.97]"
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
            {success && (
              <p className="text-[#06FFA5] text-base text-center font-raleway font-bold mt-2">
                Message sent! We will be in touch.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0D0618] border-t border-[#FF006E]/30 py-16 text-center text-[10px] text-[#A080C0] tracking-[0.2em] uppercase font-rubik-mono-one">
        <p>&copy; {new Date().getFullYear()} {settings.businessName}. All Rights Reserved.</p>
        <p className="mt-2 text-[#FF006E]/40 text-[8px] tracking-[0.3em]">Guwahati // Assam // Bihu Vibes</p>
      </footer>
    </div>
  );
}
