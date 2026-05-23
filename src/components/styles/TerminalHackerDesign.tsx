import React from "react";
import type { Vehicle, SiteSettings } from "../../utils/db";

export default function TerminalHackerDesign({
  vehicles,
  settings,
  onBookClick,
  onContactSubmit,
}: {
  vehicles: Vehicle[];
  settings: SiteSettings;
  onBookClick: (v: Vehicle) => void;
  onContactSubmit: (data: any) => void;
}) {
  return (
    <div className="min-h-screen bg-black text-[#0f0] font-mono p-4 md:p-8 selection:bg-[#0f0] selection:text-black">
      <div className="max-w-5xl mx-auto border border-[#0f0] p-6 shadow-[0_0_15px_rgba(0,255,0,0.2)]">
        <header className="mb-12 border-b border-[#0f0] pb-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-2">
            &gt; {settings.businessName}_
          </h1>
          <p className="text-sm opacity-80 animate-pulse">STATUS: ONLINE | FLEET: {vehicles.length} UNITS READY</p>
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
                    src={v.imageUrl || "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800"}
                    alt={v.make}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-black px-2 py-1 text-xs border border-[#0f0] z-20">
                    ID: {v.id.substring(0, 6)}
                  </div>
                </div>
                
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-2xl font-bold uppercase mb-2">
                      [{v.make} {v.model}]
                    </h2>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm mb-4">
                      <p>TYPE....... {v.category}</p>
                      <p>GEAR....... {v.transmission}</p>
                      <p>FUEL....... {v.fuelType}</p>
                      <p>SEATS...... {v.seats}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-end justify-between mt-auto">
                    <span className="text-xl font-bold">
                      RATE: ₹{v.dailyRate}/DAY
                    </span>
                    <button
                      onClick={() => onBookClick(v)}
                      className="border border-[#0f0] bg-black hover:bg-[#0f0] hover:text-black px-6 py-2 uppercase font-bold transition-colors"
                    >
                      [ EXECUTE_BOOKING ]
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