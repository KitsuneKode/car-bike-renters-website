import { render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import TerminalHackerDesign from "./TerminalHackerDesign";
import type { SiteSettings, Vehicle } from "../../utils/db";

const vehicle: Vehicle = {
  id: 7,
  name: "Royal Enfield Himalayan",
  subtitle: "Built for Northeast",
  type: "Adventure Bike",
  category: "Bikes",
  image: "https://example.com/himalayan.jpg",
  pricePerDay: 1500,
  pricePerHour: 220,
  minHours: 3,
  features: ["Dual ABS", "Touring rack"],
  seats: 2,
  fuel: "Petrol",
  transmission: "Manual",
  location: "GS Road / Airport",
  rating: 4.9,
  reviews: 143,
  available: true,
  tag: "Trail Ready",
};

const settings: SiteSettings = {
  businessName: "AXON Rentals",
  whatsappNumber: "+919876500000",
  phoneNumber: "+91 98765 00000",
  email: "hello@example.com",
  address: "GS Road, Guwahati",
  baseDiscountPercent: 8,
  defaultThemeStyle: "terminal",
  heroHeadline: "Command a better rental.",
  heroSubheadline: "Premium vehicles for Northeast routes.",
  heroImage: "https://example.com/hero.jpg",
  promoBannerText: "Live fleet online",
  trustLine: "Verified local operators",
};

describe("TerminalHackerDesign", () => {
  test("renders the CLI mockup with the current Vehicle contract", () => {
    render(
      <TerminalHackerDesign
        vehicles={[vehicle]}
        settings={settings}
        onBookClick={vi.fn()}
        onContactSubmit={vi.fn()}
      />
    );

    expect(screen.getByText(/AXON Rentals/)).toBeTruthy();
    expect(screen.getByText("[Royal Enfield Himalayan]")).toBeTruthy();
    expect(screen.getByText("ID: 000007")).toBeTruthy();
    expect(screen.getByText(/RATE: ₹1500\/DAY/)).toBeTruthy();
  });
});
