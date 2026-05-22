import React, { useState, useEffect, useRef } from "react";
import { STYLE_OPTIONS } from "../../components/StyleSwitcher";
import type { StyleOption } from "../../components/StyleSwitcher";
import {
  IconPalette,
  IconCheck,
  IconX,
  IconArrowRight,
  IconChevronDown,
  IconSettings,
  IconDashboard,
  IconCalendar,
} from "../../components/TablerIcons";

const VIEWPORTS = [
  { id: "iphone-se", name: "iPhone SE", width: 375, height: 667, label: "Compact Phone (375 × 667)" },
  { id: "iphone-14-pro", name: "iPhone 14 Pro", width: 393, height: 852, label: "Modern Flagship (393 × 852)" },
  { id: "pixel-7", name: "Pixel 7", width: 412, height: 915, label: "Tall Android (412 × 915)" },
  { id: "ipad-mini", name: "iPad Mini", width: 768, height: 1024, label: "Compact Tablet (768 × 1024)" },
];

export default function MockupStudio() {
  const [currentPage, setCurrentPage] = useState<"landing" | "admin">("landing");
  const [selectedStyle, setSelectedStyle] = useState<string>("cyberpunk");
  const [selectedAdminTab, setSelectedAdminTab] = useState<string>("analytics");
  const [viewport, setViewport] = useState(VIEWPORTS[1]); // Default iPhone 14 Pro
  const [orientation, setOrientation] = useState<"portrait" | "landscape">("portrait");
  const [viewMode, setViewMode] = useState<"single" | "compare">("single");
  const [iframeLoading, setIframeLoading] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Trigger reloading loader state when preview targets change
  useEffect(() => {
    setIframeLoading(true);
  }, [currentPage, selectedStyle, selectedAdminTab, viewport, orientation]);

  // Construct iframe URLs
  const getIframeUrl = (styleId: string) => {
    if (currentPage === "landing") {
      return `/?embed=true&style=${styleId}`;
    } else {
      return `/admin?embed=true&tab=${selectedAdminTab}`;
    }
  };

  // 5 Key Converting Styles for Side-by-Side Comparison Mode
  const COMPARE_STYLES = [
    { id: "cyberpunk", name: "Cyberpunk", color: "from-[#FF6500] to-amber-500" },
    { id: "himalayan_dark", name: "Himalayan Midnight", color: "from-[#E07A5F] to-emerald-900" },
    { id: "luxury", name: "Luxury Editorial", color: "from-[#D4AF37] to-neutral-900" },
    { id: "clean_app", name: "Travel App UI", color: "from-blue-600 to-indigo-400" },
    { id: "saas", name: "Trust SaaS", color: "from-indigo-600 to-indigo-900" },
  ];

  // Adjust dimensions based on orientation
  const frameWidth = orientation === "portrait" ? viewport.width : viewport.height;
  const frameHeight = orientation === "portrait" ? viewport.height : viewport.width;

  return (
    <div className="bg-[#07090E] min-h-screen text-[#ECEFF1] font-sans flex flex-col lg:flex-row overflow-hidden selection:bg-[#FF6500] selection:text-black">
      {/* HTML Metadata via React Router links/meta structure can be defined, or custom head updates */}
      <title>AXON Mockup Studio - Mobile Experience Simulator</title>
      <meta name="description" content="Interactive design validation, layout comparisons, and mobile view optimization for Guwahati's premier car & bike rental fleet." />

      {/* 1. Left Control Panel */}
      <aside className="lg:w-80 bg-[#0B0D13] border-b lg:border-b-0 lg:border-r border-white/5 flex flex-col h-auto lg:h-screen shrink-0 overflow-y-auto">
        {/* Studio Branding */}
        <div className="p-6 border-b border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#FF6500] to-amber-500 flex items-center justify-center text-black font-black text-base">
              M
            </div>
            <div>
              <h1 className="text-sm font-black tracking-wider uppercase text-white">AXON Mockup Studio</h1>
              <p className="text-[10px] text-neutral-400">Mobile Experience & Flow Simulator</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Target Page Selector */}
          <div className="space-y-2">
            <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-extrabold block">
              — Target Preview Route
            </label>
            <div className="flex bg-black/40 p-1 rounded-xl border border-white/5 gap-1">
              <button
                onClick={() => {
                  setCurrentPage("landing");
                  setViewMode("single");
                }}
                className={`flex-1 py-2 text-center text-xs font-bold rounded-lg transition-all ${
                  currentPage === "landing" ? "bg-white text-black" : "text-neutral-400 hover:text-white"
                }`}
                style={{ touchAction: "manipulation" }}
              >
                Landing Page
              </button>
              <button
                onClick={() => {
                  setCurrentPage("admin");
                  setViewMode("single");
                }}
                className={`flex-1 py-2 text-center text-xs font-bold rounded-lg transition-all ${
                  currentPage === "admin" ? "bg-white text-black" : "text-neutral-400 hover:text-white"
                }`}
                style={{ touchAction: "manipulation" }}
              >
                Admin CRM Panel
              </button>
            </div>
          </div>

          {/* View Mode Selector */}
          {currentPage === "landing" && (
            <div className="space-y-2">
              <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-extrabold block">
                — Simulation View Mode
              </label>
              <div className="grid grid-cols-2 bg-black/40 p-1 rounded-xl border border-white/5 gap-1">
                <button
                  onClick={() => setViewMode("single")}
                  className={`py-2 text-center text-xs font-bold rounded-lg transition-all ${
                    viewMode === "single" ? "bg-[#FF6500] text-black" : "text-neutral-400 hover:text-white"
                  }`}
                  style={{ touchAction: "manipulation" }}
                >
                  Single Device
                </button>
                <button
                  onClick={() => setViewMode("compare")}
                  className={`py-2 text-center text-xs font-bold rounded-lg transition-all ${
                    viewMode === "compare" ? "bg-[#FF6500] text-black" : "text-neutral-400 hover:text-white"
                  }`}
                  style={{ touchAction: "manipulation" }}
                >
                  Compare Grid
                </button>
              </div>
            </div>
          )}

          {/* Conditional Style Selector (Single Mode Landing) */}
          {currentPage === "landing" && viewMode === "single" && (
            <div className="space-y-2">
              <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-extrabold block">
                — Select Design Layout ({STYLE_OPTIONS.length})
              </label>
              <div className="space-y-1.5 max-h-[220px] overflow-y-auto pr-1">
                {STYLE_OPTIONS.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style.id)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-left text-xs transition-all ${
                      selectedStyle === style.id
                        ? "bg-white/10 border-white/20 text-white font-bold"
                        : "bg-black/20 border-transparent text-neutral-400 hover:bg-white/5 hover:text-white"
                    }`}
                    style={{ touchAction: "manipulation" }}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-2.5 h-2.5 rounded-full ${style.primaryColor}`} />
                      <span className="truncate max-w-[170px]">{style.name}</span>
                    </div>
                    {selectedStyle === style.id && <IconCheck size={14} className="text-[#FF6500]" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Conditional Admin Tab Selector (Single Mode Admin) */}
          {currentPage === "admin" && (
            <div className="space-y-2">
              <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-extrabold block">
                — Admin CRM Sections
              </label>
              <div className="space-y-1.5">
                {[
                  { id: "analytics", name: "Operations Analytics", icon: <IconDashboard size={14} /> },
                  { id: "bookings", name: "Bookings Manager", icon: <IconCalendar size={14} /> },
                  { id: "fleet", name: "Fleet Listings", icon: <IconSettings size={14} /> },
                  { id: "inquiries", name: "Contact Inquiries", icon: <IconSettings size={14} /> },
                  { id: "settings", name: "Global Content CRM", icon: <IconSettings size={14} /> },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedAdminTab(tab.id)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-left text-xs transition-all ${
                      selectedAdminTab === tab.id
                        ? "bg-[#FF6500]/10 border-[#FF6500]/30 text-white font-bold"
                        : "bg-black/20 border-transparent text-neutral-400 hover:bg-white/5 hover:text-white"
                    }`}
                    style={{ touchAction: "manipulation" }}
                  >
                    <span className="flex items-center gap-2">
                      {tab.icon}
                      <span>{tab.name}</span>
                    </span>
                    {selectedAdminTab === tab.id && <IconCheck size={14} className="text-[#FF6500]" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Device Profile Controls (Only Single Mode) */}
          {viewMode === "single" && (
            <>
              {/* Viewports */}
              <div className="space-y-2">
                <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-extrabold block">
                  — Device Viewport size
                </label>
                <div className="space-y-1.5">
                  {VIEWPORTS.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setViewport(v)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-left text-xs transition-all ${
                        viewport.id === v.id
                          ? "bg-white/10 border-white/20 text-white font-bold"
                          : "bg-black/20 border-transparent text-neutral-400 hover:bg-white/5 hover:text-white"
                      }`}
                      style={{ touchAction: "manipulation" }}
                    >
                      <span className="truncate">{v.name}</span>
                      <span className="text-[10px] opacity-60 font-mono">
                        {v.width}×{v.height}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Orientation */}
              <div className="space-y-2">
                <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-extrabold block">
                  — Screen Orientation
                </label>
                <div className="grid grid-cols-2 bg-black/40 p-1 rounded-xl border border-white/5 gap-1">
                  <button
                    onClick={() => setOrientation("portrait")}
                    className={`py-1.5 text-center text-xs font-bold rounded-lg transition-all ${
                      orientation === "portrait" ? "bg-white text-black" : "text-neutral-400 hover:text-white"
                    }`}
                    style={{ touchAction: "manipulation" }}
                  >
                    Portrait
                  </button>
                  <button
                    onClick={() => setOrientation("landscape")}
                    className={`py-1.5 text-center text-xs font-bold rounded-lg transition-all ${
                      orientation === "landscape" ? "bg-white text-black" : "text-neutral-400 hover:text-white"
                    }`}
                    style={{ touchAction: "manipulation" }}
                  >
                    Landscape
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Back Link to Live Hub */}
        <div className="mt-auto p-6 border-t border-white/5 space-y-2">
          <a
            href="/"
            className="w-full flex items-center justify-center gap-2 p-3 bg-white/5 hover:bg-white/10 text-white text-xs font-bold rounded-xl border border-white/5 active:scale-95 transition-all"
          >
            ← Back to Active Hub
          </a>
        </div>
      </aside>

      {/* 2. Main Simulator Showcase viewport */}
      <main className="flex-1 bg-[#080A0E] flex flex-col items-center justify-center p-6 lg:p-12 relative overflow-y-auto">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

        {viewMode === "single" ? (
          /* Single Simulated Device Viewport */
          <div className="flex flex-col items-center transition-all duration-300">
            {/* Target Label Header */}
            <div className="mb-6 text-center">
              <span className="text-[10px] bg-[#FF6500]/10 border border-[#FF6500]/30 text-[#FF6500] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                Simulating {currentPage === "landing" ? "Landing Page Design" : "Admin CRM Panel"}
              </span>
              <p className="text-xs text-neutral-400 mt-2 font-mono">
                {viewport.label} · {orientation.toUpperCase()}
              </p>
            </div>

            {/* Simulated Device Frame Chassis */}
            <div
              className="relative shadow-[0_25px_70px_rgba(0,0,0,0.9)] border-[12px] border-slate-900 rounded-[45px] bg-black flex flex-col ring-1 ring-white/10 transition-all duration-300 shrink-0"
              style={{
                width: `${frameWidth + 24}px`,
                height: `${frameHeight + 84}px`,
              }}
            >
              {/* Hardware Notch / Camera Island */}
              {orientation === "portrait" && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-2xl z-50 flex items-center justify-center gap-1.5 px-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-black border border-white/5"></div>
                  <div className="w-8 h-1 bg-black/60 rounded"></div>
                </div>
              )}

              {/* simulated OS Status Bar */}
              <div className="h-9 bg-black px-6 pt-2 flex items-center justify-between text-[10px] text-white/80 font-mono font-bold select-none shrink-0 z-40 border-b border-white/5">
                <span>09:41</span>
                <div className="flex items-center gap-1.5">
                  <span>📶 5G</span>
                  <span>🔋 99%</span>
                </div>
              </div>

              {/* Scrollable Frame Body Area */}
              <div className="flex-1 relative overflow-hidden bg-black">
                {/* Visual loading mask with blur to smooth state changes */}
                {iframeLoading && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-md z-40 flex flex-col items-center justify-center gap-3">
                    <div className="w-8 h-8 border-2 border-[#FF6500] border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-[10px] text-neutral-400 font-mono uppercase tracking-wider">Syncing Viewport...</p>
                  </div>
                )}

                <iframe
                  ref={iframeRef}
                  src={getIframeUrl(selectedStyle)}
                  onLoad={() => setIframeLoading(false)}
                  onError={() => setIframeLoading(false)}
                  className="w-full h-full border-0"
                  title="Mobile App Viewport Simulator"
                />
              </div>

              {/* Home indicator bar at bottom */}
              <div className="h-6 bg-black flex items-center justify-center pb-2 shrink-0 z-40">
                <div className="w-24 h-1 bg-white/20 rounded-full"></div>
              </div>
            </div>
          </div>
        ) : (
          /* Comparative Showcase Mode Grid */
          <div className="w-full max-w-7xl space-y-8 py-4">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-black text-white tracking-tight">Responsive Mobile Style Comparison</h2>
              <p className="text-xs text-neutral-400 max-w-lg mx-auto">
                Compare conversion rates and spacing distributions across the 5 primary mobile-first layout designs side-by-side.
              </p>
            </div>

            {/* Horizontal scrollable columns representing mobile screens */}
            <div className="flex gap-6 overflow-x-auto pb-8 pt-4 justify-start xl:justify-center scrollbar-thin">
              {COMPARE_STYLES.map((style) => (
                <div key={style.id} className="flex flex-col items-center shrink-0 space-y-4">
                  <div className="text-center">
                    <span className={`inline-block text-[10px] bg-gradient-to-tr ${style.color} text-black font-extrabold px-3 py-1 rounded-full uppercase tracking-wider`}>
                      {style.name}
                    </span>
                  </div>

                  {/* Mini device container */}
                  <div className="relative shadow-[0_20px_50px_rgba(0,0,0,0.8)] border-[8px] border-slate-900 rounded-[30px] bg-black w-[280px] h-[520px] overflow-hidden flex flex-col ring-1 ring-white/10">
                    {/* Tiny simulated iOS bar */}
                    <div className="h-6 bg-black px-4 pt-1 flex items-center justify-between text-[8px] text-white/50 font-mono select-none border-b border-white/5">
                      <span>09:41</span>
                      <span>🔋 99%</span>
                    </div>

                    <div className="flex-1 bg-black relative">
                      <iframe
                        src={`/?embed=true&style=${style.id}`}
                        className="w-full h-full border-0 pointer-events-none"
                        title={`Preview ${style.name}`}
                        onLoad={(e) => {
                          e.currentTarget.style.opacity = '1';
                          const spinner = e.currentTarget.nextElementSibling as HTMLElement | null;
                          if (spinner) spinner.style.display = 'none';
                        }}
                        style={{ opacity: 0, transition: 'opacity 0.3s' }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black pointer-events-none">
                        <div className="w-4 h-4 border border-[#FF6500]/40 border-t-[#FF6500] rounded-full animate-spin"></div>
                      </div>
                    </div>

                    <div className="h-4 bg-black flex items-center justify-center pb-1">
                      <div className="w-16 h-0.5 bg-white/10 rounded-full"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
