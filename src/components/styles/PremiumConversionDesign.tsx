import React, { useMemo, useState } from "react";
import type { SiteSettings, Vehicle } from "../../utils/db";
import {
  IconArrowRight,
  IconBrandWhatsapp,
  IconCalendar,
  IconCar,
  IconCheck,
  IconMapPin,
  IconShield,
  IconStar,
} from "../TablerIcons";

type InquiryPayload = { name: string; phone: string; email?: string; message: string };

type PremiumDesignProps = {
  vehicles: Vehicle[];
  settings: SiteSettings;
  onBookClick: (vehicle: Vehicle) => void;
  onContactSubmit: (inquiry: InquiryPayload) => void;
};

type PremiumVariant = {
  id: string;
  eyebrow: string;
  headline: string;
  subhead: string;
  scene: string;
  rootClass: string;
  accentClass: string;
  buttonClass: string;
  softPanelClass: string;
  cardClass: string;
  heroImage: string;
  proof: string[];
  cta: string;
};

const variants: Record<string, PremiumVariant> = {
  airport: {
    id: "airport",
    eyebrow: "Airport handoff in under 25 minutes",
    headline: "Land in Guwahati. Your ride is already waiting.",
    subhead:
      "A premium pickup-first flow for travellers who want one verified vehicle, one clear fare, and no counter queue after a flight.",
    scene: "A quiet arrivals lane at dusk, luggage rolling, verified keys handed over before the city wakes up.",
    rootClass: "bg-[#f5f1e8] text-[#15120d] font-sans",
    accentClass: "text-[#9a5a20]",
    buttonClass: "bg-[#15120d] text-[#f5f1e8] hover:bg-[#2a2319]",
    softPanelClass: "bg-[#fffaf0] border-[#dfd1bd]",
    cardClass: "bg-[#fffaf0] border-[#dfd1bd]",
    heroImage:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1400&auto=format&fit=crop",
    proof: ["Airport delivery", "Digital KYC", "WhatsApp dispatch", "Transparent fare"],
    cta: "Reserve airport handoff",
  },
  tea: {
    id: "tea",
    eyebrow: "Weekend escapes from Assam",
    headline: "Premium cars and bikes for the slow road north.",
    subhead:
      "Designed for couples, families, and small groups planning Kaziranga, Shillong, Cherrapunji, or tea-garden routes.",
    scene: "Morning fog, wet leaves, polished chrome, and a route card folded beside the driver.",
    rootClass: "bg-[#eef1e6] text-[#172017] font-serif",
    accentClass: "text-[#55704a]",
    buttonClass: "bg-[#25331f] text-[#f5f6ef] hover:bg-[#344729]",
    softPanelClass: "bg-[#fbfbf4] border-[#d6dcc9]",
    cardClass: "bg-[#fbfbf4] border-[#d6dcc9]",
    heroImage:
      "https://images.unsplash.com/photo-1516406742981-2b7d67ec4ae8?q=80&w=1400&auto=format&fit=crop",
    proof: ["Route-ready SUVs", "Hill support", "Clean interiors", "Flexible pickup"],
    cta: "Plan the escape",
  },
  executive: {
    id: "executive",
    eyebrow: "Corporate and VIP rentals",
    headline: "A quieter way to move clients, teams, and guests.",
    subhead:
      "A restrained executive layout for premium SUV bookings, airport transfers, and reliable business movement.",
    scene: "Matte black keys on a walnut desk, one confirmed itinerary, no messy coordination.",
    rootClass: "bg-[#101114] text-[#f1eee7] font-sans",
    accentClass: "text-[#c9a66b]",
    buttonClass: "bg-[#c9a66b] text-[#12100c] hover:bg-[#d9b77a]",
    softPanelClass: "bg-[#17191e] border-[#2c2d31]",
    cardClass: "bg-[#17191e] border-[#2c2d31]",
    heroImage:
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=1400&auto=format&fit=crop",
    proof: ["Invoice-ready", "Premium SUVs", "Priority support", "Clean handoff"],
    cta: "Book executive ride",
  },
  planner: {
    id: "planner",
    eyebrow: "Road-trip booking planner",
    headline: "Pick the route first. We will match the machine.",
    subhead:
      "A conversion flow built around destination intent: city errands, hill drives, long rides, and family travel.",
    scene: "A route board, weather window, fuel stops, and three vehicle choices ranked by fit.",
    rootClass: "bg-[#f7f4ee] text-[#171717] font-sans",
    accentClass: "text-[#a94724]",
    buttonClass: "bg-[#a94724] text-[#fff9f1] hover:bg-[#8d371b]",
    softPanelClass: "bg-[#fffaf2] border-[#dfd5c6]",
    cardClass: "bg-[#fffaf2] border-[#dfd5c6]",
    heroImage:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1400&auto=format&fit=crop",
    proof: ["Trip matching", "Hourly or daily", "Live availability", "Fast confirmation"],
    cta: "Match my route",
  },
};

