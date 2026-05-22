import React, { useState } from "react";
import {
  useVehicles,
  useAddVehicle,
  useUpdateVehicle,
  useDeleteVehicle,
  useBookings,
  useUpdateBooking,
  useInquiries,
  useSettings,
  useUpdateSettings,
} from "../../utils/db";
import type {
  Vehicle,
  Booking,
  Inquiry,
  SiteSettings,
} from "../../utils/db";
import {
  IconCar,
  IconTrash,
  IconEdit,
  IconPlus,
  IconCheck,
  IconX,
  IconSettings,
  IconCalendar,
  IconBrandWhatsapp,
  IconClock,
  IconDashboard,
  IconHelpCircle,
} from "../../components/TablerIcons";
import { toast } from "sonner";
import { STYLE_OPTIONS } from "../../components/StyleSwitcher";

export default function AdminCRM() {
  const [activeTab, setActiveTab] = useState<"bookings" | "fleet" | "settings" | "inquiries" | "analytics">("analytics");
  const [isEditingVehicle, setIsEditingVehicle] = useState<Vehicle | null>(null);
  const [isAddingVehicle, setIsAddingVehicle] = useState(false);
  const [bookingStatusFilter, setBookingStatusFilter] = useState<Booking["status"] | "all">("all");
  const [isEmbedded, setIsEmbedded] = useState<boolean>(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);

  // Parse query params on mount
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get("tab");
      if (tabParam && ["bookings", "fleet", "settings", "inquiries", "analytics"].includes(tabParam)) {
        setActiveTab(tabParam as any);
      }
      const embedParam = params.get("embed") === "true";
      setIsEmbedded(embedParam);
    }
  }, []);

  // Queries
  const { data: vehicles = [], isLoading: loadingVehicles } = useVehicles();
  const { data: bookings = [], isLoading: loadingBookings } = useBookings();
  const { data: inquiries = [], isLoading: loadingInquiries } = useInquiries();
  const { data: settings, isLoading: loadingSettings } = useSettings();

  // Mutations
  const addVehicleMutation = useAddVehicle();
  const updateVehicleMutation = useUpdateVehicle();
  const deleteVehicleMutation = useDeleteVehicle();
  const updateBookingMutation = useUpdateBooking();
  const updateSettingsMutation = useUpdateSettings();

  // Forms State
  const [vehicleForm, setVehicleForm] = useState<{
    name: string;
    subtitle: string;
    type: string;
    category: Vehicle["category"];
    image: string;
    pricePerDay: number;
    pricePerHour: number;
    minHours: number;
    features: string;
    seats: number;
    fuel: string;
    transmission: Vehicle["transmission"];
    location: string;
    tag: string;
  }>({
    name: "",
    subtitle: "",
    type: "SUV",
    category: "Cars",
    image: "",
    pricePerDay: 1500,
    pricePerHour: 200,
    minHours: 3,
    features: "ABS, GPS, Automatic",
    seats: 4,
    fuel: "Petrol",
    transmission: "Automatic",
    location: "Guwahati Hub",
    tag: "",
  });

  const [settingsForm, setSettingsForm] = useState<SiteSettings | null>(null);

  // Populate settings form once loaded
  React.useEffect(() => {
    if (settings && !settingsForm) {
      setSettingsForm(settings);
    }
  }, [settings, settingsForm]);

  // Handlers
  const handleSaveVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedVehicle = {
      name: vehicleForm.name,
      subtitle: vehicleForm.subtitle,
      type: vehicleForm.type,
      category: vehicleForm.category,
      image: vehicleForm.image || "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=600",
      pricePerDay: Number(vehicleForm.pricePerDay),
      pricePerHour: Number(vehicleForm.pricePerHour),
      minHours: Number(vehicleForm.minHours),
      features: vehicleForm.features.split(",").map((f) => f.trim()).filter(Boolean),
      seats: Number(vehicleForm.seats),
      fuel: vehicleForm.fuel,
      transmission: vehicleForm.transmission,
      location: vehicleForm.location,
      available: true,
      tag: vehicleForm.tag || null,
    };

    if (isEditingVehicle) {
      updateVehicleMutation.mutate(
        { ...formattedVehicle, id: isEditingVehicle.id, rating: isEditingVehicle.rating, reviews: isEditingVehicle.reviews },
        {
          onSuccess: () => {
            toast.success("Vehicle updated successfully!");
            setIsEditingVehicle(null);
          },
        }
      );
    } else {
      addVehicleMutation.mutate(formattedVehicle, {
        onSuccess: () => {
          toast.success("Vehicle added successfully!");
          setIsAddingVehicle(false);
          resetVehicleForm();
        },
      });
    }
  };

  const handleEditClick = (v: Vehicle) => {
    setIsEditingVehicle(v);
    setVehicleForm({
      name: v.name,
      subtitle: v.subtitle,
      type: v.type,
      category: v.category,
      image: v.image,
      pricePerDay: v.pricePerDay,
      pricePerHour: v.pricePerHour,
      minHours: v.minHours,
      features: v.features.join(", "),
      seats: v.seats,
      fuel: v.fuel,
      transmission: v.transmission,
      location: v.location,
      tag: v.tag || "",
    });
  };

  const handleDeleteClick = (id: number) => {
    setDeleteConfirmId(id);
  };

  const confirmDelete = () => {
    if (deleteConfirmId !== null) {
      deleteVehicleMutation.mutate(deleteConfirmId, {
        onSuccess: () => {
          toast.success("Vehicle deleted successfully.");
          setDeleteConfirmId(null);
        },
      });
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (settingsForm) {
      updateSettingsMutation.mutate(settingsForm, {
        onSuccess: () => {
          toast.success("Global content settings updated successfully!");
        },
      });
    }
  };

  const resetVehicleForm = () => {
    setVehicleForm({
      name: "",
      subtitle: "",
      type: "SUV",
      category: "Cars",
      image: "",
      pricePerDay: 1500,
      pricePerHour: 200,
      minHours: 3,
      features: "GPS, ABS, Deep Cleaned",
      seats: 4,
      fuel: "Petrol",
      transmission: "Automatic",
      location: "Guwahati Hub",
      tag: "",
    });
  };

  const handleBookingStatus = (id: string, status: Booking["status"]) => {
    updateBookingMutation.mutate(
      { id, status },
      {
        onSuccess: () => {
          toast.success(`Booking status updated to ${status}`);
        },
      }
    );
  };

  // Stats Calculation
  const totalRevenue = bookings
    .filter((b) => b.status === "approved" || b.status === "completed")
    .reduce((sum, b) => sum + (b.priceEstimate || 0), 0);
  const pendingBookingsCount = bookings.filter((b) => b.status === "pending").length;

  // Helper for generating pre-formatted WhatsApp dispatch links
  const getWhatsAppDispatchUrl = (booking: Booking) => {
    let msg = "";
    const cleanPhone = booking.customerPhone.replace(/[^0-9]/g, "");
    const destinationPhone = (cleanPhone.length === 10) ? `91${cleanPhone}` : cleanPhone;
    
    if (booking.status === "pending") {
      msg = `Hello ${booking.customerName}, we received your booking request ${booking.id} for ${booking.vehicleName} on ${booking.pickupDate}. Our team is reviewing the availability and will confirm shortly. Thanks!`;
    } else if (booking.status === "approved") {
      msg = `Hello ${booking.customerName}, your booking ${booking.id} for ${booking.vehicleName} on ${booking.pickupDate} is APPROVED! 🏍️ Please bring your valid Driving License & Aadhaar Card for verification at pickup. See you soon!`;
    } else if (booking.status === "completed") {
      msg = `Hello ${booking.customerName}, your ride for ${booking.vehicleName} (${booking.id}) has been marked as Completed! Hope you had an amazing trip. Please leave us a review. Safe travels!`;
    } else {
      msg = `Hello ${booking.customerName}, your booking request ${booking.id} for ${booking.vehicleName} has been cancelled. Please contact support if you have any questions.`;
    }
    
    return `https://wa.me/${destinationPhone}?text=${encodeURIComponent(msg)}`;
  };

  const filteredBookings = bookingStatusFilter === "all"
    ? bookings
    : bookings.filter((b) => b.status === bookingStatusFilter);

  const renderAnalyticsTab = () => {
    const paidBookings = bookings.filter((b) => b.status === "approved" || b.status === "completed");
    const abv = paidBookings.length > 0 ? totalRevenue / paidBookings.length : 0;
    const pendingCount = bookings.filter((b) => b.status === "pending").length;
    const approvedCount = bookings.filter((b) => b.status === "approved").length;
    
    // Utilization
    const getUtilizationData = (category: "Cars" | "Bikes" | "Scooters") => {
      const catVehicles = vehicles.filter(v => v.category === category);
      const total = catVehicles.length;
      const booked = catVehicles.filter(v => !v.available).length;
      const rate = total > 0 ? Math.round((booked / total) * 100) : 0;
      return { total, booked, rate };
    };

    const carsStats = getUtilizationData("Cars");
    const bikesStats = getUtilizationData("Bikes");
    const scootersStats = getUtilizationData("Scooters");

    const statusCounts = {
      pending: bookings.filter(b => b.status === "pending").length,
      approved: bookings.filter(b => b.status === "approved").length,
      completed: bookings.filter(b => b.status === "completed").length,
      cancelled: bookings.filter(b => b.status === "cancelled").length,
    };

    return (
      <div className="space-y-8 font-sans">
        {/* Header Summary */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
              <span>Operations Analytics</span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping inline-block" title="System online" />
            </h2>
            <p className="text-xs text-[#6F768B]">Real-time logistics control, inventory flow, and ticket stats for Guwahati Hub</p>
          </div>
          <div className="bg-[#121422] border border-[#1E2230] px-4 py-2.5 rounded-xl flex items-center gap-3">
            <span className="text-[10px] uppercase font-bold text-[#6F768B] tracking-wider">System State</span>
            <span className="text-[10px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider">
              Connected
            </span>
          </div>
        </div>

        {/* Analytics Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1 */}
          <div 
            className="bg-[#111320] border border-[#1E2230]/75 p-5 rounded-2xl relative overflow-hidden group hover:border-[#FF6500]/40 transition-all duration-300 hover:shadow-[0_0_25px_rgba(255,101,0,0.06)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF6500]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="absolute top-0 right-0 w-20 h-20 bg-[#FF6500]/5 rounded-bl-full pointer-events-none"></div>
            <div className="flex items-center justify-between">
              <p className="text-[10px] text-[#6F768B] font-extrabold uppercase tracking-widest">Gross Booked Value</p>
              <div className="text-[#6F768B]" title="Sum total of all reservations marked as Approved or Completed. Excludes pending and cancelled runs.">
                <IconHelpCircle size={12} />
              </div>
            </div>
            <p className="text-3xl font-black text-white mt-2">₹{totalRevenue.toLocaleString()}</p>
            <p className="text-[10px] text-emerald-400 mt-2 flex items-center gap-1">
              <span>📈 Live</span>
              <span className="text-[#6F768B]">from approved & completed rides</span>
            </p>
          </div>

          {/* Card 2 */}
          <div 
            className="bg-[#111320] border border-[#1E2230]/75 p-5 rounded-2xl relative overflow-hidden group hover:border-[#FF6500]/40 transition-all duration-300 hover:shadow-[0_0_25px_rgba(255,101,0,0.06)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/5 rounded-bl-full pointer-events-none"></div>
            <div className="flex items-center justify-between">
              <p className="text-[10px] text-[#6F768B] font-extrabold uppercase tracking-widest">Average Booking Ticket</p>
              <div className="text-[#6F768B]" title="Gross revenue divided by number of confirmed (approved/completed) bookings. Indicates client ticket size.">
                <IconHelpCircle size={12} />
              </div>
            </div>
            <p className="text-3xl font-black text-white mt-2">₹{Math.round(abv).toLocaleString()}</p>
            <p className="text-[10px] text-blue-400 mt-2 flex items-center gap-1">
              <span>🎟 ABV</span>
              <span className="text-[#6F768B]">average value per trip ticket</span>
            </p>
          </div>

          {/* Card 3 */}
          <div 
            className="bg-[#111320] border border-[#1E2230]/75 p-5 rounded-2xl relative overflow-hidden group hover:border-[#FF6500]/40 transition-all duration-300 hover:shadow-[0_0_25px_rgba(255,101,0,0.06)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/5 rounded-bl-full pointer-events-none"></div>
            <div className="flex items-center justify-between">
              <p className="text-[10px] text-[#6F768B] font-extrabold uppercase tracking-widest">Active Operations</p>
              <div className="text-[#6F768B]" title="Number of operations that are active right now (requires dispatch or is currently approved).">
                <IconHelpCircle size={12} />
              </div>
            </div>
            <p className="text-3xl font-black text-[#FF6500] mt-2">{pendingCount + approvedCount}</p>
            <p className="text-[10px] text-amber-400 mt-2 flex items-center gap-1">
              <span>⚡ {pendingCount} Pending</span>
              <span className="text-[#6F768B]">· {approvedCount} Dispatch-ready</span>
            </p>
          </div>

          {/* Card 4 */}
          <div 
            className="bg-[#111320] border border-[#1E2230]/75 p-5 rounded-2xl relative overflow-hidden group hover:border-[#FF6500]/40 transition-all duration-300 hover:shadow-[0_0_25px_rgba(255,101,0,0.06)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/5 rounded-bl-full pointer-events-none"></div>
            <div className="flex items-center justify-between">
              <p className="text-[10px] text-[#6F768B] font-extrabold uppercase tracking-widest">Fleet Deployment</p>
              <div className="text-[#6F768B] cursor-help">
                <IconHelpCircle size={12} />
              </div>
            </div>
            <p className="text-3xl font-black text-white mt-2">
              {vehicles.filter(v => !v.available).length}<span className="text-sm font-semibold text-[#6F768B]">/{vehicles.length}</span>
            </p>
            <p className="text-[10px] text-emerald-400 mt-2 flex items-center gap-1">
              <span>🚚 {Math.round((vehicles.filter(v => !v.available).length / (vehicles.length || 1)) * 100)}%</span>
              <span className="text-[#6F768B]">booked out on the road</span>
            </p>
          </div>
        </div>

        {/* Visual Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Utilization Cards */}
          <div className="bg-[#111320] border border-[#1E2230] p-6 rounded-2xl space-y-6">
            <div>
              <h3 className="text-xs font-black text-white uppercase tracking-widest">— Category Utilization Rates</h3>
              <p className="text-xs text-[#6F768B] mt-0.5">Percentage of vehicles booked out vs total fleet size</p>
            </div>

            <div className="space-y-6">
              {/* Cars Progress */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-white flex items-center gap-2">
                    <span className="text-base">🚗</span> <span>Cars</span> 
                    <span className="text-[10px] text-[#6F768B] font-medium">({carsStats.booked}/{carsStats.total} units)</span>
                  </span>
                  <span className="text-[#FF6500] font-mono text-xs">{carsStats.rate}%</span>
                </div>
                <div className="h-2.5 bg-[#090A0F] rounded-full overflow-hidden border border-white/5 p-0.5">
                  <div 
                    className="h-full bg-gradient-to-r from-orange-600 to-[#FF6500] rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(255,101,0,0.4)]" 
                    style={{ width: `${carsStats.rate}%` }}
                  ></div>
                </div>
              </div>

              {/* Bikes Progress */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-white flex items-center gap-2">
                    <span className="text-base">🏍️</span> <span>Bikes</span> 
                    <span className="text-[10px] text-[#6F768B] font-medium">({bikesStats.booked}/{bikesStats.total} units)</span>
                  </span>
                  <span className="text-blue-400 font-mono text-xs">{bikesStats.rate}%</span>
                </div>
                <div className="h-2.5 bg-[#090A0F] rounded-full overflow-hidden border border-white/5 p-0.5">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(96,165,250,0.4)]" 
                    style={{ width: `${bikesStats.rate}%` }}
                  ></div>
                </div>
              </div>

              {/* Scooters Progress */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-white flex items-center gap-2">
                    <span className="text-base">🛵</span> <span>Scooters</span> 
                    <span className="text-[10px] text-[#6F768B] font-medium">({scootersStats.booked}/{scootersStats.total} units)</span>
                  </span>
                  <span className="text-amber-400 font-mono text-xs">{scootersStats.rate}%</span>
                </div>
                <div className="h-2.5 bg-[#090A0F] rounded-full overflow-hidden border border-white/5 p-0.5">
                  <div 
                    className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(245,158,11,0.4)]" 
                    style={{ width: `${scootersStats.rate}%` }}
                  ></div>
                </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                        Default Website Design Theme
                      </label>
                      <select
                        value={settingsForm!.defaultThemeStyle}
                        onChange={(e) => setSettingsForm({ ...settingsForm!, defaultThemeStyle: e.target.value })}
                        className="w-full bg-[#08090E] border border-white/10 hover:border-white/15 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                      >
                        {STYLE_OPTIONS.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name} — {s.tagline}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

          {/* Bookings Status Distribution */}
          <div className="bg-[#111320] border border-[#1E2230] p-6 rounded-2xl flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-black text-white uppercase tracking-widest">— Bookings Distribution Flow</h3>
              <p className="text-xs text-[#6F768B] mt-0.5">Overall distribution of submitted reservations by status</p>
            </div>

            <div className="py-4 grid grid-cols-4 gap-3 items-end h-40">
              {[
                { label: "Pending", count: statusCounts.pending, color: "bg-gradient-to-t from-amber-600 to-amber-400 hover:from-amber-500 border border-amber-400/20" },
                { label: "Approved", count: statusCounts.approved, color: "bg-gradient-to-t from-emerald-600 to-emerald-400 hover:from-emerald-500 border border-emerald-400/20" },
                { label: "Completed", count: statusCounts.completed, color: "bg-gradient-to-t from-blue-600 to-blue-400 hover:from-blue-500 border border-blue-400/20" },
                { label: "Cancelled", count: statusCounts.cancelled, color: "bg-gradient-to-t from-rose-600 to-rose-400 hover:from-rose-500 border border-rose-400/20" },
              ].map((item) => {
                const maxVal = Math.max(statusCounts.pending, statusCounts.approved, statusCounts.completed, statusCounts.cancelled, 1);
                const percent = (item.count / maxVal) * 100;
                return (
                  <div key={item.label} className="flex flex-col items-center gap-2 h-full justify-end group">
                    <span className="text-[10px] text-white/50 group-hover:text-white font-mono transition-colors font-extrabold">{item.count}</span>
                    <div 
                      className={`w-full rounded-t-lg transition-all duration-500 cursor-pointer ${item.color} shadow-lg`}
                      style={{ height: `${percent}%`, minHeight: item.count > 0 ? "6px" : "2px" }}
                    ></div>
                    <span className="text-[9px] text-[#6F768B] font-bold uppercase truncate w-full text-center tracking-tight mt-1">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Operations Activity Feed & Action Required Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Action Required: Review List */}
          <div className="bg-[#111320] border border-[#1E2230] p-6 rounded-2xl lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                <span>⚠️ Review Backlog</span>
                {pendingCount > 0 && (
                  <span className="bg-[#FF6500]/10 border border-[#FF6500]/30 text-[#FF6500] text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider animate-pulse">
                    {pendingCount} Pending Review
                  </span>
                )}
              </h3>
              <button
                onClick={() => setActiveTab("bookings")}
                className="text-[10px] font-black text-[#FF6500] hover:underline uppercase tracking-wider active:scale-95 transition-transform"
              >
                Manage Bookings →
              </button>
            </div>

            {bookings.filter(b => b.status === "pending").length === 0 ? (
              <div className="text-center py-10 border border-[#1E2230] border-dashed rounded-xl bg-[#090A0F]/50">
                <p className="text-[#6F768B] text-xs">All booking requests are verified. Excellet work!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {bookings.filter(b => b.status === "pending").slice(0, 3).map(booking => (
                  <div 
                    key={booking.id} 
                    className="bg-[#090A0F] border border-[#1E2230] p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs hover:border-[#FF6500]/25 transition-all"
                  >
                    <div>
                      <p className="font-bold text-white flex items-center gap-2">
                        <span>{booking.customerName}</span>
                        <span className="text-[10px] text-[#6F768B] font-mono">({booking.customerPhone})</span>
                      </p>
                      <p className="text-[10px] text-[#6F768B] mt-1">
                        <span className="text-white font-semibold">{booking.vehicleName}</span> · Pickup {booking.pickupDate} · <span className="text-[#FF6500] font-mono font-bold">₹{booking.priceEstimate.toLocaleString()}</span>
                      </p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button
                        onClick={() => handleBookingStatus(booking.id, "approved")}
                        className="px-3 py-1.5 bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-black border border-emerald-500/30 text-[10px] font-black rounded-lg active:scale-95 transition-all"
                      >
                        Approve
                      </button>
                      <a
                        href={getWhatsAppDispatchUrl(booking)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 border border-white/10 hover:bg-white/5 text-white text-[10px] font-black rounded-lg flex items-center gap-1.5 active:scale-95 transition-all"
                      >
                        <IconBrandWhatsapp size={12} /> Contact
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Activity Feed from real data */}
          <div className="bg-[#111320] border border-[#1E2230] p-6 rounded-2xl space-y-4">
            <div>
              <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                <span>Recent Activity</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </h3>
              <p className="text-[10px] text-[#6F768B]">Live operational events from your data</p>
            </div>

            <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
              {(() => {
                const recentBookings = bookings
                  .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                  .slice(0, 4)
                  .map(b => ({ type: "booking" as const, time: new Date(b.createdAt).toLocaleDateString(), text: `${b.customerName} booked ${b.vehicleName} — ${b.status}`, id: b.id }));
                const recentInquiries = inquiries
                  .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                  .slice(0, 3)
                  .map(i => ({ type: "inquiry" as const, time: new Date(i.createdAt).toLocaleDateString(), text: `${i.name}: ${i.subject || i.message.slice(0, 60)}`, id: i.id }));
                const recent = [...recentBookings, ...recentInquiries]
                  .sort((a, b) => {
                    const ta = recentBookings.find(r => r.id === a.id) ? new Date(bookings.find(b => b.id === a.id)?.createdAt || 0).getTime() : new Date(inquiries.find(i => i.id === a.id)?.createdAt || 0).getTime();
                    const tb = recentBookings.find(r => r.id === b.id) ? new Date(bookings.find(bk => bk.id === b.id)?.createdAt || 0).getTime() : new Date(inquiries.find(ik => ik.id === b.id)?.createdAt || 0).getTime();
                    return tb - ta;
                  })
                  .slice(0, 6);

                if (recent.length === 0) return (
                  <div className="text-center py-4 border border-[#1E2230] border-dashed rounded-xl">
                    <p className="text-[#6F768B] text-xs">No recent activity to display yet.</p>
                  </div>
                );

                return recent.map((item) => {
                  const colorMap = {
                    booking: "bg-orange-500/10 border-orange-500/20 text-[#FF6500]",
                    inquiry: "bg-amber-500/10 border-amber-500/20 text-amber-400",
                  };
                  return (
                    <div key={item.id} className="text-[10px] border-b border-white/5 pb-2.5 last:border-0 last:pb-0">
                      <div className="flex items-center justify-between gap-2 text-[#6F768B] mb-1 font-mono">
                        <span className={`px-1.5 py-0.5 rounded border text-[8px] font-black uppercase ${colorMap[item.type]}`}>
                          {item.type}
                        </span>
                        <span>{item.time}</span>
                      </div>
                      <p className="text-white/80 font-medium leading-relaxed">{item.text}</p>
                    </div>
                  );
                });
              })()}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-[#08090E] min-h-screen text-[#ECEFF1] font-sans selection:bg-[#FF6500] selection:text-black">
      {/* Top Banner */}
      {!isEmbedded && (
        <div className="bg-[#111320]/60 backdrop-blur-lg border-b border-white/5 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#FF6500] to-orange-500 flex items-center justify-center text-black font-black text-base shadow-[0_0_15px_rgba(255,101,0,0.3)]">
              A
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight text-white flex items-center gap-2">
                <span>{settings?.businessName || "AXON"} Admin CRM</span>
                <span className="text-[9px] bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" /> Live Database
                </span>
              </h1>
              <p className="text-[10px] text-[#6F768B] font-medium tracking-tight">Guwahati Hub operations & website content settings manager</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="px-3.5 py-2 border border-white/10 hover:bg-white/5 active:scale-95 transition-all text-xs font-bold rounded-xl"
            >
              ← View Website
            </a>
          </div>
        </div>
      )}

      <div className={isEmbedded ? "max-w-7xl mx-auto px-4 py-4" : "max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8"}>
        {/* Left Nav */}
        {!isEmbedded && (
          <div className="lg:col-span-1 space-y-4 lg:space-y-6">
            {/* Quick stats box */}
            <div className="hidden lg:block bg-[#111320]/80 backdrop-blur-md border border-[#1E2230] rounded-2xl p-5 space-y-4">
              <h4 className="text-[10px] text-[#6F768B] font-black uppercase tracking-widest">— Hub Overview</h4>
              <div className="grid grid-cols-2 gap-3.5">
                <div className="bg-[#090A0F] p-3 rounded-xl border border-white/5">
                  <p className="text-[9px] text-[#6F768B] font-bold uppercase tracking-wider">Est. Revenue</p>
                  <p className="text-base font-black text-[#FF6500] mt-1 font-mono">₹{totalRevenue.toLocaleString()}</p>
                </div>
                <div className="bg-[#090A0F] p-3 rounded-xl border border-white/5">
                  <p className="text-[9px] text-[#6F768B] font-bold uppercase tracking-wider">Reviews Pending</p>
                  <p className="text-base font-black text-white mt-1 font-mono">{pendingBookingsCount}</p>
                </div>
                <div className="bg-[#090A0F] p-3 rounded-xl border border-white/5">
                  <p className="text-[9px] text-[#6F768B] font-bold uppercase tracking-wider">Total Fleet</p>
                  <p className="text-base font-black text-white mt-1 font-mono">{vehicles.length}</p>
                </div>
                <div className="bg-[#090A0F] p-3 rounded-xl border border-white/5">
                  <p className="text-[9px] text-[#6F768B] font-bold uppercase tracking-wider">Inquiries</p>
                  <p className="text-base font-black text-white mt-1 font-mono">{inquiries.length}</p>
                </div>
              </div>
            </div>

            {/* CRM Navigation Tabs */}
            <div className="bg-[#111320] border border-[#1E2230] rounded-2xl p-1.5 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-1 scrollbar-none w-full shrink-0">
              <button
                onClick={() => setActiveTab("analytics")}
                className={`w-auto lg:w-full flex-shrink-0 flex items-center justify-between px-4 py-2.5 lg:py-3.5 rounded-xl text-left text-xs font-black transition-all active:scale-97 relative ${
                  activeTab === "analytics"
                    ? "bg-[#FF6500] text-black shadow-[0_4px_15px_rgba(255,101,0,0.25)]"
                    : "text-[#9EAFBD] hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2.5 whitespace-nowrap">
                  <IconDashboard size={15} /> Operations Analytics
                </span>
                {activeTab === "analytics" && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-black rounded-r-full hidden lg:block" />
                )}
              </button>

              <button
                onClick={() => setActiveTab("bookings")}
                className={`w-auto lg:w-full flex-shrink-0 flex items-center justify-between px-4 py-2.5 lg:py-3.5 rounded-xl text-left text-xs font-black gap-3 transition-all active:scale-97 relative ${
                  activeTab === "bookings"
                    ? "bg-[#FF6500] text-black shadow-[0_4px_15px_rgba(255,101,0,0.25)]"
                    : "text-[#9EAFBD] hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2.5 whitespace-nowrap">
                  <IconCalendar size={15} /> Bookings Manager
                </span>
                <span className={`px-2 py-0.5 text-[9px] rounded-md font-black shrink-0 ${
                  activeTab === "bookings" ? "bg-black text-[#FF6500]" : "bg-[#FF6500]/20 text-[#FF6500]"
                }`}>
                  {pendingBookingsCount}
                </span>
                {activeTab === "bookings" && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-black rounded-r-full hidden lg:block" />
                )}
              </button>

              <button
                onClick={() => setActiveTab("fleet")}
                className={`w-auto lg:w-full flex-shrink-0 flex items-center justify-between px-4 py-2.5 lg:py-3.5 rounded-xl text-left text-xs font-black gap-3 transition-all active:scale-97 relative ${
                  activeTab === "fleet"
                    ? "bg-[#FF6500] text-black shadow-[0_4px_15px_rgba(255,101,0,0.25)]"
                    : "text-[#9EAFBD] hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2.5 whitespace-nowrap">
                  <IconCar size={15} /> Fleet listings Manager
                </span>
                <span className={`px-2 py-0.5 text-[9px] rounded-md font-black shrink-0 ${
                  activeTab === "fleet" ? "bg-black text-white/50" : "bg-white/5 text-[#9EAFBD]"
                }`}>{vehicles.length}</span>
                {activeTab === "fleet" && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-black rounded-r-full hidden lg:block" />
                )}
              </button>

              <button
                onClick={() => setActiveTab("inquiries")}
                className={`w-auto lg:w-full flex-shrink-0 flex items-center justify-between px-4 py-2.5 lg:py-3.5 rounded-xl text-left text-xs font-black gap-3 transition-all active:scale-97 relative ${
                  activeTab === "inquiries"
                    ? "bg-[#FF6500] text-black shadow-[0_4px_15px_rgba(255,101,0,0.25)]"
                    : "text-[#9EAFBD] hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2.5 whitespace-nowrap">
                  <IconClock size={15} /> Contact Inquiries
                </span>
                <span className={`px-2 py-0.5 text-[9px] rounded-md font-black shrink-0 ${
                  activeTab === "inquiries" ? "bg-black text-white/50" : "bg-white/5 text-[#9EAFBD]"
                }`}>{inquiries.length}</span>
                {activeTab === "inquiries" && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-black rounded-r-full hidden lg:block" />
                )}
              </button>

              <button
                onClick={() => setActiveTab("settings")}
                className={`w-auto lg:w-full flex-shrink-0 flex items-center justify-between px-4 py-2.5 lg:py-3.5 rounded-xl text-left text-xs font-black transition-all active:scale-97 relative ${
                  activeTab === "settings"
                    ? "bg-[#FF6500] text-black shadow-[0_4px_15px_rgba(255,101,0,0.25)]"
                    : "text-[#9EAFBD] hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2.5 whitespace-nowrap">
                  <IconSettings size={15} /> Site Settings CRM
                </span>
                {activeTab === "settings" && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-black rounded-r-full hidden lg:block" />
                )}
              </button>
            </div>
          </div>
        )}

        {/* Right Main Panel Content */}
        <div className={isEmbedded ? "w-full" : "lg:col-span-3"}>
          {activeTab === "analytics" && renderAnalyticsTab()}

          {activeTab === "bookings" && (
            <div className="bg-[#111320] border border-[#1E2230] rounded-2xl p-6 space-y-6">
              <div className="flex items-center justify-between font-sans">
                <div>
                  <h2 className="text-xl font-black text-white">Bookings & Reservations</h2>
                  <p className="text-xs text-[#6F768B]">Monitor and manage user-submitted bookings in real-time</p>
                </div>
              </div>

              {/* Click-to-filter toolbar */}
              <div className="flex flex-wrap gap-1.5 p-1 bg-[#090A0F] border border-white/5 rounded-xl font-sans max-w-max">
                {(["all", "pending", "approved", "completed", "cancelled"] as const).map((status) => {
                  const isActive = bookingStatusFilter === status;
                  const count = status === "all" 
                    ? bookings.length 
                    : bookings.filter((b) => b.status === status).length;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setBookingStatusFilter(status)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-black transition-all duration-150 active:scale-95 ${
                        isActive
                          ? "bg-[#FF6500] text-black shadow-md"
                          : "text-[#9EAFBD] hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span className="capitalize">{status}</span>
                      <span className={`ml-1.5 px-1.5 py-0.5 text-[9px] rounded-md ${
                        isActive ? "bg-black/10 text-black font-extrabold" : "bg-white/5 text-white/40"
                      }`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {filteredBookings.length === 0 ? (
                <div className="text-center py-16 border border-[#1E2230] border-dashed rounded-xl bg-[#090A0F]/50">
                  <p className="text-[#6F768B] text-xs">No bookings match the status filter.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredBookings.map((booking) => {
                    const statusColors = {
                      pending: "border-l-amber-500",
                      approved: "border-l-emerald-500",
                      completed: "border-l-blue-500",
                      cancelled: "border-l-rose-500",
                    };

                    const tagColors = {
                      pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
                      approved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
                      completed: "bg-blue-500/10 text-blue-400 border-blue-500/20",
                      cancelled: "bg-rose-500/10 text-rose-400 border-rose-500/20",
                    };

                    return (
                      <div
                        key={booking.id}
                        className={`bg-[#090A0F] border border-[#1E2230] border-l-4 ${statusColors[booking.status] || "border-l-white/10"} p-5 rounded-2xl flex flex-col md:flex-row justify-between md:items-center gap-6 hover:border-[#FF6500]/20 transition-all`}
                      >
                        <div className="space-y-3 flex-1">
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] font-mono font-bold text-[#FF6500] bg-[#FF6500]/10 px-2 py-0.5 rounded border border-[#FF6500]/20">
                              {booking.id}
                            </span>
                            <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded border flex items-center gap-1 ${tagColors[booking.status]}`}>
                              {booking.status === "pending" && <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />}
                              {booking.status === "approved" && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />}
                              <span>{booking.status}</span>
                            </span>
                            <span className="text-[10px] text-[#6F768B] font-medium">
                              Logged: {new Date(booking.createdAt).toLocaleDateString()}
                            </span>
                          </div>

                          <div>
                            <h3 className="text-base font-bold text-white flex items-center gap-2">
                              <span>{booking.customerName}</span>
                              <span className="text-xs text-[#6F768B] font-mono">({booking.customerPhone})</span>
                            </h3>
                            {booking.customerEmail && (
                              <p className="text-xs text-[#6F768B] mt-0.5">{booking.customerEmail}</p>
                            )}
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 gap-x-4 text-xs text-[#9EAFBD] pt-3 border-t border-white/5">
                            <div>
                              <p className="text-[#6F768B] text-[9px] uppercase font-bold tracking-wider">Vehicle Selected</p>
                              <p className="font-bold text-white mt-0.5">{booking.vehicleName}</p>
                            </div>
                            <div>
                              <p className="text-[#6F768B] text-[9px] uppercase font-bold tracking-wider">Pickup Hub</p>
                              <p className="font-semibold text-white mt-0.5">{booking.pickupLocation}</p>
                            </div>
                            <div>
                              <p className="text-[#6F768B] text-[9px] uppercase font-bold tracking-wider">Rental Duration</p>
                              <p className="font-semibold text-white mt-0.5">
                                {booking.pickupDate} · {booking.duration} {booking.rentalType === "daily" ? "Days" : "Hours"}
                              </p>
                    </div>
                    {vehicleForm.image && (
                      <div className="mt-3">
                        <p className="text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">Image Preview</p>
                        <div className="w-full h-32 rounded-xl overflow-hidden bg-[#0A0A0A] border border-white/10">
                          <img
                            src={vehicleForm.image}
                            alt="Vehicle preview"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              const el = e.currentTarget;
                              el.style.display = 'none';
                              const fallback = el.nextElementSibling as HTMLElement | null;
                              if (fallback) fallback.style.display = 'flex';
                            }}
                          />
                          <div className="w-full h-full items-center justify-center text-[10px] text-[#6F768B] hidden">
                            Invalid image URL
                          </div>
                        </div>
                </div>
              )}

              {/* Delete Confirmation Modal */}
              {deleteConfirmId !== null && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
                  <div className="bg-[#12141C] border border-[#1E2230] p-6 rounded-2xl max-w-sm w-full mx-4 shadow-2xl">
                    <h3 className="text-sm font-black text-white mb-2">Confirm Delete</h3>
                    <p className="text-xs text-[#9EAFBD] mb-6">
                      This will permanently remove this vehicle from the listings. This action cannot be undone.
                    </p>
                    <div className="flex gap-3 justify-end">
                      <button
                        onClick={() => setDeleteConfirmId(null)}
                        className="px-4 py-2 bg-[#1C1F33] hover:bg-[#2C334D] text-[#9EAFBD] text-xs font-bold rounded-xl active:scale-95 transition-all"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={confirmDelete}
                        className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-xl active:scale-95 transition-all"
                      >
                        Delete Vehicle
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

                          {booking.notes && (
                            <div className="bg-[#121422] p-3 rounded-xl border border-white/5 text-xs text-white/70">
                              <strong className="text-[#FF6500]">Special Notes:</strong> {booking.notes}
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col sm:flex-row md:flex-col items-stretch md:items-end justify-between gap-4 shrink-0 border-t md:border-t-0 border-white/5 pt-4 md:pt-0">
                          <div className="text-left md:text-right">
                            <p className="text-[#6F768B] text-[9px] uppercase font-bold tracking-wider">Price Estimate</p>
                            <p className="text-2xl font-black text-white mt-0.5 font-mono">₹{booking.priceEstimate.toLocaleString()}</p>
                          </div>

                          <div className="flex gap-2 flex-wrap">
                            <a
                              href={getWhatsAppDispatchUrl(booking)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-center gap-1.5 px-3 py-2 border border-[#25D366]/30 bg-[#25D366]/5 hover:bg-[#25D366]/15 text-[#25D366] text-xs font-black rounded-xl active:scale-95 transition-all"
                              title="WhatsApp Notification Dispatch Desk"
                            >
                              <IconBrandWhatsapp size={13} /> Dispatch
                            </a>
                            {booking.status === "pending" && (
                              <>
                                <button
                                  onClick={() => handleBookingStatus(booking.id, "approved")}
                                  className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-black rounded-xl active:scale-95 transition-all"
                                >
                                  <IconCheck size={13} /> Approve
                                </button>
                                <button
                                  onClick={() => handleBookingStatus(booking.id, "cancelled")}
                                  className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 bg-[#121422] hover:bg-red-950/20 text-rose-500 text-xs font-black rounded-xl active:scale-95 transition-all border border-white/5"
                                >
                                  <IconX size={13} /> Cancel
                                </button>
                              </>
                            )}
                            {booking.status === "approved" && (
                              <button
                                onClick={() => handleBookingStatus(booking.id, "completed")}
                                className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-black rounded-xl active:scale-95 transition-all"
                              >
                                <IconCheck size={13} /> Complete Ride
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === "fleet" && (
            <div className="bg-[#111320] border border-[#1E2230] rounded-2xl p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black text-white">Fleet Listings Manager</h2>
                  <p className="text-xs text-[#6F768B]">Create, edit, or delete vehicles in the customer catalog</p>
                </div>
                {!isAddingVehicle && !isEditingVehicle && (
                  <button
                    onClick={() => {
                      resetVehicleForm();
                      setIsAddingVehicle(true);
                    }}
                    className="flex items-center gap-2 bg-[#FF6500] hover:bg-orange-500 text-black px-4 py-2.5 rounded-xl text-xs font-black transition-all active:scale-95 shadow-[0_4px_15px_rgba(255,101,0,0.2)]"
                  >
                    <IconPlus size={15} /> Add Vehicle
                  </button>
                )}
              </div>

              {/* Add / Edit Form */}
              {(isAddingVehicle || isEditingVehicle) && (
                <form
                  onSubmit={handleSaveVehicle}
                  className="bg-[#090A0F] border border-[#FF6500]/20 p-6 rounded-2xl space-y-5 shadow-inner"
                >
                  <h3 className="text-sm font-black text-white uppercase tracking-widest border-b border-white/5 pb-2.5 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF6500]" />
                    {isEditingVehicle ? `Edit Listing: ${isEditingVehicle.name}` : "Add New Vehicle to Listings"}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                        Vehicle Name
                      </label>
                      <input
                        type="text"
                        required
                        value={vehicleForm.name}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, name: e.target.value })}
                        placeholder="e.g. Mahindra Thar 4x4"
                        className="w-full bg-[#08090E] border border-white/10 hover:border-white/15 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                        Tagline Subtitle
                      </label>
                      <input
                        type="text"
                        value={vehicleForm.subtitle}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, subtitle: e.target.value })}
                        placeholder="e.g. The Offroad Legend"
                        className="w-full bg-[#08090E] border border-white/10 hover:border-white/15 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                        Category
                      </label>
                      <select
                        value={vehicleForm.category}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, category: e.target.value as Vehicle["category"] })}
                        className="w-full bg-[#08090E] border border-white/10 hover:border-white/15 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                      >
                        <option value="Cars">Cars</option>
                        <option value="Bikes">Bikes</option>
                        <option value="Scooters">Scooters</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                        Daily Price (₹)
                      </label>
                      <input
                        type="number"
                        required
                        value={vehicleForm.pricePerDay}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, pricePerDay: Number(e.target.value) })}
                        className="w-full bg-[#08090E] border border-white/10 hover:border-white/15 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                        Hourly Price (₹)
                      </label>
                      <input
                        type="number"
                        required
                        value={vehicleForm.pricePerHour}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, pricePerHour: Number(e.target.value) })}
                        className="w-full bg-[#08090E] border border-white/10 hover:border-white/15 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                        Min. Hours Booking
                      </label>
                      <input
                        type="number"
                        required
                        value={vehicleForm.minHours}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, minHours: Number(e.target.value) })}
                        className="w-full bg-[#08090E] border border-white/10 hover:border-white/15 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                        Vehicle Type Detail
                      </label>
                      <input
                        type="text"
                        value={vehicleForm.type}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, type: e.target.value })}
                        placeholder="e.g. 4x4 SUV, Cruiser, Scooter"
                        className="w-full bg-[#08090E] border border-white/10 hover:border-white/15 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                        Seats Count
                      </label>
                      <input
                        type="number"
                        value={vehicleForm.seats}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, seats: Number(e.target.value) })}
                        className="w-full bg-[#08090E] border border-white/10 hover:border-white/15 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                        Fuel Type
                      </label>
                      <input
                        type="text"
                        value={vehicleForm.fuel}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, fuel: e.target.value })}
                        placeholder="Petrol / Diesel"
                        className="w-full bg-[#08090E] border border-white/10 hover:border-white/15 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                        Transmission
                      </label>
                      <select
                        value={vehicleForm.transmission}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, transmission: e.target.value as Vehicle["transmission"] })}
                        className="w-full bg-[#08090E] border border-white/10 hover:border-white/15 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                      >
                        <option value="Automatic">Automatic</option>
                        <option value="Manual">Manual</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                        Hub Location
                      </label>
                      <input
                        type="text"
                        value={vehicleForm.location}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, location: e.target.value })}
                        placeholder="e.g. Airport / Paltan Bazar"
                        className="w-full bg-[#08090E] border border-white/10 hover:border-white/15 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                      Image URL
                    </label>
                    <input
                      type="text"
                      value={vehicleForm.image}
                      onChange={(e) => setVehicleForm({ ...vehicleForm, image: e.target.value })}
                      placeholder="Unsplash URL, base64 or other URL"
                      className="w-full bg-[#08090E] border border-white/10 hover:border-white/15 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                    />
                    <div className="flex gap-2 flex-wrap mt-2">
                      <span className="text-[9px] text-[#6F768B] flex items-center font-bold">Quick Pre-fills:</span>
                      {[
                        { name: "SUV (Thar)", url: "https://images.unsplash.com/photo-1626245917164-21ed200bcc72?q=80&w=600" },
                        { name: "Fortuner", url: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=600" },
                        { name: "Himalayan Bike", url: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=600" },
                        { name: "Scooter", url: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=600" },
                      ].map((preset) => {
                        const isSelected = vehicleForm.image === preset.url;
                        return (
                          <button
                            key={preset.name}
                            type="button"
                            onClick={() => setVehicleForm({ ...vehicleForm, image: preset.url })}
                            className={`text-[9px] px-2.5 py-1 rounded-md transition-all active:scale-95 ${
                              isSelected
                                ? "bg-[#FF6500] text-black font-extrabold"
                                : "bg-[#121422] text-[#ECEFF1] border border-white/5 hover:bg-white/5"
                            }`}
                          >
                            {preset.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                        Features (comma-separated list)
                      </label>
                      <input
                        type="text"
                        value={vehicleForm.features}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, features: e.target.value })}
                        placeholder="e.g. ABS, GPS, Bluetooth, Luggage Rack"
                        className="w-full bg-[#08090E] border border-white/10 hover:border-white/15 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                        Listings Badge (Optional Promo Label)
                      </label>
                      <input
                        type="text"
                        value={vehicleForm.tag}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, tag: e.target.value })}
                        placeholder="e.g. Best Seller, New, Popular"
                        className="w-full bg-[#08090E] border border-white/10 hover:border-white/15 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 justify-end pt-3 border-t border-white/5">
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddingVehicle(false);
                        setIsEditingVehicle(null);
                      }}
                      className="px-4 py-2.5 bg-[#121422] hover:bg-[#1C1F33] text-[#9EAFBD] text-xs font-black rounded-xl active:scale-95 transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-[#FF6500] hover:bg-orange-500 text-black text-xs font-black rounded-xl active:scale-95 transition-all shadow-[0_2px_10px_rgba(255,101,0,0.2)]"
                    >
                      Save Listing
                    </button>
                  </div>
                </form>
              )}

              {/* Vehicle Listings List */}
              {loadingVehicles ? (
                <p className="text-center py-6 text-xs text-[#6F768B]">Loading fleet listings...</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {vehicles.map((v) => (
                    <div
                      key={v.id}
                      className="bg-[#090A0F] border border-[#1E2230] p-4.5 rounded-2xl flex gap-4.5 items-start hover:border-[#FF6500]/20 transition-all duration-300 relative group"
                    >
                      {v.tag && (
                        <span className="absolute top-2.5 left-2.5 bg-gradient-to-r from-[#FF6500] to-orange-500 text-black text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded shadow-lg z-10">
                          {v.tag}
                        </span>
                      )}
                      
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-[#0A0A0A] shrink-0 border border-white/5 relative">
                        <img src={v.image} alt={v.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-bold text-white truncate text-sm group-hover:text-[#FF6500] transition-colors">{v.name}</h4>
                          <span className="text-[9px] bg-white/5 border border-white/10 text-white/70 px-2 py-0.5 rounded-md font-extrabold shrink-0">
                            {v.category}
                          </span>
                        </div>
                        <p className="text-xs text-[#6F768B] truncate mt-0.5 font-medium">{v.subtitle}</p>

                        <div className="flex gap-4 text-[10px] text-[#9EAFBD] mt-2.5 font-mono">
                          <span>
                            <strong className="text-white">Day:</strong> ₹{v.pricePerDay}
                          </span>
                          <span>
                            <strong className="text-white">Hour:</strong> ₹{v.pricePerHour}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 mt-2.5">
                          <button
                            onClick={() => updateVehicleMutation.mutate({ ...v, available: !v.available })}
                            className={`text-[10px] font-black px-2.5 py-1 rounded-lg transition-all active:scale-95 ${
                              v.available
                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20"
                                : "bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20"
                            }`}
                            title="Toggle availability"
                          >
                            {v.available ? "Available" : "Booked"}
                          </button>
                          {!v.available && (
                            <span className="text-[9px] text-amber-400/80 font-mono">On the road</span>
                          )}
                        </div>

                        <div className="flex gap-2 justify-end mt-2 border-t border-white/5 pt-2">
                          <button
                            onClick={() => handleEditClick(v)}
                            className="p-2 bg-[#121422] hover:bg-[#1C1F33] hover:text-[#FF6500] rounded-lg text-white transition-all active:scale-95"
                            title="Edit Listing"
                          >
                            <IconEdit size={13} />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(v.id)}
                            className="p-2 bg-[#121422] hover:bg-rose-950/20 text-rose-400 rounded-lg transition-all active:scale-95"
                            title="Delete Listing"
                          >
                            <IconTrash size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "inquiries" && (
            <div className="bg-[#111320] border border-[#1E2230] rounded-2xl p-6 space-y-6">
              <div>
                <h2 className="text-xl font-black text-white">Contact & Support Inquiries</h2>
                <p className="text-xs text-[#6F768B]">View queries and requests submitted from customer contact forms</p>
              </div>

              {loadingInquiries ? (
                <p className="text-center py-6 text-xs text-[#6F768B]">Loading inquiries...</p>
              ) : inquiries.length === 0 ? (
                <div className="text-center py-16 border border-[#1E2230] border-dashed rounded-xl bg-[#090A0F]/50">
                  <p className="text-[#6F768B] text-sm">No contact requests received yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {inquiries.map((inq) => {
                    const firstLetter = inq.name.charAt(0).toUpperCase();
                    return (
                      <div
                        key={inq.id}
                        className="bg-[#090A0F] border border-[#1E2230] p-5 rounded-2xl space-y-4 hover:border-[#FF6500]/25 transition-all"
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-mono font-bold text-[#FF6500] bg-[#FF6500]/10 px-2.5 py-1 rounded border border-[#FF6500]/20">
                            {inq.id}
                          </span>
                          <span className="text-[10px] text-[#6F768B] font-mono">
                            {new Date(inq.createdAt).toLocaleString()}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#FF6500] to-amber-500 text-black font-extrabold flex items-center justify-center text-sm shadow-md">
                            {firstLetter}
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-white flex items-center gap-2">
                              <span>{inq.name}</span>
                              {inq.phone && <span className="text-xs text-[#6F768B] font-mono">({inq.phone})</span>}
                            </h3>
                            {inq.email && <p className="text-xs text-[#6F768B] mt-0.5">{inq.email}</p>}
                          </div>
                        </div>

                        {inq.subject && (
                          <div className="bg-[#121422] px-3.5 py-2 rounded-xl border border-white/5 text-xs text-white/90">
                            <span className="text-[#6F768B] uppercase font-bold tracking-wider text-[9px] mr-1.5">Subject:</span>
                            <span className="font-semibold text-white">{inq.subject}</span>
                          </div>
                        )}

                        <div className="bg-[#08090E]/95 p-4 rounded-xl border border-white/5 text-xs text-white/80 leading-relaxed font-mono whitespace-pre-wrap">
                          {inq.message}
                        </div>

                        <div className="flex justify-end gap-2">
                          <a
                            href={`https://wa.me/${inq.phone.replace(/[^0-9]/g, "")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 px-3.5 py-2 bg-[#25D366] text-black text-xs font-black rounded-xl hover:bg-[#20ba59] active:scale-95 transition-all"
                          >
                            <IconBrandWhatsapp size={13} /> Chat via WhatsApp
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === "settings" && (
            <div className="bg-[#111320] border border-[#1E2230] rounded-2xl p-6 space-y-6">
              <div>
                <h2 className="text-xl font-black text-white">Global Content Manager</h2>
                <p className="text-xs text-[#6F768B]">Edit content details shown to customers without updating any source code</p>
              </div>

              {loadingSettings || !settingsForm ? (
                <p className="text-center py-6 text-xs text-[#6F768B]">Loading settings...</p>
              ) : (
                <form onSubmit={handleSaveSettings} className="space-y-6">
                  {/* Section 1 */}
                  <div className="bg-[#090A0F] p-5 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                      <span className="w-1.5 h-4 bg-[#FF6500] rounded-full" />
                      1. Brand Layout Settings
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                          Business Name
                        </label>
                        <input
                          type="text"
                          required
                          value={settingsForm.businessName}
                          onChange={(e) => setSettingsForm({ ...settingsForm, businessName: e.target.value })}
                          className="w-full bg-[#08090E] border border-white/10 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                          Weekly Booking Discount (%)
                        </label>
                        <input
                          type="number"
                          required
                          min="0"
                          max="100"
                          value={settingsForm.baseDiscountPercent}
                          onChange={(e) => setSettingsForm({ ...settingsForm, baseDiscountPercent: Number(e.target.value) })}
                          className="w-full bg-[#08090E] border border-white/10 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section 2 */}
                  <div className="bg-[#090A0F] p-5 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                      <span className="w-1.5 h-4 bg-[#FF6500] rounded-full" />
                      2. Support Desk Channels
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                          WhatsApp Contact Number (incl. country code)
                        </label>
                        <input
                          type="text"
                          required
                          value={settingsForm.whatsappNumber}
                          onChange={(e) => setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })}
                          className="w-full bg-[#08090E] border border-white/10 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                          Call Contact Phone
                        </label>
                        <input
                          type="text"
                          required
                          value={settingsForm.phoneNumber}
                          onChange={(e) => setSettingsForm({ ...settingsForm, phoneNumber: e.target.value })}
                          className="w-full bg-[#08090E] border border-white/10 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                          Email Support Address
                        </label>
                        <input
                          type="email"
                          required
                          value={settingsForm.email}
                          onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                          className="w-full bg-[#08090E] border border-white/10 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section 3 */}
                  <div className="bg-[#090A0F] p-5 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                      <span className="w-1.5 h-4 bg-[#FF6500] rounded-full" />
                      3. Display Promos & Location
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                          Main HQ Hub Address
                        </label>
                        <input
                          type="text"
                          required
                          value={settingsForm.address}
                          onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                          className="w-full bg-[#08090E] border border-white/10 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                            Hero Banner Headline Title (All-caps display)
                          </label>
                          <textarea
                            required
                            rows={3}
                            value={settingsForm.heroHeadline}
                            onChange={(e) => setSettingsForm({ ...settingsForm, heroHeadline: e.target.value })}
                            className="w-full bg-[#08090E] border border-white/10 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none leading-relaxed resize-none"
                          />
                        </div>

                        <div>
                          <label className="block text-[9px] uppercase font-bold text-[#6F768B] mb-1.5 tracking-wider">
                            Website Promo Header text
                          </label>
                          <textarea
                            required
                            rows={3}
                            value={settingsForm.promoBannerText}
                            onChange={(e) => setSettingsForm({ ...settingsForm, promoBannerText: e.target.value })}
                            className="w-full bg-[#08090E] border border-white/10 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/10 px-3.5 py-2.5 rounded-xl text-xs text-white placeholder-[#4E5668] transition-all outline-none leading-relaxed resize-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end border-t border-white/5 pt-4">
                    <button
                      type="submit"
                      disabled={updateSettingsMutation.isPending}
                      className="px-8 py-3 bg-[#FF6500] hover:bg-orange-500 text-black text-xs font-black rounded-xl active:scale-95 transition-all shadow-[0_4px_15px_rgba(255,101,0,0.25)] flex items-center gap-2"
                    >
                      {updateSettingsMutation.isPending ? (
                        <>
                          <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin inline-block" />
                          <span>Saving changes...</span>
                        </>
                      ) : (
                        <>
                          <IconCheck size={14} />
                          <span>Save Global Settings</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
