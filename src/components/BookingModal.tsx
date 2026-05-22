import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  IconX,
  IconMapPin,
  IconCalendar,
  IconClock,
  IconUsers,
  IconCheck,
  IconBrandWhatsapp,
  IconChevronDown,
  IconPhone,
  IconMail,
} from "./TablerIcons";
import { useCreateBooking, useSettings } from "../utils/db";
import type { Vehicle } from "../utils/db";
import { toast } from "sonner";

const DURATIONS_HOURLY = ["3h", "4h", "6h", "8h", "12h"];
const DURATIONS_DAILY = ["1 day", "2 days", "3 days", "5 days", "7 days"];
const LOCATIONS = [
  "Guwahati Airport (GAU)",
  "GS Road / Christian Basti",
  "Paltan Bazar",
  "Six Mile",
  "Dispur",
  "Panjabari",
];

function calcEstimate(vehicle: Vehicle, rentalType: "daily" | "hourly", duration: string) {
  if (!vehicle || !duration) return 0;
  if (rentalType === "hourly") {
    const hrs = parseInt(duration);
    return hrs * vehicle.pricePerHour;
  } else {
    const days = parseInt(duration);
    return days * vehicle.pricePerDay;
  }
}

interface BookingModalProps {
  vehicle: Vehicle;
  onClose: () => void;
}