function money(value: number) {
  return `₹${value.toLocaleString("en-IN")}`;
}

export function PremiumConversionDesign({
  vehicles,
  settings,
  onBookClick,
  onContactSubmit,
  variantId,
}: PremiumDesignProps & { variantId: keyof typeof variants }) {
  const variant = variants[variantId];
  const [activeCategory, setActiveCategory] = useState<"All" | Vehicle["category"]>("All");
  const [contact, setContact] = useState({ name: "", phone: "", email: "" });

  const featuredVehicles = useMemo(() => {
    const filtered =
      activeCategory === "All"
        ? vehicles
        : vehicles.filter((vehicle) => vehicle.category === activeCategory);
    return filtered.slice(0, 6);
  }, [activeCategory, vehicles]);

  const leadVehicle = vehicles.find((vehicle) => vehicle.available) ?? vehicles[0];

  const submitLead = (event: React.FormEvent) => {
    event.preventDefault();
    if (!contact.name || !contact.phone) return;
    onContactSubmit({
      ...contact,
      message: `Premium ${variant.id} mockup lead. Interested in ${leadVehicle?.name ?? "a rental"}.`,
    });
    setContact({ name: "", phone: "", email: "" });
  };

  return (
    <div className={`${variant.rootClass} min-h-screen overflow-x-hidden selection:bg-orange-300 selection:text-black`}>
      <section className="relative min-h-[92svh] border-b border-current/10">
        <img
          src={settings.heroImage || variant.heroImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,.06),rgba(0,0,0,.08))]" />

        <header className="relative z-10 flex items-center justify-between px-4 py-4 sm:px-8 lg:px-12">
          <div>
            <p className={`text-[10px] font-black uppercase tracking-[0.26em] ${variant.accentClass}`}>
              {settings.businessName}
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] opacity-60">Guwahati rental house</p>
          </div>
          <a
            href={`https://wa.me/${settings.whatsappNumber.replace(/\D/g, "")}`}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-black transition ${variant.buttonClass}`}
          >
            <IconBrandWhatsapp size={14} /> WhatsApp
          </a>
        </header>

        <div className="relative z-10 grid min-h-[calc(92svh-76px)] gap-8 px-4 pb-8 pt-6 sm:px-8 lg:grid-cols-[1fr_420px] lg:items-end lg:px-12">
          <div className="max-w-4xl self-center">
            <p className={`text-xs font-black uppercase tracking-[0.28em] ${variant.accentClass}`}>
              {variant.eyebrow}
            </p>
            <h1 className="mt-5 max-w-4xl text-[clamp(2.55rem,7vw,6.75rem)] font-black leading-[0.92] tracking-normal">
              {variant.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 opacity-70 sm:text-lg">
              {settings.heroSubheadline || variant.subhead}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#fleet"
                className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-black transition ${variant.buttonClass}`}
              >
                {variant.cta} <IconArrowRight size={16} />
              </a>
              <a
                href="#lead"
                className="inline-flex items-center justify-center rounded-full border border-current/20 px-6 py-3 text-sm font-black transition hover:bg-current/5"
              >
                Ask for callback
              </a>
            </div>
          </div>

          <aside className={`rounded-[28px] border p-4 shadow-2xl ${variant.softPanelClass}`}>
            <p className="text-[10px] font-black uppercase tracking-[0.24em] opacity-50">Best match today</p>
            {leadVehicle && (
              <>
                <img src={leadVehicle.image} alt="" className="mt-4 aspect-[4/3] w-full rounded-2xl object-cover" />
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-black">{leadVehicle.name}</h2>
                    <p className="mt-1 text-sm opacity-60">{leadVehicle.subtitle}</p>
                  </div>
                  <p className={`text-right text-lg font-black ${variant.accentClass}`}>
                    {money(leadVehicle.pricePerDay)}
                    <span className="block text-[10px] opacity-60">per day</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onBookClick(leadVehicle)}
                  className={`mt-4 w-full rounded-2xl px-4 py-3 text-sm font-black transition ${variant.buttonClass}`}
                >
                  Book this option
                </button>
              </>
            )}
          </aside>
        </div>
      </section>

      <section className="grid border-b border-current/10 sm:grid-cols-2 lg:grid-cols-4">
        {(settings.trustLine ? settings.trustLine.split("·").map((item) => item.trim()).filter(Boolean) : variant.proof).map((item) => (
          <div key={item} className="flex items-center gap-3 border-b border-r border-current/10 px-5 py-4 last:border-r-0 sm:border-b-0">
            <IconCheck size={16} className={variant.accentClass} />
            <span className="text-xs font-black uppercase tracking-[0.16em]">{item}</span>
          </div>
        ))}
      </section>

      <section id="fleet" className="px-4 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className={`text-xs font-black uppercase tracking-[0.24em] ${variant.accentClass}`}>Fleet shortlist</p>
            <h2 className="mt-3 text-3xl font-black tracking-normal sm:text-5xl">High-intent options, ready to book.</h2>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {(["All", "Cars", "Bikes", "Scooters"] as const).map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-black transition ${
                  activeCategory === category
                    ? `${variant.buttonClass} border-transparent`
                    : "border-current/15 hover:bg-current/5"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featuredVehicles.map((vehicle) => (
            <article key={vehicle.id} className={`overflow-hidden rounded-[24px] border ${variant.cardClass}`}>
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={vehicle.image} alt="" className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]" />
                {vehicle.tag && (
                  <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-white">
                    {vehicle.tag}
                  </span>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-black">{vehicle.name}</h3>
                    <p className="mt-1 text-sm opacity-60">{vehicle.location}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-black">
                    <IconStar size={14} className={variant.accentClass} />
                    {vehicle.rating}
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-[11px] font-bold opacity-70">
                  <span className="inline-flex items-center gap-1"><IconCar size={13} /> {vehicle.type}</span>
                  <span className="inline-flex items-center gap-1"><IconShield size={13} /> {vehicle.fuel}</span>
                  <span className="inline-flex items-center gap-1"><IconMapPin size={13} /> {vehicle.category}</span>
                </div>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <p className="text-lg font-black">{money(vehicle.pricePerDay)}<span className="text-[10px] opacity-50"> / day</span></p>
                  <button
                    type="button"
                    disabled={!vehicle.available}
                    onClick={() => onBookClick(vehicle)}
                    className={`rounded-full px-4 py-2 text-xs font-black transition disabled:cursor-not-allowed disabled:opacity-40 ${variant.buttonClass}`}
                  >
                    Select
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="lead" className="grid border-t border-current/10 lg:grid-cols-[1fr_420px]">
        <div className="px-4 py-12 sm:px-8 lg:px-12">
          <p className={`text-xs font-black uppercase tracking-[0.24em] ${variant.accentClass}`}>Why it converts</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-black tracking-normal sm:text-5xl">{variant.scene}</h2>
        </div>
        <form onSubmit={submitLead} className={`border-t p-4 sm:p-6 lg:border-l lg:border-t-0 ${variant.softPanelClass}`}>
          <p className="text-sm font-black">Get a callback in 15 minutes</p>
          <div className="mt-4 space-y-3">
            <input
              value={contact.name}
              onChange={(event) => setContact({ ...contact, name: event.target.value })}
              placeholder="Name"
              className="w-full rounded-2xl border border-current/15 bg-transparent px-4 py-3 text-sm"
            />
            <input
              value={contact.phone}
              onChange={(event) => setContact({ ...contact, phone: event.target.value })}
              placeholder="Phone"
              className="w-full rounded-2xl border border-current/15 bg-transparent px-4 py-3 text-sm"
            />
            <input
              value={contact.email}
              onChange={(event) => setContact({ ...contact, email: event.target.value })}
              placeholder="Email optional"
              className="w-full rounded-2xl border border-current/15 bg-transparent px-4 py-3 text-sm"
            />
          </div>
          <button className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-black transition ${variant.buttonClass}`}>
            <IconCalendar size={16} /> Request callback
          </button>
        </form>
      </section>
    </div>
  );
}

export const premiumVariants = variants;
