import { describe, expect, test } from "vitest";
import type { Booking, Inquiry, Vehicle } from "./db";
import { buildCrmMetrics, buildWhatsAppUrl, sortRecentActivity } from "./crm";

const bookings: Booking[] = [
  {
    id: "BK-1",
    vehicleId: 1,
    vehicleName: "Thar",
    vehicleType: "SUV",
    customerName: "Asha",
    customerPhone: "9876543210",
    pickupLocation: "Airport",
    pickupDate: "2026-05-25",
    rentalType: "daily",
    duration: 2,
    priceEstimate: 7000,
    status: "approved",
    createdAt: "2026-05-20T10:00:00.000Z",
  },
  {
    id: "BK-2",
    vehicleId: 2,
    vehicleName: "Himalayan",
    vehicleType: "Bike",
    customerName: "Rohan",
    customerPhone: "+91 90000 00000",
    pickupLocation: "GS Road",
    pickupDate: "2026-05-26",
    rentalType: "daily",
    duration: 3,
    priceEstimate: 4500,
    status: "pending",
    createdAt: "2026-05-21T10:00:00.000Z",
  },
];

const vehicles: Vehicle[] = [
  {
    id: 1,
    name: "Thar",
    subtitle: "Adventure",
    type: "SUV",
    category: "Cars",
    image: "",
    pricePerDay: 3500,
    pricePerHour: 500,
    minHours: 3,
    features: [],
    seats: 4,
    fuel: "Diesel",
    transmission: "Manual",
    location: "Airport",
    rating: 4.9,
    reviews: 10,
    available: false,
    tag: null,
  },
];

const inquiries: Inquiry[] = [
  {
    id: "INQ-1",
    name: "Mira",
    phone: "91111 11111",
    message: "Need a scooter",
    createdAt: "2026-05-22T10:00:00.000Z",
  },
];

describe("crm helpers", () => {
  test("builds operator metrics from bookings and fleet", () => {
    expect(buildCrmMetrics(bookings, vehicles)).toEqual({
      grossBookedValue: 7000,
      pendingBookings: 1,
      activeBookings: 2,
      fleetSize: 1,
      deployedFleet: 1,
      deploymentRate: 100,
      averageTicket: 7000,
    });
  });

  test("builds WhatsApp links with normalized Indian phone numbers", () => {
    expect(buildWhatsAppUrl(bookings[0])).toContain("https://wa.me/919876543210?");
    expect(decodeURIComponent(buildWhatsAppUrl(bookings[1]))).toContain("BK-2");
  });

  test("sorts mixed activity newest first", () => {
    const activity = sortRecentActivity(bookings, inquiries);

    expect(activity.map((item) => item.id)).toEqual(["INQ-1", "BK-2", "BK-1"]);
  });
});
