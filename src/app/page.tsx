import React, { useState, useEffect } from "react";
import { useVehicles, useSettings, useCreateInquiry } from "../utils/db";
import type { Vehicle } from "../utils/db";
import { StyleSwitcher } from "../components/StyleSwitcher";
import BookingModal from "../components/BookingModal";

// Import individual page designs
import CyberpunkDesign from "../components/styles/CyberpunkDesign";
import CyberpunkConvertDesign from "../components/styles/CyberpunkConvertDesign";
import LuxuryDesign from "../components/styles/LuxuryDesign";
import BrutalistDesign from "../components/styles/BrutalistDesign";
import MinimalistDesign from "../components/styles/MinimalistDesign";
import AdventureDesign from "../components/styles/AdventureDesign";
import HimalayanDarkDesign from "../components/styles/HimalayanDarkDesign";
import RetroExplorerDesign from "../components/styles/RetroExplorerDesign";
import CleanAppDesign from "../components/styles/CleanAppDesign";
import SleekMonoDesign from "../components/styles/SleekMonoDesign";
import SaaSDesign from "../components/styles/SaaSDesign";
import SilkRouteHeritageDesign from "../components/styles/SilkRouteHeritageDesign";
import MonsoonNoirDesign from "../components/styles/MonsoonNoirDesign";
import BrahmaputraSandsDesign from "../components/styles/BrahmaputraSandsDesign";
import BihuElectricDesign from "../components/styles/BihuElectricDesign";
import KazirangaSafariDesign from "../components/styles/KazirangaSafariDesign";
import AirportConciergeDesign from "../components/styles/AirportConciergeDesign";
import TeaGardenEscapeDesign from "../components/styles/TeaGardenEscapeDesign";
import ExecutiveTransferDesign from "../components/styles/ExecutiveTransferDesign";
import RoutePlannerDesign from "../components/styles/RoutePlannerDesign";
import NeumorphicDashboardDesign from "../components/styles/NeumorphicDashboardDesign";
import TerminalHackerDesign from "../components/styles/TerminalHackerDesign";

