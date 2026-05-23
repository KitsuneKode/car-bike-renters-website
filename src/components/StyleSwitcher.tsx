import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { IconPalette, IconChevronDown, IconCheck, IconX } from "./TablerIcons";

export interface StyleOption {
  id: string;
  name: string;
  tagline: string;
  description: string;
  primaryColor: string;
  textColor: string;
  font: string;
}

export const STYLE_OPTIONS: StyleOption[] = [
  {
    id: "cyberpunk",
    name: "Cyberpunk Original",
    tagline: "Futuristic neon dark theme",
    description: "Futuristic dark aesthetics, laser orange accents, and high-tech telemetry monitors.",
    primaryColor: "bg-[#FF6500]",
    textColor: "text-[#FF6500]",
    font: "font-space-grotesk font-black",
  },
  {
    id: "cyberpunk_convert",
    name: "Cyberpunk Conversion",
    tagline: "Neon cyan & high trust features",
    description: "Highly optimized cyberpunk conversion flow with active telemetry, FAQs, and trust badges.",
    primaryColor: "bg-[#00F0FF]",
    textColor: "text-[#00F0FF]",
    font: "font-mono font-bold",
  },
  {
    id: "luxury",
    name: "Luxury Editorial",
    tagline: "Cinematic, classic serif",
    description: "Warm sand/charcoal hues, high-contrast serif headers, and spacious premium catalog columns.",
    primaryColor: "bg-[#D4AF37]",
    textColor: "text-[#D4AF37]",
    font: "font-young-serif font-light",
  },
  {
    id: "brutalist",
    name: "Neo-Brutalist",
    tagline: "Raw, monospaced offset",
    description: "Thick solid-black borders, offset shadow hover translations, and bold high-contrast banners.",
    primaryColor: "bg-[#FFE600]",
    textColor: "text-black",
    font: "font-mono font-bold",
  },
  {
    id: "minimalist",
    name: "Glassmorphic",
    tagline: "Ultra-clean frosted panes",
    description: "Frosted glass container overlays, ambient blur backdrops, and modern thin outlines.",
    primaryColor: "bg-[#38BDF8]",
    textColor: "text-[#38BDF8]",
    font: "font-outfit font-extralight",
  },
  {
    id: "adventure",
    name: "Himalayan Forest (Light)",
    tagline: "Organic earthy expedition",
    description: "Warm forest greens, earth-brown clay accents, soft serif fonts, and expedition headers.",
    primaryColor: "bg-[#1E3F20]",
    textColor: "text-[#8BA888]",
    font: "font-serif font-medium",
  },
  {
    id: "himalayan_dark",
    name: "Himalayan Midnight (Dark)",
    tagline: "Campfire amber & spruce dark",
    description: "Campfire orange accents on spruce dark backdrops. Deep wilderness adventure vibe.",
    primaryColor: "bg-[#E07A5F]",
    textColor: "text-[#F4A261]",
    font: "font-serif font-bold",
  },
  {
    id: "retro_explorer",
    name: "Retro Off-Road",
    tagline: "Vintage petrol explorer style",
    description: "Warm vintage cream backdrop, camping badge stamps, sage green margins, and retro fonts.",
    primaryColor: "bg-[#B85C38]",
    textColor: "text-[#B85C38]",
    font: "font-serif font-bold",
  },
  {
    id: "clean_app",
    name: "Clean Travel App UI",
    tagline: "Airbnb-style mobile-first iOS",
    description: "Crisp white panels, cobalt blue buttons, horizontal carousels, and sticky mobile booking controls.",
    primaryColor: "bg-[#2563EB]",
    textColor: "text-[#2563EB]",
    font: "font-sans font-bold",
  },
  {
    id: "sleek_mono",
    name: "Sleek Bold Mono",
    tagline: "Monochrome high-fashion look",
    description: "High-contrast stark white and black layouts. Clean spacing, massive headers, absolute focus.",
    primaryColor: "bg-white",
    textColor: "text-white",
    font: "font-mono font-black",
  },
  {
    id: "saas",
    name: "Trust SaaS",
    tagline: "Corporate conversion focus",
    description: "Clean Indigo branding, structured list views, rental calculator widgets, and trust flags.",
    primaryColor: "bg-[#4F46E5]",
    textColor: "text-[#4F46E5]",
    font: "font-sans font-bold",
  },
  {
    id: "silk_route",
    name: "Silk Route Heritage",
    tagline: "Assam Muga silk inspired",
    description: "Deep amber, raw umber, and ivory tones with ornate borders and editorial magazine layout inspired by Assamese heritage.",
    primaryColor: "bg-[#8B4513]",
    textColor: "text-[#8B4513]",
    font: "font-playfair-display font-bold",
  },
  {
    id: "monsoon_noir",
    name: "Monsoon Noir",
    tagline: "Dark stormy cinematic",
    description: "Dark charcoal, rain-slicked slate, and electric teal accents. Cinematic monsoon atmosphere with moody aesthetics.",
    primaryColor: "bg-[#00D4AA]",
    textColor: "text-[#00D4AA]",
    font: "font-eb-garamond font-bold",
  },
  {
    id: "brahmaputra_sands",
    name: "Brahmaputra Sands",
    tagline: "River delta expedition",
    description: "Warm sand, terracotta, and river indigo palette with topographic patterns and sun-bleached photography.",
    primaryColor: "bg-[#C75B39]",
    textColor: "text-[#C75B39]",
    font: "font-bebas-neue",
  },
  {
    id: "bihu_electric",
    name: "Bihu Electric",
    tagline: "Festival street energy",
    description: "Deep indigo night sky with neon magenta, acid green, and saffron. Geometric folk patterns and diagonal layouts.",
    primaryColor: "bg-[#FF006E]",
    textColor: "text-[#FF006E]",
    font: "font-rubik-mono-one",
  },
  {
    id: "kaziranga_safari",
    name: "Kaziranga Safari",
    tagline: "Safari expedition ready",
    description: "Dusty khaki, deep olive, and warm brown tones. Expedition badges, coordinates strip, and safari-ready aesthetics.",
    primaryColor: "bg-[#8B6914]",
    textColor: "text-[#8B6914]",
    font: "font-ibarra-real-nova font-bold",
  },
  {
    id: "airport_concierge",
    name: "Airport Concierge",
    tagline: "Arrivals-first premium booking",
    description: "Warm editorial airport handoff flow with fast trust proof, one strong vehicle recommendation, and callback capture.",
    primaryColor: "bg-[#9A5A20]",
    textColor: "text-[#9A5A20]",
    font: "font-sans font-black",
  },
  {
    id: "tea_garden_escape",
    name: "Tea Garden Escape",
    tagline: "Premium weekend journey",
    description: "Soft green luxury travel page for Kaziranga, Shillong, Cherrapunji, and tea-garden routes.",
    primaryColor: "bg-[#55704A]",
    textColor: "text-[#55704A]",
    font: "font-serif font-bold",
  },
  {
    id: "executive_transfer",
    name: "Executive Transfer",
    tagline: "VIP and corporate rentals",
    description: "Restrained black-car style page for premium SUV bookings, airport transfers, and business movement.",
    primaryColor: "bg-[#C9A66B]",
    textColor: "text-[#C9A66B]",
    font: "font-sans font-black",
  },
  {
    id: "route_planner",
    name: "Route Planner",
    tagline: "Trip-first conversion flow",
    description: "Destination-intent booking page that sells the route first and recommends the right vehicle second.",
    primaryColor: "bg-[#A94724]",
    textColor: "text-[#A94724]",
    font: "font-sans font-black",
  },
  {
    id: "neumorphic",
    name: "Soft Neumorphism",
    tagline: "Extruded 3D UI surfaces",
    description: "Soft tactile interface with extruded and indented physical elements using bright clay tones.",
    primaryColor: "bg-[#e0e5ec]",
    textColor: "text-[#5e66ff]",
    font: "font-sans",
  },
  {
    id: "terminal",
    name: "Terminal CLI",
    tagline: "Hacker / Developer raw output",
    description: "Monospaced green-on-black terminal output with bracketed UI elements and stark command-line aesthetics.",
    primaryColor: "bg-[#0f0]",
    textColor: "text-[#0f0]",
    font: "font-mono font-bold",
  },
];

