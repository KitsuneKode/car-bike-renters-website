import React from "react";
import type { Vehicle, SiteSettings } from "../../utils/db";

interface InquiryPayload {
  name: string;
  phone: string;
  email?: string;
  message: string;
}

export default function TerminalHackerDesign({
  vehicles,
  settings,
  onBookClick,
  onContactSubmit,
}: {
  vehicles: Vehicle[];
  settings: SiteSettings;
  onBookClick: (v: Vehicle) => void;
  onContactSubmit: (data: InquiryPayload) => void;
}) {
  return (
    <div className="min-h-screen bg-black text-[#00ff66] font-mono p-4 md:p-8 selection:bg-[#00ff66] selection:text-black">
      <div className="max-w-5xl mx-auto border border-[#00ff66] p-4 sm:p-6 shadow-[0_0_15px_rgba(0,255,102,0.2)]">
        <header className="mb-12 border-b border-[#0f0] pb-6">
          <p className="mb-3 text-[10px] uppercase tracking-[0.35em] text-[#00ff66]/60">
            boot://axon-rentals/fleet-cli
          </p>
          <h1 className="text-3xl md:text-6xl font-bold tracking-tighter uppercase mb-2 break-words">
            &gt; {settings.businessName}_
          </h1>
          <p className="text-xs sm:text-sm opacity-80 animate-pulse">
            STATUS: ONLINE | FLEET: {vehicles.length} UNITS READY | HOTLINE: {settings.phoneNumber}
          </p>
        </header>

        <main className="space-y-12">
          <div className="grid grid-cols-1 gap-6">
            {vehicles.map((v) => (
              <div
                key={v.id}
                className="group border border-[#0f0]/30 hover:border-[#0f0] p-4 flex flex-col md:flex-row gap-6 transition-all duration-300 hover:bg-[#0f0]/5"
              >
                <div className="w-full md:w-64 h-40 border border-[#0f0] overflow-hidden relative grayscale sepia opacity-80 group-hover:grayscale-0 group-hover:sepia-0 group-hover:opacity-100 transition-all">
                  <div className="absolute inset-0 bg-[#0f0]/20 mix-blend-color z-10 pointer-events-none group-hover:opacity-0 transition-opacity" />
                  <img
                    src={v.image}
                    alt={v.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-black px-2 py-1 text-xs border border-[#0f0] z-20">
                    ID: {String(v.id).padStart(6, "0")}
                  </div>
                  {v.tag && (
                    <div className="absolute bottom-2 left-2 bg-black px-2 py-1 text-[10px] uppercase tracking-widest border border-[#0f0]/60 z-20">
                      {v.tag}
                    </div>
                  )}
                </div>
                
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-2xl font-bold uppercase mb-2">
                      [{v.name}]
                    </h2>
                    <p className="mb-4 text-xs uppercase tracking-widest text-[#00ff66]/60">{v.subtitle}</p>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm mb-4">
                      <p>TYPE....... {v.category}</p>
                      <p>GEAR....... {v.transmission}</p>
                      <p>FUEL....... {v.fuel}</p>
                      <p>SEATS...... {v.seats}</p>
                      <p>ZONE....... {v.location}</p>
                      <p>STATE...... {v.available ? "READY" : "ENGAGED"}</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mt-auto">
                    <span className="text-xl font-bold whitespace-nowrap">
                      RATE: ₹{v.pricePerDay}/DAY
                    </span>
                    <button
                      disabled={!v.available}
                      onClick={() => onBookClick(v)}
                      className="border border-[#0f0] bg-black hover:bg-[#0f0] hover:text-black px-6 py-2 uppercase font-bold transition-colors disabled:opacity-30 disabled:pointer-events-none"
                    >
                      {v.available ? "[ EXECUTE_BOOKING ]" : "[ UNIT_LOCKED ]"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
