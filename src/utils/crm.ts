import type { Booking, Inquiry, Vehicle } from "./db";

export type CrmMetrics = {
  grossBookedValue: number;
  pendingBookings: number;
  activeBookings: number;
  fleetSize: number;
  deployedFleet: number;
  deploymentRate: number;
  averageTicket: number;
};

export type ActivityItem = {
  id: string;
  type: "booking" | "inquiry";
  title: string;
  detail: string;
  createdAt: string;
};

export function buildCrmMetrics(bookings: Booking[], vehicles: Vehicle[]): CrmMetrics {
  const paidBookings = bookings.filter(
    (booking) => booking.status === "approved" || booking.status === "completed"
  );
  const grossBookedValue = paidBookings.reduce(
    (total, booking) => total + (booking.priceEstimate || 0),
    0
  );
  const pendingBookings = bookings.filter((booking) => booking.status === "pending").length;
  const approvedBookings = bookings.filter((booking) => booking.status === "approved").length;
  const deployedFleet = vehicles.filter((vehicle) => !vehicle.available).length;

  return {
    grossBookedValue,
    pendingBookings,
    activeBookings: pendingBookings + approvedBookings,
    fleetSize: vehicles.length,
    deployedFleet,
    deploymentRate: vehicles.length > 0 ? Math.round((deployedFleet / vehicles.length) * 100) : 0,
    averageTicket: paidBookings.length > 0 ? Math.round(grossBookedValue / paidBookings.length) : 0,
  };
}

export function buildWhatsAppUrl(booking: Booking): string {
  const digits = booking.customerPhone.replace(/\D/g, "");
  const phone = digits.length === 10 ? `91${digits}` : digits;
  const message =
    booking.status === "pending"
      ? `Hello ${booking.customerName}, we received booking ${booking.id} for ${booking.vehicleName} on ${booking.pickupDate}. We are checking availability and will confirm shortly.`
      : booking.status === "approved"
        ? `Hello ${booking.customerName}, booking ${booking.id} for ${booking.vehicleName} is approved. Please bring your driving licence and Aadhaar at pickup.`
        : booking.status === "completed"
          ? `Hello ${booking.customerName}, booking ${booking.id} for ${booking.vehicleName} is complete. Thank you for riding with us.`
          : `Hello ${booking.customerName}, booking ${booking.id} for ${booking.vehicleName} has been cancelled. Please contact us if you need help.`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function sortRecentActivity(bookings: Booking[], inquiries: Inquiry[]): ActivityItem[] {
  const bookingActivity = bookings.map((booking) => ({
    id: booking.id,
    type: "booking" as const,
    title: `${booking.customerName} booked ${booking.vehicleName}`,
    detail: `${booking.status} · ${booking.pickupDate} · ₹${booking.priceEstimate.toLocaleString()}`,
    createdAt: booking.createdAt,
  }));

  const inquiryActivity = inquiries.map((inquiry) => ({
    id: inquiry.id,
    type: "inquiry" as const,
    title: `${inquiry.name} sent an inquiry`,
    detail: inquiry.message,
    createdAt: inquiry.createdAt,
  }));

  return [...bookingActivity, ...inquiryActivity].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}