interface StyleSwitcherProps {
  currentStyle: string;
  onStyleChange: (styleId: string) => void;
  previewMode: "desktop" | "mobile";
  onPreviewModeChange: (mode: "desktop" | "mobile") => void;
}

export const StyleSwitcher: React.FC<StyleSwitcherProps> = ({
  currentStyle,
  onStyleChange,
  previewMode,
  onPreviewModeChange,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  
  const activeOption = STYLE_OPTIONS.find((o) => o.id === currentStyle) || STYLE_OPTIONS[0];

  return (
    <>
      {/* 1. Desktop Style Switcher Bar */}
      <div className="hidden md:block fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[92%] max-w-lg font-sans">
        <div className="bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden">
          {/* Main Header / Switcher Panel */}
          <div className="flex items-center justify-between border-b border-white/5">
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex-1 px-4 py-3.5 flex items-center justify-between text-left transition-all duration-150 hover:bg-white/5 active:scale-[0.98]"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/10 rounded-xl text-white">
                  <IconPalette size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
                    Active Aesthetic Selector
                  </p>
                  <h4 className="text-white font-bold text-sm flex items-center gap-1.5">
                    <span>{activeOption.name}</span>
                    <span className="text-[10px] text-white/50 font-normal">({activeOption.tagline})</span>
                  </h4>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[9px] bg-[#FF6500]/20 text-[#FF6500] font-black uppercase tracking-wider px-2 py-0.5 rounded border border-[#FF6500]/30">
                  {STYLE_OPTIONS.length} Themes
                </span>
                <div className={`text-white/60 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}>
                  <IconChevronDown size={16} />
                </div>
              </div>
            </button>

            {/* Viewport Frame Toggle Controller (Only on Desktop) */}
            <div className="flex items-center gap-1 px-3 py-2 border-l border-white/5 bg-white/5">
              <button
                onClick={() => onPreviewModeChange("desktop")}
                className={`p-1.5 rounded-lg text-xs font-bold transition-all duration-150 active:scale-[0.97] flex items-center gap-1 ${
                  previewMode === "desktop"
                    ? "bg-white text-black"
                    : "text-white/60 hover:text-white"
                }`}
                title="Desktop Fullscreen"
              >
                💻 <span className="hidden lg:inline">Full</span>
              </button>
              <button
                onClick={() => onPreviewModeChange("mobile")}
                className={`p-1.5 rounded-lg text-xs font-bold transition-all duration-150 active:scale-[0.97] flex items-center gap-1 ${
                  previewMode === "mobile"
                    ? "bg-white text-black"
                    : "text-white/60 hover:text-white"
                }`}
                title="Mobile Device Preview"
              >
                📱 <span className="hidden lg:inline">Mobile</span>
              </button>
            </div>
          </div>

          {/* Dropdown Options for Desktop */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="bg-[#0A0A0A]/95 overflow-hidden border-t border-white/5"
              >
                <div className="p-3 grid grid-cols-1 gap-2 max-h-[320px] overflow-y-auto">
                  {STYLE_OPTIONS.map((option) => {
                    const isSelected = option.id === currentStyle;
                    return (
                      <button
                        key={option.id}
                        onClick={() => {
                          onStyleChange(option.id);
                          setExpanded(false);
                        }}
                        className={`flex items-start gap-3 p-3 rounded-xl text-left transition-all duration-150 relative ${
                          isSelected
                            ? "bg-white/10 border border-white/20"
                            : "bg-transparent border border-transparent hover:bg-white/5 hover:border-white/5"
                        }`}
                      >
                        <div className={`w-3 h-3 rounded-full mt-1 shrink-0 ${option.primaryColor}`} />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-white font-bold text-xs">{option.name}</span>
                            {isSelected && (
                              <span className="text-white">
                                <IconCheck size={14} />
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-white/70 mt-0.5">{option.tagline}</p>
                          <p className="text-[10px] text-white/40 mt-1 leading-normal font-light">
                            {option.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}

                  <a
                    href="/admin"
                    className="mt-2 flex items-center justify-center gap-2 p-3 bg-[#FF6500]/10 border border-[#FF6500]/30 hover:bg-[#FF6500]/25 text-[#FF6500] rounded-xl text-xs font-bold transition-all duration-150 active:scale-[0.98]"
                  >
                    ⚙️ Open Admin CRM & Listings Manager
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 2. Mobile Floating Action Button (FAB) */}
      <button
        onClick={() => setMobileDrawerOpen(true)}
        className="md:hidden fixed bottom-6 right-6 z-50 w-14 h-14 bg-black border border-white/10 text-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.5)] active:scale-95 transition-all focus:outline-none"
        style={{ touchAction: "manipulation" }}
      >
        <div className="p-3 bg-white/10 rounded-full">
          <IconPalette size={22} className="text-[#FF6500]" />
        </div>
      </button>

      {/* 3. Mobile Bottom Sheet Drawer */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <>
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileDrawerOpen(false)}
              className="md:hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />

            {/* Bottom Drawer */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="md:hidden fixed bottom-0 left-0 right-0 max-h-[85vh] bg-[#090A0C] border-t border-white/10 rounded-t-[2rem] p-6 z-50 overflow-y-auto font-sans flex flex-col shadow-[0_-20px_50px_rgba(0,0,0,0.6)]"
            >
              {/* Drag Handle Indicator */}
              <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-5 shrink-0" />

              {/* Drawer Header */}
              <div className="flex items-center justify-between mb-4 shrink-0">
                <div>
                  <h3 className="text-white font-black text-lg tracking-tight">Select Design Style</h3>
                  <p className="text-xs text-neutral-400 font-light mt-0.5">Choose layout template for Assam expedition rides</p>
                </div>
                <button
                  onClick={() => setMobileDrawerOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/80 active:scale-90 transition-transform"
                >
                  <IconX size={16} />
                </button>
              </div>

              {/* Theme Grid in Drawer */}
              <div className="space-y-2 overflow-y-auto flex-1 pb-4 scrollbar-none pr-1">
                {STYLE_OPTIONS.map((option) => {
                  const isSelected = option.id === currentStyle;
                  return (
                    <button
                      key={option.id}
                      onClick={() => {
                        onStyleChange(option.id);
                        setMobileDrawerOpen(false);
                      }}
                      className={`w-full flex items-start gap-3 p-3.5 rounded-2xl text-left transition-all duration-150 border ${
                        isSelected
                          ? "bg-white/10 border-white/20 shadow-md"
                          : "bg-white/5 border-transparent active:bg-white/10"
                      }`}
                      style={{ touchAction: "manipulation" }}
                    >
                      <div className={`w-3 h-3 rounded-full mt-1.5 shrink-0 ${option.primaryColor}`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-white font-bold text-xs truncate">{option.name}</span>
                          {isSelected && (
                            <span className="text-white shrink-0">
                              <IconCheck size={14} className="text-emerald-400" />
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-white/60 truncate mt-0.5 font-light">{option.tagline}</p>
                      </div>
                    </button>
                  );
                })}

                {/* Direct Link to Admin */}
                <a
                  href="/admin"
                  className="flex items-center justify-center gap-2 p-4 bg-[#FF6500] hover:bg-orange-500 text-black rounded-2xl text-xs font-black uppercase tracking-wider transition-all active:scale-[0.98] w-full text-center mt-3 shadow-md"
                  style={{ touchAction: "manipulation" }}
                >
                  ⚙️ Open Admin Dashboard
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
