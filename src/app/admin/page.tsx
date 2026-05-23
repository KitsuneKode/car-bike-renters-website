import React, { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { STYLE_OPTIONS } from "../../components/StyleSwitcher";
import {
  IconBrandWhatsapp,
  IconCalendar,
  IconCar,
  IconCheck,
  IconDashboard,
  IconEdit,
  IconMail,
  IconPlus,
  IconSettings,
  IconTrash,
  IconX,
} from "../../components/TablerIcons";
import { buildCrmMetrics, buildWhatsAppUrl, sortRecentActivity } from "../../utils/crm";
import {
  type Booking,
  type SiteSettings,
  type Vehicle,
  useAddVehicle,
  useBookings,
  useDataSourceStatus,
  useDeleteVehicle,
  useInquiries,
  useSettings,
  useUpdateBooking,
  useUpdateSettings,
  useUpdateVehicle,
  useVehicles,
} from "../../utils/db";

type AdminTab = "overview" | "bookings" | "fleet" | "inquiries" | "settings";

type VehicleForm = {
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
  available: boolean;
};

const tabs: Array<{ id: AdminTab; label: string; icon: React.ReactNode }> = [
  { id: "overview", label: "Overview", icon: <IconDashboard size={16} /> },
  { id: "bookings", label: "Bookings", icon: <IconCalendar size={16} /> },
  { id: "fleet", label: "Fleet", icon: <IconCar size={16} /> },
  { id: "inquiries", label: "Inquiries", icon: <IconMail size={16} /> },
  { id: "settings", label: "Settings", icon: <IconSettings size={16} /> },
];

const emptyVehicleForm: VehicleForm = {
  name: "",
  subtitle: "",
  type: "SUV",
  category: "Cars",
  image: "",
  pricePerDay: 1500,
  pricePerHour: 200,
  minHours: 3,
  features: "GPS, ABS, Deep cleaned",
  seats: 4,
  fuel: "Petrol",
  transmission: "Automatic",
  location: "Guwahati Hub",
  tag: "",
  available: true,
};

const statusStyles: Record<Booking["status"], string> = {
  pending: "border-amber-300/30 bg-amber-300/10 text-amber-200",
  approved: "border-emerald-300/30 bg-emerald-300/10 text-emerald-200",
  completed: "border-sky-300/30 bg-sky-300/10 text-sky-200",
  cancelled: "border-rose-300/30 bg-rose-300/10 text-rose-200",
};

function formatMoney(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function toVehiclePayload(form: VehicleForm): Omit<Vehicle, "id" | "rating" | "reviews"> {
  return {
    name: form.name.trim(),
    subtitle: form.subtitle.trim(),
    type: form.type.trim(),
    category: form.category,
    image:
      form.image.trim() ||
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1200&auto=format&fit=crop",
    pricePerDay: Number(form.pricePerDay),
    pricePerHour: Number(form.pricePerHour),
    minHours: Number(form.minHours),
    features: form.features
      .split(",")
      .map((feature) => feature.trim())
      .filter(Boolean),
    seats: Number(form.seats),
    fuel: form.fuel.trim(),
    transmission: form.transmission,
    location: form.location.trim(),
    available: form.available,
    tag: form.tag.trim() || null,
  };
}

function vehicleToForm(vehicle: Vehicle): VehicleForm {
  return {
    name: vehicle.name,
    subtitle: vehicle.subtitle,
    type: vehicle.type,
    category: vehicle.category,
    image: vehicle.image,
    pricePerDay: vehicle.pricePerDay,
    pricePerHour: vehicle.pricePerHour,
    minHours: vehicle.minHours,
    features: vehicle.features.join(", "),
    seats: vehicle.seats,
    fuel: vehicle.fuel,
    transmission: vehicle.transmission,
    location: vehicle.location,
    tag: vehicle.tag ?? "",
    available: vehicle.available,
  };
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.18em] text-stone-500">
        {label}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-lg border border-stone-800 bg-stone-950 px-3 py-2 text-sm text-stone-100 transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400/15";

export default function AdminCRM() {
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [statusFilter, setStatusFilter] = useState<Booking["status"] | "all">("all");
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [showVehicleForm, setShowVehicleForm] = useState(false);
  const [vehicleForm, setVehicleForm] = useState<VehicleForm>(emptyVehicleForm);
  const [settingsForm, setSettingsForm] = useState<SiteSettings | null>(null);
  const [isEmbedded, setIsEmbedded] = useState(false);
  const dataSource = useDataSourceStatus();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab");
    if (tab && tabs.some((item) => item.id === tab)) {
      setActiveTab(tab as AdminTab);
    }
    setIsEmbedded(params.get("embed") === "true");
  }, []);

  const { data: vehicles = [], isLoading: loadingVehicles, error: vehiclesError } = useVehicles();
  const { data: bookings = [], isLoading: loadingBookings, error: bookingsError } = useBookings();
  const { data: inquiries = [], isLoading: loadingInquiries, error: inquiriesError } = useInquiries();
  const { data: settings, isLoading: loadingSettings, error: settingsError } = useSettings();

  const addVehicle = useAddVehicle();
  const updateVehicle = useUpdateVehicle();
  const deleteVehicle = useDeleteVehicle();
  const updateBooking = useUpdateBooking();
  const updateSettings = useUpdateSettings();

  useEffect(() => {
    if (settings) {
      setSettingsForm(settings);
    }
  }, [settings]);

  const metrics = useMemo(() => buildCrmMetrics(bookings, vehicles), [bookings, vehicles]);
  const recentActivity = useMemo(
    () => sortRecentActivity(bookings, inquiries).slice(0, 8),
    [bookings, inquiries]
  );
  const filteredBookings = useMemo(
    () =>
      statusFilter === "all"
        ? bookings
        : bookings.filter((booking) => booking.status === statusFilter),
    [bookings, statusFilter]
  );
  const pendingBookings = bookings.filter((booking) => booking.status === "pending");

  const isLoading = loadingVehicles || loadingBookings || loadingInquiries || loadingSettings;
  const loadError = vehiclesError || bookingsError || inquiriesError || settingsError;

  const resetVehicleWork = () => {
    setEditingVehicle(null);
    setVehicleForm(emptyVehicleForm);
    setShowVehicleForm(false);
  };

  const handleVehicleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const payload = toVehiclePayload(vehicleForm);

    if (!payload.name || !payload.type || !payload.location) {
      toast.error("Name, type, and location are required.");
      return;
    }

    if (editingVehicle) {
      updateVehicle.mutate(
        {
          ...payload,
          id: editingVehicle.id,
          rating: editingVehicle.rating,
          reviews: editingVehicle.reviews,
        },
        {
          onSuccess: () => {
            toast.success("Vehicle updated.");
            resetVehicleWork();
          },
          onError: () => toast.error("Could not update vehicle."),
        }
      );
      return;
    }

    addVehicle.mutate(payload, {
      onSuccess: () => {
        toast.success("Vehicle added.");
        resetVehicleWork();
      },
      onError: () => toast.error("Could not add vehicle."),
    });
  };

  const handleBookingStatus = (id: string, status: Booking["status"]) => {
    updateBooking.mutate(
      { id, status },
      {
        onSuccess: () => toast.success(`Booking marked ${status}.`),
        onError: () => toast.error("Could not update booking."),
      }
    );
  };

  const handleSettingsSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!settingsForm) return;

    updateSettings.mutate(settingsForm, {
      onSuccess: () => toast.success("Settings saved."),
      onError: () => toast.error("Could not save settings."),
    });
  };

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {[
          ["Gross booked", formatMoney(metrics.grossBookedValue), "Approved and completed rides"],
          ["Active work", String(metrics.activeBookings), `${metrics.pendingBookings} need review`],
          ["Fleet deployed", `${metrics.deployedFleet}/${metrics.fleetSize}`, `${metrics.deploymentRate}% on road`],
          ["Avg ticket", formatMoney(metrics.averageTicket), "Confirmed booking value"],
        ].map(([label, value, detail]) => (
          <section key={label} className="rounded-lg border border-stone-800 bg-stone-950 p-4">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-stone-500">
              {label}
            </p>
            <p className="mt-2 text-2xl font-black tabular-nums text-stone-50">{value}</p>
            <p className="mt-1 text-xs text-stone-500">{detail}</p>
          </section>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr]">
        <section className="rounded-lg border border-stone-800 bg-stone-950">
          <div className="flex items-center justify-between border-b border-stone-800 p-4">
            <div>
              <h2 className="text-sm font-black uppercase tracking-[0.18em] text-stone-100">
                Review queue
              </h2>
              <p className="mt-1 text-xs text-stone-500">Approve, reject, or contact customers fast.</p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab("bookings")}
              className="rounded-lg border border-stone-700 px-3 py-2 text-xs font-bold text-stone-200 transition hover:border-orange-400 hover:text-orange-200"
            >
              Open bookings
            </button>
          </div>
          <div className="divide-y divide-stone-900">
            {pendingBookings.length === 0 ? (
              <p className="p-6 text-sm text-stone-500">No pending bookings right now.</p>
            ) : (
              pendingBookings.slice(0, 5).map((booking) => (
                <div key={booking.id} className="flex flex-col gap-3 p-4 md:flex-row md:items-center">
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-stone-100">{booking.customerName}</p>
                    <p className="mt-1 text-sm text-stone-500">
                      {booking.vehicleName} · {booking.pickupDate} · {formatMoney(booking.priceEstimate)}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleBookingStatus(booking.id, "approved")}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-400 px-3 py-2 text-xs font-black text-emerald-950 transition hover:bg-emerald-300"
                    >
                      <IconCheck size={14} /> Approve
                    </button>
                    <a
                      href={buildWhatsAppUrl(booking)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-stone-700 px-3 py-2 text-xs font-bold text-stone-200 transition hover:border-emerald-400 hover:text-emerald-200"
                    >
                      <IconBrandWhatsapp size={14} /> WhatsApp
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="rounded-lg border border-stone-800 bg-stone-950 p-4">
          <h2 className="text-sm font-black uppercase tracking-[0.18em] text-stone-100">
            Recent activity
          </h2>
          <div className="mt-4 space-y-3">
            {recentActivity.length === 0 ? (
              <p className="text-sm text-stone-500">Activity appears here after bookings or inquiries arrive.</p>
            ) : (
              recentActivity.map((item) => (
                <div key={`${item.type}-${item.id}`} className="border-b border-stone-900 pb-3 last:border-0">
                  <div className="flex items-center justify-between gap-3">
                    <p className="truncate text-sm font-bold text-stone-100">{item.title}</p>
                    <span className="rounded border border-stone-800 px-1.5 py-0.5 text-[10px] uppercase text-stone-500">
                      {item.type}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-stone-500">{item.detail}</p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );

  const renderBookings = () => (
    <section className="rounded-lg border border-stone-800 bg-stone-950">
      <div className="flex flex-col gap-3 border-b border-stone-800 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.18em]">Bookings</h2>
          <p className="mt-1 text-xs text-stone-500">Pipeline view for customer requests and dispatch.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(["all", "pending", "approved", "completed", "cancelled"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-lg border px-3 py-2 text-xs font-bold capitalize transition ${
                statusFilter === status
                  ? "border-orange-400 bg-orange-400 text-black"
                  : "border-stone-800 text-stone-400 hover:border-stone-600 hover:text-stone-100"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>
      <div className="divide-y divide-stone-900">
        {filteredBookings.map((booking) => (
          <article key={booking.id} className="grid gap-4 p-4 xl:grid-cols-[1fr_auto]">
            <div className="grid gap-2 md:grid-cols-4">
              <div className="md:col-span-2">
                <p className="font-black text-stone-100">{booking.customerName}</p>
                <p className="mt-1 text-sm text-stone-500">{booking.customerPhone}</p>
              </div>
              <div>
                <p className="text-sm font-bold text-stone-100">{booking.vehicleName}</p>
                <p className="mt-1 text-xs text-stone-500">{booking.pickupDate}</p>
              </div>
              <div>
                <p className="text-sm font-black text-stone-100">{formatMoney(booking.priceEstimate)}</p>
                <span
                  className={`mt-1 inline-flex rounded border px-2 py-0.5 text-[10px] font-black uppercase ${statusStyles[booking.status]}`}
                >
                  {booking.status}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 xl:justify-end">
              {(["approved", "completed", "cancelled"] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => handleBookingStatus(booking.id, status)}
                  className="rounded-lg border border-stone-800 px-3 py-2 text-xs font-bold capitalize text-stone-300 transition hover:border-orange-400 hover:text-orange-200"
                >
                  {status}
                </button>
              ))}
              <a
                href={buildWhatsAppUrl(booking)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 px-3 py-2 text-xs font-bold text-emerald-200 transition hover:bg-emerald-400 hover:text-emerald-950"
              >
                <IconBrandWhatsapp size={14} /> WhatsApp
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );

  const renderFleet = () => (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.18em]">Fleet manager</h2>
          <p className="mt-1 text-xs text-stone-500">Add, edit, publish, and retire rentable vehicles.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingVehicle(null);
            setVehicleForm(emptyVehicleForm);
            setShowVehicleForm(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-400 px-4 py-2 text-sm font-black text-black transition hover:bg-orange-300"
        >
          <IconPlus size={16} /> Add vehicle
        </button>
      </div>

      {showVehicleForm && (
        <form onSubmit={handleVehicleSubmit} className="rounded-lg border border-stone-800 bg-stone-950 p-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-black uppercase tracking-[0.18em]">
              {editingVehicle ? "Edit vehicle" : "New vehicle"}
            </h3>
            <button
              type="button"
              onClick={resetVehicleWork}
              className="rounded-lg border border-stone-800 p-2 text-stone-400 transition hover:text-stone-100"
              aria-label="Close vehicle form"
            >
              <IconX size={16} />
            </button>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            <Field label="Name">
              <input className={inputClass} value={vehicleForm.name} onChange={(e) => setVehicleForm({ ...vehicleForm, name: e.target.value })} />
            </Field>
            <Field label="Subtitle">
              <input className={inputClass} value={vehicleForm.subtitle} onChange={(e) => setVehicleForm({ ...vehicleForm, subtitle: e.target.value })} />
            </Field>
            <Field label="Type">
              <input className={inputClass} value={vehicleForm.type} onChange={(e) => setVehicleForm({ ...vehicleForm, type: e.target.value })} />
            </Field>
            <Field label="Category">
              <select className={inputClass} value={vehicleForm.category} onChange={(e) => setVehicleForm({ ...vehicleForm, category: e.target.value as Vehicle["category"] })}>
                <option>Cars</option>
                <option>Bikes</option>
                <option>Scooters</option>
              </select>
            </Field>
            <Field label="Daily price">
              <input type="number" className={inputClass} value={vehicleForm.pricePerDay} onChange={(e) => setVehicleForm({ ...vehicleForm, pricePerDay: Number(e.target.value) })} />
            </Field>
            <Field label="Hourly price">
              <input type="number" className={inputClass} value={vehicleForm.pricePerHour} onChange={(e) => setVehicleForm({ ...vehicleForm, pricePerHour: Number(e.target.value) })} />
            </Field>
            <Field label="Seats">
              <input type="number" className={inputClass} value={vehicleForm.seats} onChange={(e) => setVehicleForm({ ...vehicleForm, seats: Number(e.target.value) })} />
            </Field>
            <Field label="Available">
              <select className={inputClass} value={vehicleForm.available ? "yes" : "no"} onChange={(e) => setVehicleForm({ ...vehicleForm, available: e.target.value === "yes" })}>
                <option value="yes">Available</option>
                <option value="no">Booked out</option>
              </select>
            </Field>
            <Field label="Location">
              <input className={inputClass} value={vehicleForm.location} onChange={(e) => setVehicleForm({ ...vehicleForm, location: e.target.value })} />
            </Field>
            <Field label="Fuel">
              <input className={inputClass} value={vehicleForm.fuel} onChange={(e) => setVehicleForm({ ...vehicleForm, fuel: e.target.value })} />
            </Field>
            <Field label="Transmission">
              <select className={inputClass} value={vehicleForm.transmission} onChange={(e) => setVehicleForm({ ...vehicleForm, transmission: e.target.value as Vehicle["transmission"] })}>
                <option>Automatic</option>
                <option>Manual</option>
              </select>
            </Field>
            <Field label="Tag">
              <input className={inputClass} value={vehicleForm.tag} onChange={(e) => setVehicleForm({ ...vehicleForm, tag: e.target.value })} />
            </Field>
            <div className="md:col-span-2">
              <Field label="Image URL">
                <input className={inputClass} value={vehicleForm.image} onChange={(e) => setVehicleForm({ ...vehicleForm, image: e.target.value })} />
              </Field>
            </div>
            <div className="md:col-span-2">
              <Field label="Features, comma separated">
                <input className={inputClass} value={vehicleForm.features} onChange={(e) => setVehicleForm({ ...vehicleForm, features: e.target.value })} />
              </Field>
            </div>
          </div>
          <button
            type="submit"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-orange-400 px-4 py-2 text-sm font-black text-black transition hover:bg-orange-300"
          >
            <IconCheck size={16} /> Save vehicle
          </button>
        </form>
      )}

      <section className="overflow-hidden rounded-lg border border-stone-800 bg-stone-950">
        {vehicles.map((vehicle) => (
          <article key={vehicle.id} className="grid gap-4 border-b border-stone-900 p-4 last:border-0 lg:grid-cols-[72px_1fr_auto] lg:items-center">
            <img src={vehicle.image} alt="" className="h-16 w-24 rounded-lg object-cover lg:w-16" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-black text-stone-100">{vehicle.name}</h3>
                <span className="rounded border border-stone-800 px-2 py-0.5 text-[10px] uppercase text-stone-500">
                  {vehicle.category}
                </span>
                <span className={vehicle.available ? "text-xs font-bold text-emerald-300" : "text-xs font-bold text-amber-300"}>
                  {vehicle.available ? "Available" : "Booked out"}
                </span>
              </div>
              <p className="mt-1 text-sm text-stone-500">
                {vehicle.location} · {formatMoney(vehicle.pricePerDay)}/day · {vehicle.features.slice(0, 3).join(", ")}
              </p>
            </div>
            <div className="flex gap-2 lg:justify-end">
              <button
                type="button"
                onClick={() => {
                  setEditingVehicle(vehicle);
                  setVehicleForm(vehicleToForm(vehicle));
                  setShowVehicleForm(true);
                }}
                className="rounded-lg border border-stone-800 p-2 text-stone-300 transition hover:border-orange-400 hover:text-orange-200"
                aria-label={`Edit ${vehicle.name}`}
              >
                <IconEdit size={16} />
              </button>
              <button
                type="button"
                onClick={() =>
                  deleteVehicle.mutate(vehicle.id, {
                    onSuccess: () => toast.success("Vehicle deleted."),
                    onError: () => toast.error("Could not delete vehicle."),
                  })
                }
                className="rounded-lg border border-stone-800 p-2 text-stone-300 transition hover:border-rose-400 hover:text-rose-200"
                aria-label={`Delete ${vehicle.name}`}
              >
                <IconTrash size={16} />
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );

  const renderInquiries = () => (
    <section className="rounded-lg border border-stone-800 bg-stone-950">
      <div className="border-b border-stone-800 p-4">
        <h2 className="text-sm font-black uppercase tracking-[0.18em]">Inquiries</h2>
        <p className="mt-1 text-xs text-stone-500">Lightweight lead inbox for calls and follow-ups.</p>
      </div>
      <div className="divide-y divide-stone-900">
        {inquiries.length === 0 ? (
          <p className="p-6 text-sm text-stone-500">No inquiries yet.</p>
        ) : (
          inquiries.map((inquiry) => (
            <article key={inquiry.id} className="grid gap-3 p-4 md:grid-cols-[1fr_auto]">
              <div>
                <p className="font-black text-stone-100">{inquiry.name}</p>
                <p className="mt-1 text-sm text-stone-500">{inquiry.message}</p>
              </div>
              <div className="text-sm text-stone-400 md:text-right">
                <p>{inquiry.phone}</p>
                {inquiry.email && <p className="mt-1 text-stone-500">{inquiry.email}</p>}
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );

  const renderSettings = () => {
    if (!settingsForm) {
      return <p className="text-sm text-stone-500">Settings are loading.</p>;
    }

    return (
      <form onSubmit={handleSettingsSubmit} className="rounded-lg border border-stone-800 bg-stone-950 p-4">
        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.18em]">Business settings</h2>
          <p className="mt-1 text-xs text-stone-500">These fields control public copy and contact actions.</p>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <Field label="Business name">
            <input className={inputClass} value={settingsForm.businessName} onChange={(e) => setSettingsForm({ ...settingsForm, businessName: e.target.value })} />
          </Field>
          <Field label="WhatsApp number">
            <input className={inputClass} value={settingsForm.whatsappNumber} onChange={(e) => setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })} />
          </Field>
          <Field label="Phone number">
            <input className={inputClass} value={settingsForm.phoneNumber} onChange={(e) => setSettingsForm({ ...settingsForm, phoneNumber: e.target.value })} />
          </Field>
          <Field label="Email">
            <input className={inputClass} value={settingsForm.email} onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })} />
          </Field>
          <div className="md:col-span-2">
            <Field label="Address">
              <input className={inputClass} value={settingsForm.address} onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field label="Hero headline">
              <input className={inputClass} value={settingsForm.heroHeadline} onChange={(e) => setSettingsForm({ ...settingsForm, heroHeadline: e.target.value })} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field label="Hero supporting copy">
              <textarea className={`${inputClass} min-h-24`} value={settingsForm.heroSubheadline} onChange={(e) => setSettingsForm({ ...settingsForm, heroSubheadline: e.target.value })} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field label="Hero image URL">
              <input className={inputClass} value={settingsForm.heroImage} onChange={(e) => setSettingsForm({ ...settingsForm, heroImage: e.target.value })} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field label="Promo banner">
              <input className={inputClass} value={settingsForm.promoBannerText} onChange={(e) => setSettingsForm({ ...settingsForm, promoBannerText: e.target.value })} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field label="Trust line">
              <input className={inputClass} value={settingsForm.trustLine} onChange={(e) => setSettingsForm({ ...settingsForm, trustLine: e.target.value })} />
            </Field>
          </div>
          <Field label="Discount percent">
            <input type="number" className={inputClass} value={settingsForm.baseDiscountPercent} onChange={(e) => setSettingsForm({ ...settingsForm, baseDiscountPercent: Number(e.target.value) })} />
          </Field>
          <Field label="Default website theme">
            <select className={inputClass} value={settingsForm.defaultThemeStyle} onChange={(e) => setSettingsForm({ ...settingsForm, defaultThemeStyle: e.target.value })}>
              {STYLE_OPTIONS.map((style) => (
                <option key={style.id} value={style.id}>
                  {style.name}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <button
          type="submit"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-orange-400 px-4 py-2 text-sm font-black text-black transition hover:bg-orange-300"
        >
          <IconCheck size={16} /> Save settings
        </button>
      </form>
    );
  };

  const content = (() => {
    if (isLoading) {
      return <div className="rounded-lg border border-stone-800 bg-stone-950 p-6 text-sm text-stone-400">Loading operations data.</div>;
    }

    if (loadError) {
      return (
        <div className="rounded-lg border border-rose-400/30 bg-rose-400/10 p-6 text-sm text-rose-100">
          Could not load CRM data. Check your Baserow token and table IDs, or switch back to local demo mode.
        </div>
      );
    }

    if (activeTab === "overview") return renderOverview();
    if (activeTab === "bookings") return renderBookings();
    if (activeTab === "fleet") return renderFleet();
    if (activeTab === "inquiries") return renderInquiries();
    return renderSettings();
  })();

  return (
    <div className="min-h-screen bg-[#0b0c0f] text-stone-100">
      {!isEmbedded && (
        <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-stone-800 bg-[#090a0d] p-4 lg:block">
          <div className="mb-8">
            <p className="text-[10px] font-black uppercase tracking-[0.28em] text-orange-300">AXON RIDE</p>
            <h1 className="mt-2 text-xl font-black tracking-tight">Rental CRM</h1>
          </div>
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-bold transition ${
                  activeTab === tab.id
                    ? "bg-stone-100 text-stone-950"
                    : "text-stone-400 hover:bg-stone-900 hover:text-stone-100"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </nav>
        </aside>
      )}

      <main className={isEmbedded ? "p-4 md:p-6" : "p-4 md:p-6 lg:ml-64"}>
        <header className="mb-6 flex flex-col gap-3 border-b border-stone-800 pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.24em] text-stone-500">
              Operations workspace
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-stone-50">
              Run bookings, fleet, and leads from one place.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg border border-stone-800 bg-stone-950 px-3 py-2 text-xs font-bold text-stone-300">
              {dataSource}
            </span>
            {!isEmbedded && (
              <div className="flex rounded-lg border border-stone-800 bg-stone-950 p-1 lg:hidden">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-md p-2 transition ${
                      activeTab === tab.id ? "bg-stone-100 text-stone-950" : "text-stone-500"
                    }`}
                    aria-label={tab.label}
                  >
                    {tab.icon}
                  </button>
                ))}
              </div>
            )}
          </div>
        </header>

        {content}
      </main>
    </div>
  );
}
