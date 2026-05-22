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

export default function SilkRouteHeritageDesign({ vehicles, settings, onBookClick, onContactSubmit }: DesignProps) {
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
    <div className="bg-[#F5F0E8] text-[#3E1F16] min-h-screen font-cormorant-garamond overflow-x-hidden selection:bg-[#8B4513] selection:text-[#F5F0E8] relative">
      {/* Ornate top border pattern */}
      <div className="h-2 w-full bg-[#8B4513]" />
      <div className="h-1 w-full bg-[#D4A574]" />

      {/* Subtle background texture */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%238B4513' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }} />

      {/* Promo Banner */}
      <div className="bg-[#8B4513] py-2.5 text-center text-[10px] uppercase tracking-[0.3em] text-[#F5F0E8] font-cormorant-garamond font-semibold">
        {settings.promoBannerText}
      </div>

      {/* Navbar */}
      <nav className="bg-[#F5F0E8]/95 backdrop-blur-md sticky top-0 z-40 border-b border-[#D4A574]/40 px-4 py-3 sm:px-6 sm:py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="flex flex-col items-start shrink-0">
            <span className="text-lg sm:text-2xl font-playfair-display font-bold tracking-wide text-[#3E1F16]">
              {settings.businessName}
            </span>
            <span className="text-[9px] tracking-[0.4em] uppercase text-[#8B4513] font-cormorant-garamond font-semibold -mt-0.5">
              Est. Guwahati &bull; Heritage Rentals
            </span>
          </a>
          
          <div className="hidden md:flex items-center gap-10 text-[11px] uppercase tracking-[0.2em] text-[#5C3A2A] font-cormorant-garamond font-semibold">
            <a href="#fleet" className="hover:text-[#8B4513] transition-colors duration-200 relative group">
              The Fleet
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#8B4513] transition-all duration-300 group-hover:w-full" />
            </a>
            <a href="#heritage" className="hover:text-[#8B4513] transition-colors duration-200 relative group">
              Heritage
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#8B4513] transition-all duration-300 group-hover:w-full" />
            </a>
            <a href="#faq" className="hover:text-[#8B4513] transition-colors duration-200 relative group">
              Enquiries
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#8B4513] transition-all duration-300 group-hover:w-full" />
            </a>
            <a href="#contact" className="hover:text-[#8B4513] transition-colors duration-200 relative group">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#8B4513] transition-all duration-300 group-hover:w-full" />
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 font-cormorant-garamond font-semibold">
            <a
              href={"tel:" + settings.phoneNumber}
              className="hidden lg:inline-block text-[10px] uppercase tracking-[0.15em] text-[#5C3A2A] hover:text-[#8B4513] transition-colors"
            >
              {settings.phoneNumber}
            </a>
            <a
              href={"https://wa.me/" + settings.whatsappNumber.replace(/[^0-9]/g, "")}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-[#F5F0E8] transition-all duration-300 px-3.5 py-2 sm:px-6 sm:py-2.5 text-[9px] sm:text-[10px] uppercase tracking-[0.2em] active:scale-[0.97] shrink-0"
            >
              Book
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative py-24 lg:py-36 border-b border-[#D4A574]/40">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-[1px] bg-[#8B4513]" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#8B4513] font-cormorant-garamond font-semibold">
                Premium Transport &bull; Guwahati
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-playfair-display font-bold text-[#3E1F16] leading-[1.1] tracking-wide">
              {settings.heroHeadline}
            </h1>
            <p className="text-[#5C3A2A] max-w-xl text-base md:text-lg font-cormorant-garamond font-medium leading-relaxed">
              Journey through the storied landscapes of the Northeast in vehicles worthy of the route. 
              From the plains of the Brahmaputra to the hills of Meghalaya, travel with grace and purpose.
            </p>
            <div className="flex items-center gap-6 pt-4">
              <a
                href="#fleet"
                className="bg-[#8B4513] hover:bg-[#5C3A2A] text-[#F5F0E8] font-cormorant-garamond font-semibold px-9 py-4 text-[10px] uppercase tracking-[0.25em] transition-all duration-300 hover:scale-[1.02] active:scale-[0.97]"
              >
                Discover Fleet
              </a>
              <a
                href="#heritage"
                className="text-[#3E1F16] hover:text-[#8B4513] border-b border-[#3E1F16] hover:border-[#8B4513] pb-1 text-[10px] uppercase tracking-[0.25em] font-cormorant-garamond font-semibold transition-all duration-200"
              >
                Our Story
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 hidden lg:block">
            <div className="relative border-2 border-[#D4A574] p-3 bg-white shadow-[8px_8px_0px_0px_#D4A574]">
              <div className="w-full h-full border border-[#D4A574]/50 relative overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1200&auto=format&fit=crop"
                  alt="Heritage SUV"
                  className="w-full h-full object-cover opacity-90 filter sepia-[0.2] group-hover:scale-105 group-hover:sepia-0 transition-all duration-[1.5s]"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-[#F5F0E8]/95 border-t border-[#D4A574] text-center">
                  <h4 className="font-playfair-display text-xl text-[#3E1F16] font-bold">Toyota Fortuner</h4>
                  <p className="text-[#8B4513] text-[10px] tracking-[0.2em] uppercase mt-1 font-cormorant-garamond font-semibold">From ₹5,500 per day</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Heritage Marquee */}
      <section className="py-6 bg-[#8B4513] overflow-hidden">
        <div className="flex whitespace-nowrap animate-[marquee_20s_linear_infinite]">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="text-[#F5F0E8] text-xs uppercase tracking-[0.3em] font-cormorant-garamond font-semibold mx-8">
              Assam Silk &bull; Muga Gold &bull; Tea Estates &bull; Kaziranga &bull; One-Horned Rhino &bull; Bihu Dance &bull; Brahmaputra &bull; Kamakhya &bull;
            </span>
          ))}
        </div>
      </section>

      {/* Fleet Catalog */}
      <section id="fleet" className="py-24 lg:py-32 max-w-7xl mx-auto px-8">
        <div className="text-center space-y-4 mb-16">
          <div className="flex items-center justify-center gap-3">
            <div className="w-8 h-[1px] bg-[#D4A574]" />
            <p className="text-[#8B4513] text-[10px] uppercase tracking-[0.3em] font-cormorant-garamond font-semibold">Curated Collection</p>
            <div className="w-8 h-[1px] bg-[#D4A574]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-playfair-display text-[#3E1F16] font-bold">The Fleet</h2>
          
          {/* Category Filter */}
          <div className="flex justify-center gap-6 pt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`pb-1 text-[11px] uppercase tracking-[0.2em] font-cormorant-garamond font-semibold transition-all duration-200 ${
                  activeCategory === cat
                    ? "text-[#8B4513] border-b border-[#8B4513]"
                    : "text-[#5C3A2A] border-b border-transparent hover:text-[#8B4513]"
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
              className="border border-[#D4A574]/60 bg-white hover:border-[#8B4513] transition-all duration-500 group flex flex-col justify-between shadow-[4px_4px_0px_0px_#D4A574/30] hover:shadow-[6px_6px_0px_0px_#8B4513]"
            >
              <div>
                <div className="relative aspect-[3/2] overflow-hidden bg-neutral-100 filter sepia-[0.15] group-hover:sepia-0 transition-all duration-500">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  {vehicle.tag && (
                    <span className="absolute top-4 left-4 border border-[#8B4513] text-[#8B4513] font-cormorant-garamond font-semibold text-[9px] uppercase tracking-[0.2em] bg-[#F5F0E8]/90 px-3 py-1">
                      {vehicle.tag}
                    </span>
                  )}
                </div>

                <div className="p-8">
                  <div className="flex items-baseline justify-between mb-2">
                    <h3 className="text-xl font-playfair-display text-[#3E1F16] font-bold group-hover:text-[#8B4513] transition-colors">
                      {vehicle.name}
                    </h3>
                    <div className="flex items-center gap-1 text-[10px] text-[#5C3A2A] font-cormorant-garamond font-semibold">
                      <IconStar size={10} className="text-[#8B4513]" />
                      <span>{vehicle.rating} ({vehicle.reviews})</span>
                    </div>
                  </div>
                  <p className="text-[#5C3A2A] text-sm font-cormorant-garamond font-medium italic mb-6">
                    {vehicle.subtitle}
                  </p>

                  <div className="grid grid-cols-3 gap-4 border-t border-b border-[#D4A574]/40 py-4 my-6 text-[10px] uppercase tracking-[0.15em] text-[#5C3A2A] font-cormorant-garamond font-semibold">
                    <div className="text-center">
                      <p className="text-[8px] text-[#8B4513]/60 font-light mb-1">Seats</p>
                      <p className="text-[#3E1F16] font-bold">{vehicle.seats}</p>
                    </div>
                    <div className="text-center border-l border-r border-[#D4A574]/40">
                      <p className="text-[8px] text-[#8B4513]/60 font-light mb-1">Drive</p>
                      <p className="text-[#3E1F16] font-bold">{vehicle.transmission}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[8px] text-[#8B4513]/60 font-light mb-1">Fuel</p>
                      <p className="text-[#3E1F16] font-bold">{vehicle.fuel}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-8 pb-8 pt-2">
                <div className="flex items-end justify-between mb-6">
                  <div>
                    <span className="text-[8px] text-[#5C3A2A] uppercase tracking-widest block mb-1 font-cormorant-garamond font-semibold">Daily</span>
                    <span className="text-2xl font-playfair-display text-[#3E1F16] font-bold">
                      ₹{vehicle.pricePerDay}
                      <span className="text-[10px] font-cormorant-garamond text-[#5C3A2A] lowercase tracking-normal font-semibold">/day</span>
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[8px] text-[#5C3A2A] uppercase tracking-widest block mb-1 font-cormorant-garamond font-semibold">Hourly</span>
                    <span className="text-base text-[#8B4513] font-cormorant-garamond font-bold">
                      ₹{vehicle.pricePerHour}
                      <span className="text-[10px] text-[#5C3A2A] lowercase tracking-normal font-semibold">/hr</span>
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onBookClick(vehicle)}
                  className="w-full border border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-[#F5F0E8] transition-all duration-300 py-3 text-[10px] uppercase tracking-[0.25em] font-cormorant-garamond font-semibold active:scale-[0.97]"
                >
                  Reserve This Vehicle
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Heritage / Info */}
      <section id="heritage" className="py-24 lg:py-32 bg-[#EDE8DC] border-t border-b border-[#D4A574]/40">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-[1px] bg-[#8B4513]" />
              <p className="text-[#8B4513] text-[10px] uppercase tracking-[0.3em] font-cormorant-garamond font-semibold">Our Heritage</p>
            </div>
            <h2 className="text-4xl font-playfair-display text-[#3E1F16] font-bold leading-tight">Rooted in Assam, Built for Discovery</h2>
            <p className="text-[#5C3A2A] text-base font-cormorant-garamond font-medium leading-relaxed">
              Like the timeless Muga silk woven in the looms of Sualkuchi, our service is crafted with patience and pride. 
              We understand the roads of the Northeast because they are our home.
            </p>
            <div className="space-y-4 pt-4">
              {[
                { title: "Curated Vehicles", desc: "Each vehicle is selected for the terrain and climate of Assam and beyond." },
                { title: "Personalized Itineraries", desc: "From Kaziranga safaris to tea estate trails, we guide your route." },
                { title: "Seamless Experience", desc: "Digital KYC, transparent pricing, and doorstep delivery across Guwahati." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <span className="text-[#8B4513] font-playfair-display font-bold text-lg">0{idx + 1}.</span>
                  <div>
                    <h4 className="text-[#3E1F16] text-sm uppercase tracking-wider font-cormorant-garamond font-semibold">{item.title}</h4>
                    <p className="text-[#5C3A2A] text-sm font-cormorant-garamond font-medium mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative border-2 border-[#D4A574] p-4 bg-white shadow-[8px_8px_0px_0px_#D4A574]">
            <div className="aspect-[4/3] overflow-hidden border border-[#D4A574]/50">
              <img
                src="https://images.unsplash.com/photo-1626245917164-21ed200bcc72?q=80&w=1200&auto=format&fit=crop"
                alt="Heritage Vehicle"
                className="w-full h-full object-cover opacity-80 filter sepia-[0.3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 lg:py-32 max-w-4xl mx-auto px-8">
        <div className="text-center space-y-4 mb-16">
          <div className="flex items-center justify-center gap-3">
            <div className="w-8 h-[1px] bg-[#D4A574]" />
            <p className="text-[#8B4513] text-[10px] uppercase tracking-[0.3em] font-cormorant-garamond font-semibold">Questions</p>
            <div className="w-8 h-[1px] bg-[#D4A574]" />
          </div>
          <h2 className="text-3xl font-playfair-display text-[#3E1F16] font-bold">Frequently Asked</h2>
        </div>

        <div className="space-y-6">
          {[
            {
              q: "What documents are required to rent a vehicle?",
              a: "A valid Indian Driving License and Aadhaar Card are required. We verify these digitally for a seamless checkout.",
            },
            {
              q: "Can I take the vehicle to Meghalaya or Arunachal Pradesh?",
              a: "Yes, all our vehicles have commercial permits valid across the Northeastern states including Meghalaya and Arunachal Pradesh.",
            },
            {
              q: "How is the fuel policy managed?",
              a: "We operate on a full-to-full basis. The vehicle is provided with a full tank and should be returned with the same fuel level.",
            },
          ].map((faq, idx) => (
            <div key={idx} className="border-b border-[#D4A574]/40 pb-6 space-y-2">
              <h4 className="text-[#3E1F16] font-playfair-display text-lg font-bold">
                {faq.q}
              </h4>
              <p className="text-[#5C3A2A] text-sm font-cormorant-garamond font-medium leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Inquire Form */}
      <section id="contact" className="py-24 lg:py-32 border-t border-[#D4A574]/40 bg-[#EDE8DC]">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-[1px] bg-[#8B4513]" />
              <p className="text-[#8B4513] text-[10px] uppercase tracking-[0.3em] font-cormorant-garamond font-semibold">Contact</p>
            </div>
            <h2 className="text-4xl font-playfair-display text-[#3E1F16] font-bold">Arrange Your Journey</h2>
            <p className="text-[#5C3A2A] text-sm leading-relaxed max-w-sm font-cormorant-garamond font-medium">
              Share your travel plans with us. Our concierge team will craft a personalized itinerary and quote for your Northeast adventure.
            </p>
            <div className="pt-8 space-y-3 text-sm uppercase tracking-[0.15em] text-[#5C3A2A] font-cormorant-garamond font-semibold">
              <p><span className="text-[#8B4513]">Email:</span> {settings.email}</p>
              <p><span className="text-[#8B4513]">Phone:</span> {settings.phoneNumber}</p>
              <p><span className="text-[#8B4513]">Address:</span> {settings.address}</p>
            </div>
          </div>

          <form onSubmit={handleContact} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-[9px] uppercase tracking-[0.25em] text-[#5C3A2A] font-cormorant-garamond font-semibold">Your Name</label>
              <input
                type="text"
                required
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                className="w-full bg-white border-b border-[#D4A574] focus:border-[#8B4513] focus:outline-none py-3 text-sm text-[#3E1F16] transition-colors font-cormorant-garamond font-medium"
                placeholder="Your full name"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-[9px] uppercase tracking-[0.25em] text-[#5C3A2A] font-cormorant-garamond font-semibold">Phone</label>
                <input
                  type="tel"
                  required
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  className="w-full bg-white border-b border-[#D4A574] focus:border-[#8B4513] focus:outline-none py-3 text-sm text-[#3E1F16] transition-colors font-cormorant-garamond font-medium"
                  placeholder="+91"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[9px] uppercase tracking-[0.25em] text-[#5C3A2A] font-cormorant-garamond font-semibold">Email</label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full bg-white border-b border-[#D4A574] focus:border-[#8B4513] focus:outline-none py-3 text-sm text-[#3E1F16] transition-colors font-cormorant-garamond font-medium"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-[9px] uppercase tracking-[0.25em] text-[#5C3A2A] font-cormorant-garamond font-semibold">Message</label>
              <textarea
                rows={4}
                required
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                className="w-full bg-white border-b border-[#D4A574] focus:border-[#8B4513] focus:outline-none py-3 text-sm text-[#3E1F16] transition-colors font-cormorant-garamond font-medium"
                placeholder="Tell us about your trip..."
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#8B4513] hover:bg-[#5C3A2A] disabled:bg-[#D4A574] text-[#F5F0E8] py-4 text-[10px] uppercase tracking-[0.25em] font-cormorant-garamond font-semibold transition-all duration-300 active:scale-[0.97]"
            >
              {submitting ? "Sending..." : "Send Enquiry"}
            </button>
            {success && (
              <p className="text-[#8B4513] text-sm text-center font-cormorant-garamond font-semibold mt-2">
                Thank you. We shall be in touch shortly.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#3E1F16] py-16 text-center text-[10px] text-[#D4A574] tracking-[0.2em] uppercase font-cormorant-garamond font-semibold">
        <p>&copy; {new Date().getFullYear()} {settings.businessName}. All Rights Reserved.</p>
        <p className="mt-2 text-[#8B4513] text-[8px] tracking-[0.3em]">Guwahati &bull; Assam &bull; India</p>
      </footer>
    </div>
  );
}
