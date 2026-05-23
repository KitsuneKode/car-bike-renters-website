import {
  assertBaserowConfigured,
  bookingFromBaserow,
  inquiryFromBaserow,
  listRows,
  sendJson,
  settingsFromBaserow,
  vehicleFromBaserow,
} from "./_baserow.js";

export default async function handler(request, response) {
  if (request.method !== "GET") {
    sendJson(response, 405, { error: "Method not allowed" });
    return;
  }

  const config = assertBaserowConfigured(response);
  if (!config) return;

  try {
    const [vehicles, bookings, inquiries, settingsRows] = await Promise.all([
      listRows(config, config.tables.vehicles),
      listRows(config, config.tables.bookings),
      listRows(config, config.tables.inquiries),
      listRows(config, config.tables.settings),
    ]);

    sendJson(response, 200, {
      vehicles: vehicles.map(vehicleFromBaserow),
      bookings: bookings.map(bookingFromBaserow),
      inquiries: inquiries.map(inquiryFromBaserow),
      settings: settingsRows[0] ? settingsFromBaserow(settingsRows[0]) : null,
    });
  } catch (error) {
    sendJson(response, 502, { error: error instanceof Error ? error.message : "Baserow request failed" });
  }
}