export default function LandingPage() {
  const { data: vehicles, isLoading: vehiclesLoading, error: vehiclesError } = useVehicles();
  const { data: settings, isLoading: settingsLoading, error: settingsError } = useSettings();
  const createInquiry = useCreateInquiry();

  // Selected Style State (defaulting to cyberpunk, updated from settings once loaded)
  const [currentStyle, setCurrentStyle] = useState<string>("cyberpunk");
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  
  // Viewport Preview Mode State ("desktop" | "mobile")
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");

  // Embedded Preview Mode State
  const [isEmbedded, setIsEmbedded] = useState<boolean>(false);
  const [isMobileScreen, setIsMobileScreen] = useState<boolean>(false);

  // Update theme when settings are loaded and check URL parameters
  useEffect(() => {
    if (settings?.defaultThemeStyle) {
      setCurrentStyle(settings.defaultThemeStyle);
    }

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const styleParam = params.get("style") || params.get("theme");
      if (styleParam) {
        setCurrentStyle(styleParam);
      }
      const embedParam = params.get("embed") === "true";
      setIsEmbedded(embedParam);

      const handleResize = () => {
        setIsMobileScreen(window.innerWidth < 768);
      };
      handleResize();
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, [settings]);

  if (vehiclesLoading || settingsLoading) {
    return (
      <div className="bg-black min-h-screen flex flex-col items-center justify-center text-white font-mono gap-4">
        {/* Fast-spinning custom loader for perceived performance */}
        <div className="w-10 h-10 border-2 border-[#FF6500] border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs uppercase tracking-widest text-neutral-400">Loading Axon Systems...</p>
      </div>
    );
  }

  if (vehiclesError || settingsError || !vehicles || !settings) {
    return (
      <div className="bg-black min-h-screen flex flex-col items-center justify-center text-red-500 font-mono gap-4 p-6 text-center">
        <h2 className="text-xl font-bold uppercase tracking-widest">Initialization Failure</h2>
        <p className="text-xs text-neutral-400 max-w-md leading-relaxed">
          {vehiclesError?.message || settingsError?.message || "Failed to establish local query connection."}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="border border-red-500/50 hover:border-red-500 text-red-500 px-6 py-2 rounded text-xs uppercase tracking-widest transition-colors mt-4"
        >
          Reboot System
        </button>
      </div>
    );
  }

  // Handle Contact Inquiries
  const handleContactSubmit = (inquiry: { name: string; phone: string; email?: string; message: string }) => {
    createInquiry.mutate(inquiry);
  };

  // Switcher design mapper
  const renderSelectedDesign = () => {
    const props = {
      vehicles,
      settings,
      onBookClick: (v: Vehicle) => setSelectedVehicle(v),
      onContactSubmit: handleContactSubmit,
    };

    switch (currentStyle) {
      case "cyberpunk":
        return <CyberpunkDesign {...props} />;
      case "cyberpunk_convert":
        return <CyberpunkConvertDesign {...props} />;
      case "luxury":
        return <LuxuryDesign {...props} />;
      case "brutalist":
        return <BrutalistDesign {...props} />;
      case "minimalist":
        return <MinimalistDesign {...props} />;
      case "adventure":
        return <AdventureDesign {...props} />;
      case "himalayan_dark":
        return <HimalayanDarkDesign {...props} />;
      case "retro_explorer":
        return <RetroExplorerDesign {...props} />;
      case "clean_app":
        return <CleanAppDesign {...props} />;
      case "sleek_mono":
        return <SleekMonoDesign {...props} />;
      case "saas":
        return <SaaSDesign {...props} />;
      case "silk_route":
        return <SilkRouteHeritageDesign {...props} />;
      case "monsoon_noir":
        return <MonsoonNoirDesign {...props} />;
      case "brahmaputra_sands":
        return <BrahmaputraSandsDesign {...props} />;
      case "bihu_electric":
        return <BihuElectricDesign {...props} />;
      case "kaziranga_safari":
        return <KazirangaSafariDesign {...props} />;
      case "airport_concierge":
        return <AirportConciergeDesign {...props} />;
      case "tea_garden_escape":
        return <TeaGardenEscapeDesign {...props} />;
      case "executive_transfer":
        return <ExecutiveTransferDesign {...props} />;
      case "route_planner":
        return <RoutePlannerDesign {...props} />;
      case "neumorphic":
        return <NeumorphicDashboardDesign {...props} />;
      case "terminal":
        return <TerminalHackerDesign {...props} />;
      default:
        return <CyberpunkDesign {...props} />;
    }
  };

  // If embedded (e.g. inside an iframe), render clean screen content
  if (isEmbedded) {
    return (
      <>
        {renderSelectedDesign()}
        {selectedVehicle && (
          <BookingModal vehicle={selectedVehicle} onClose={() => setSelectedVehicle(null)} />
        )}
      </>
    );
  }

  // Render Layout Wrapper based on Preview Viewport Mode
  if (previewMode === "mobile" && !isMobileScreen) {
    return (
      <div className="min-h-screen bg-[#0A0F1D] flex flex-col items-center justify-start py-8 px-4 selection:bg-[#FF6500] selection:text-black overflow-y-auto">
        {/* Floating Switcher Bar */}
        <StyleSwitcher 
          currentStyle={currentStyle} 
          onStyleChange={(id) => setCurrentStyle(id)} 
          previewMode={previewMode}
          onPreviewModeChange={setPreviewMode}
        />
        
        {/* Mobile Viewport Phone Mockup. The iframe itself is exactly 393x852. */}
        <div className="relative mx-auto mt-20 shadow-[0_25px_60px_rgba(0,0,0,0.85)] border-[12px] border-slate-900 rounded-[45px] bg-black overflow-hidden flex flex-col ring-1 ring-white/10 shrink-0">
          {/* Simulated hardware camera notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-6 bg-slate-900 rounded-b-2xl z-50 flex items-center justify-center gap-1.5 px-3">
            <div className="w-2.5 h-2.5 rounded-full bg-black border border-white/5"></div>
            <div className="w-10 h-1 bg-black/60 rounded"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]/40 animate-pulse"></div>
          </div>
          
          {/* Interactive exact mobile viewport */}
          <div className="relative overflow-hidden bg-black" style={{ width: 393, height: 852 }}>
            <iframe
              src={`/?embed=true&style=${currentStyle}`}
              title="Exact mobile preview"
              className="h-full w-full border-0"
            />
          </div>
          
          {/* Simulated iOS Bottom Home swipe line */}
          <div className="h-6 bg-black flex items-center justify-center pb-2 shrink-0 z-40">
            <div className="w-28 h-1 bg-white/30 rounded-full"></div>
          </div>
        </div>

        {/* Small Helper banner below the device */}
        <div className="mt-6 text-center text-xs text-slate-500 font-mono">
          <p>Viewing exact 393×852 mobile viewport inside the device frame</p>
          <p className="mt-1 opacity-50">CSS breakpoints now see the same width a real phone would report</p>
        </div>

        {/* Bookings Modal Overlay */}
        {selectedVehicle && (
          <BookingModal vehicle={selectedVehicle} onClose={() => setSelectedVehicle(null)} />
        )}
      </div>
    );
  }

  // Desktop/Fullscreen mode
  return (
    <>
      {/* Floating Theme / Style Selector Widget */}
      <StyleSwitcher 
        currentStyle={currentStyle} 
        onStyleChange={(id) => setCurrentStyle(id)} 
        previewMode={previewMode}
        onPreviewModeChange={setPreviewMode}
      />

      {/* Selected Style Landing Page */}
      {renderSelectedDesign()}

      {/* Booking Form Overlay Modal */}
      {selectedVehicle && (
        <BookingModal vehicle={selectedVehicle} onClose={() => setSelectedVehicle(null)} />
      )}
    </>
  );
}
