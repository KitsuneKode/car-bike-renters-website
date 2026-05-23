import React from "react";
import type { Vehicle, SiteSettings } from "../../utils/db";

export default function NeumorphicDashboardDesign({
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
    <div className="min-h-screen bg-[#e0e5ec] text-[#4a4a4a] font-sans pb-20">
      <header className="p-8 flex items-center justify-between shadow-[8px_8px_16px_#b8bcc2,-8px_-8px_16px_#ffffff] rounded-b-3xl mb-12">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#2d2d2d] drop-shadow-sm">
          {settings.businessName}
        </h1>
        <div className="flex gap-4">
          <button className="px-6 py-2 rounded-full bg-[#e0e5ec] shadow-[5px_5px_10px_#b8bcc2,-5px_-5px_10px_#ffffff] font-bold text-sm text-[#4a4a4a] transition-all active:shadow-[inset_5px_5px_10px_#b8bcc2,inset_-5px_-5px_10px_#ffffff]">
            Home
          </button>
          <button className="px-6 py-2 rounded-full bg-[#e0e5ec] shadow-[5px_5px_10px_#b8bcc2,-5px_-5px_10px_#ffffff] font-bold text-sm text-[#4a4a4a] transition-all active:shadow-[inset_5px_5px_10px_#b8bcc2,inset_-5px_-5px_10px_#ffffff]">
            Fleet
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {vehicles.map((v) => (
          <div
            key={v.id}
            className="p-6 rounded-3xl bg-[#e0e5ec] shadow-[10px_10px_20px_#b8bcc2,-10px_-10px_20px_#ffffff] flex flex-col gap-6"
          >
            <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-[inset_5px_5px_10px_#b8bcc2,inset_-5px_-5px_10px_#ffffff] relative">
              <img
                src={v.imageUrl || "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800"}
                alt={v.make}
                className="w-full h-full object-cover mix-blend-multiply opacity-80"
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#2d2d2d] mb-1">{v.make} {v.model}</h2>
              <p className="text-sm font-medium opacity-70 mb-4">{v.category} • {v.transmission}</p>
              
              <div className="flex justify-between items-center mt-6">
                <span className="text-xl font-black text-[#5e66ff]">
                  ₹{v.dailyRate}
                  <span className="text-sm font-normal text-[#4a4a4a]">/day</span>
                </span>
                <button
                  onClick={() => onBookClick(v)}
                  className="px-6 py-3 rounded-xl bg-[#e0e5ec] text-[#5e66ff] font-bold shadow-[5px_5px_10px_#b8bcc2,-5px_-5px_10px_#ffffff] transition-all active:shadow-[inset_5px_5px_10px_#b8bcc2,inset_-5px_-5px_10px_#ffffff]"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}