export default function BookingModal({ vehicle, onClose }: BookingModalProps) {
  const [rentalType, setRentalType] = useState<"daily" | "hourly">("daily");
  const { data: settings } = useSettings();
  const createBooking = useCreateBooking();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    pickup_location: "",
    pickup_date: "",
    duration: "1 day",
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<{ message: string; booking_id: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError(null);
  };

  const setDuration = (d: string) => setForm((prev) => ({ ...prev, duration: d }));

  const handleRentalType = (type: "daily" | "hourly") => {
    setRentalType(type);
    setForm((prev) => ({
      ...prev,
      duration: type === "hourly" ? "3h" : "1 day",
    }));
  };

  const estimate = calcEstimate(vehicle, rentalType, form.duration);
  const durations = rentalType === "hourly" ? DURATIONS_HOURLY : DURATIONS_DAILY;

  const buildWhatsAppLink = () => {
    const waNum = settings?.whatsappNumber?.replace(/[^0-9]/g, "") || "919876543210";
    const text = encodeURIComponent(
      `Hi ${settings?.businessName || "AXON RIDE"}! I'd like to book a vehicle.\n\n` +
        `🚗 *Vehicle:* ${vehicle.name}\n` +
        `👤 *Name:* ${form.name}\n` +
        `📱 *Phone:* ${form.phone}\n` +
        `📍 *Pickup:* ${form.pickup_location}\n` +
        `📅 *Date:* ${form.pickup_date}\n` +
        `⏱ *Duration:* ${form.duration} (${rentalType})\n` +
        `💰 *Est. Cost:* ₹${estimate.toLocaleString()}\n` +
        (form.notes ? `\n📝 *Notes:* ${form.notes}` : "")
    );
    return `https://wa.me/${waNum}?text=${text}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return setError("Please enter your name.");
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 10)
      return setError("Please enter a valid 10-digit phone number.");
    if (!form.pickup_location) return setError("Please select a pickup location.");
    if (!form.pickup_date) return setError("Please select a pickup date.");

    setLoading(true);
    setError(null);

    const parsedDuration = parseInt(form.duration) || 1;

    try {
      createBooking.mutate(
        {
          vehicleId: vehicle.id,
          vehicleName: vehicle.name,
          vehicleType: vehicle.type,
          customerName: form.name,
          customerPhone: form.phone,
          customerEmail: form.email || undefined,
          pickupLocation: form.pickup_location,
          pickupDate: form.pickup_date,
          rentalType: rentalType,
          duration: parsedDuration,
          priceEstimate: estimate,
          notes: form.notes || undefined,
        },
        {
          onSuccess: (data) => {
            setSuccess({
              booking_id: data.id,
              message: `Booking request received! Our team will contact you at ${form.phone} shortly.`,
            });
            toast.success("Booking request submitted!");
          },
          onError: (err) => {
            setError(err.message || "Failed to submit booking. Please try again.");
          },
          onSettled: () => {
            setLoading(false);
          },
        }
      );
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-6">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" onClick={onClose} />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 60 }}
        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
        className="relative z-10 w-full md:max-w-3xl bg-[#0F1014] border border-[#202538] rounded-t-[2rem] md:rounded-[2rem] overflow-hidden max-h-[92vh] overflow-y-auto"
      >
        {success ? (
          <div className="p-8 md:p-12 text-center space-y-6">
            <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
              <IconCheck size={40} />
            </div>

            <div className="space-y-2">
              <h2 className="text-white font-black text-3xl tracking-tighter">Request Received!</h2>
              <p className="text-[#9EAFBD] text-sm max-w-md mx-auto leading-relaxed">{success.message}</p>
            </div>

            <div className="bg-[#171A26] border border-[#202538] rounded-2xl p-5 text-left max-w-sm mx-auto space-y-3">
              <p className="text-[10px] text-[#6F768B] uppercase tracking-widest font-extrabold">
                Reference ID: {success.booking_id}
              </p>
              <div className="h-px bg-white/5 my-2" />
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#6F768B]">Vehicle</span>
                  <span className="text-white font-semibold">{vehicle.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6F768B]">Pickup Hub</span>
                  <span className="text-white font-semibold">{form.pickup_location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6F768B]">Pickup Date</span>
                  <span className="text-white font-semibold">{form.pickup_date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6F768B]">Duration</span>
                  <span className="text-white font-semibold">
                    {form.duration} ({rentalType})
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-white/5">
                  <span className="text-white font-bold">Est. Cost</span>
                  <span className="text-[#FF6500] font-black text-base">₹{estimate.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-black font-black py-3.5 rounded-xl text-xs uppercase tracking-widest transition-all active:scale-[0.97]"
              >
                <IconBrandWhatsapp size={16} /> WhatsApp Confirm
              </a>
              <button
                onClick={onClose}
                className="flex-1 border border-[#202538] text-[#9EAFBD] hover:text-white font-bold py-3.5 rounded-xl text-xs transition-all active:scale-[0.97]"
              >
                Return to Site
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row">
            {/* Left Snapshot */}
            <div className="flex flex-row md:flex-col md:w-60 bg-[#161822] border-b md:border-b-0 md:border-r border-[#202538] p-4 md:p-6 gap-4 md:gap-0 justify-between items-center md:items-stretch shrink-0">
              <div className="flex flex-row md:flex-col items-center md:items-stretch gap-3.5 md:gap-0 flex-1 md:flex-initial min-w-0">
                <div className="rounded-xl overflow-hidden w-14 h-14 sm:w-20 sm:h-20 md:w-full md:h-auto md:aspect-[4/3] bg-[#0A0A0A] shrink-0 md:mb-4">
                  <img src={vehicle.image} alt={vehicle.name} className="w-full h-full object-cover" />
                </div>
                <div className="space-y-0.5 md:space-y-1 min-w-0">
                  <span className="text-[9px] md:text-[10px] text-[#FF6500] font-black uppercase tracking-widest block">
                    {vehicle.type}
                  </span>
                  <h3 className="text-white font-black text-sm sm:text-base md:text-xl leading-tight tracking-tight truncate md:whitespace-normal">{vehicle.name}</h3>
                  <p className="text-[#6F768B] text-[10px] md:text-xs font-light truncate md:whitespace-normal">{vehicle.subtitle}</p>
                </div>
              </div>

              <div className="mt-0 md:mt-8 pt-0 md:pt-6 border-t-0 md:border-t border-white/5 space-y-1.5 md:space-y-3 shrink-0 text-right md:text-left">
                <div className="hidden md:flex justify-between text-xs">
                  <span className="text-[#6F768B]">Daily Fare</span>
                  <span className="text-white font-bold">₹{vehicle.pricePerDay.toLocaleString()}</span>
                </div>
                <div className="hidden md:flex justify-between text-xs">
                  <span className="text-[#6F768B]">Hourly Fare</span>
                  <span className="text-white font-bold">₹{vehicle.pricePerHour.toLocaleString()}</span>
                </div>
                <div className="hidden md:flex justify-between text-xs">
                  <span className="text-[#6F768B]">Min Rental</span>
                  <span className="text-white font-bold">{vehicle.minHours} hours</span>
                </div>

                {estimate > 0 ? (
                  <div className="pt-0 md:pt-4 border-t-0 md:border-t border-[#FF6500]/20">
                    <p className="text-[9px] md:text-[10px] text-[#6F768B] uppercase font-bold tracking-wider">Est. Cost</p>
                    <p className="text-base sm:text-lg md:text-3xl font-black text-[#FF6500] tracking-tighter mt-0.5">
                      ₹{estimate.toLocaleString()}
                    </p>
                  </div>
                ) : (
                  <div>
                    <p className="text-[9px] text-[#6F768B] uppercase font-bold tracking-wider">From</p>
                    <p className="text-base sm:text-lg md:text-2xl font-black text-[#FF6500] tracking-tighter">
                      ₹{vehicle.pricePerDay.toLocaleString()}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Form */}
            <div className="flex-1 p-6 md:p-8 space-y-6">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-white font-black text-2xl tracking-tight">Book This Machine</h2>
                  <p className="text-xs text-[#6F768B]">No upfront payment. Cancel freely anytime up to 24h prior.</p>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full border border-[#202538] hover:bg-white/5 text-[#6F768B] hover:text-white flex items-center justify-center transition-all"
                >
                  <IconX size={16} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Rental Type */}
                <div className="flex gap-2">
                  {(["daily", "hourly"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => handleRentalType(t)}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider border transition-all ${
                        rentalType === t
                          ? "bg-[#FF6500] border-[#FF6500] text-black"
                          : "bg-transparent border-[#202538] text-[#9EAFBD] hover:border-white/20"
                      }`}
                    >
                      {t === "daily" ? "📅 Daily Booking" : "⏱ Hourly Booking"}
                    </button>
                  ))}
                </div>

                {/* Duration */}
                <div>
                  <label className="text-[10px] text-[#6F768B] uppercase tracking-widest font-extrabold block mb-2">
                    Duration
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {durations.map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDuration(d)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                          form.duration === d
                            ? "bg-[#FF6500]/10 border-[#FF6500] text-[#FF6500]"
                            : "bg-transparent border-[#202538] text-[#6F768B] hover:border-white/10"
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Customer Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-[#6F768B] uppercase font-bold block">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Anurag Bora"
                      className="w-full bg-[#161822] border border-[#202538] rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#FF6500]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-[#6F768B] uppercase font-bold block">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full bg-[#161822] border border-[#202538] rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#FF6500]"
                    />
                  </div>
                </div>

                {/* Email Optional */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-[#6F768B] uppercase font-bold block">Email Address (Optional)</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="e.g. yourname@gmail.com"
                    className="w-full bg-[#161822] border border-[#202538] rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#FF6500]"
                  />
                </div>

                {/* Location + Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-[#6F768B] uppercase font-bold block">Pickup Location</label>
                    <div className="relative">
                      <select
                        name="pickup_location"
                        required
                        value={form.pickup_location}
                        onChange={handleChange}
                        className="w-full bg-[#161822] border border-[#202538] rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#FF6500] appearance-none cursor-pointer"
                      >
                        <option value="">Select pickup point</option>
                        {LOCATIONS.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#6F768B]">
                        <IconChevronDown size={14} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-[#6F768B] uppercase font-bold block">Pickup Date</label>
                    <input
                      type="date"
                      name="pickup_date"
                      required
                      value={form.pickup_date}
                      onChange={handleChange}
                      min={new Date().toISOString().split("T")[0]}
                      className="w-full bg-[#161822] border border-[#202538] rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#FF6500] [color-scheme:dark]"
                    />
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-[#6F768B] uppercase font-bold block">Special Notes / Requests</label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    rows={2}
                    placeholder="e.g. Planning a Shillong route, need dual helmet..."
                    className="w-full bg-[#161822] border border-[#202538] rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#FF6500] resize-none"
                  />
                </div>

                {error && <p className="text-rose-400 text-xs bg-rose-500/10 border border-rose-500/20 p-3 rounded-lg">{error}</p>}

                {/* Booking actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-[#FF6500] hover:bg-orange-500 text-black font-black py-3 rounded-xl text-xs uppercase tracking-widest transition-all active:scale-[0.97]"
                  >
                    {loading ? "Registering booking..." : "Submit Reservation"}
                  </button>
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 border border-[#25D366]/30 bg-[#25D366]/5 hover:bg-[#25D366]/15 text-[#25D366] font-bold px-5 py-3 rounded-xl text-xs transition-all active:scale-[0.97]"
                  >
                    <IconBrandWhatsapp size={14} /> Send WhatsApp Direct
                  </a>
                </div>
              </form>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
