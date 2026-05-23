import { describe, expect, test } from "vitest";
import {
  bookingFromBaserow,
  settingsFromBaserow,
  vehicleFromBaserow,
} from "../../api/_baserow";

describe("Baserow row mapping", () => {
  test("maps editable vehicle fields into the site vehicle model", () => {
    expect(
      vehicleFromBaserow({
        id: 12,
        Name: "Toyota Fortuner",
        Subtitle: "Premium Comfort",
        Type: "Luxury SUV",
        Category: "Cars",
        Image: "https://example.com/fortuner.jpg",
        "Price Per Day": 5500,
        "Price Per Hour": 800,
        "Min Hours": 3,
        Features: "Leather Seats, 7 Seater, Sunroof",
        Seats: 7,
        Fuel: "Diesel",
        Transmission: "Automatic",
        Location: "Guwahati Airport",
        Rating: 5,
        Reviews: 48,
        Available: true,
        Tag: "Premium",
      })
    ).toMatchObject({
      id: 12,
      name: "Toyota Fortuner",
      image: "https://example.com/fortuner.jpg",
      pricePerDay: 5500,
      features: ["Leather Seats", "7 Seater", "Sunroof"],
      available: true,
      tag: "Premium",
    });
  });

  test("maps booking status and customer contact fields", () => {
    expect(
      bookingFromBaserow({
        id: 44,
        "Vehicle ID": 12,
        "Vehicle Name": "Toyota Fortuner",
        "Vehicle Type": "Luxury SUV",
        "Customer Name": "Asha",
        "Customer Phone": "+919876543210",
        "Customer Email": "asha@example.com",
        "Pickup Location": "Airport",
        "Pickup Date": "2026-05-24",
        "Rental Type": "daily",
        Duration: 3,
        "Price Estimate": 16500,
        Notes: "Family airport pickup",
        Status: "pending",
        "Created At": "2026-05-23T05:00:00.000Z",
      })
    ).toMatchObject({
      id: "44",
      customerPhone: "+919876543210",
      status: "pending",
      priceEstimate: 16500,
    });
  });

  test("maps all business-owned site settings", () => {
    expect(
      settingsFromBaserow({
        "Business Name": "North East Wheels",
        "WhatsApp Number": "+919000000000",
        "Phone Number": "+918000000000",
        Email: "hello@example.com",
        Address: "GS Road",
        "Base Discount Percent": 12,
        "Default Theme Style": "airport_concierge",
        "Hero Headline": "Rent the right ride.",
        "Hero Subheadline": "Airport delivery and clean vehicles.",
        "Hero Image": "https://example.com/hero.jpg",
        "Promo Banner Text": "Airport delivery available.",
        "Trust Line": "Airport delivery · Digital KYC",
      })
    ).toEqual({
      businessName: "North East Wheels",
      whatsappNumber: "+919000000000",
      phoneNumber: "+918000000000",
      email: "hello@example.com",
      address: "GS Road",
      baseDiscountPercent: 12,
      defaultThemeStyle: "airport_concierge",
      heroHeadline: "Rent the right ride.",
      heroSubheadline: "Airport delivery and clean vehicles.",
      heroImage: "https://example.com/hero.jpg",
      promoBannerText: "Airport delivery available.",
      trustLine: "Airport delivery · Digital KYC",
    });
  });
});
