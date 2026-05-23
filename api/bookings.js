import {
  assertBaserowConfigured,
  bookingFromBaserow,
  bookingToBaserow,
  createRow,
  sendJson,
  updateRow,
} from "./_baserow.js";

export default async function handler(request, response) {
  const config = assertBaserowConfigured(response);
  if (!config) return;

  try {
    if (request.method === "POST") {
      const created = await createRow(
        config,
        config.tables.bookings,
        bookingToBaserow({ ...request.body, status: "pending" })
      );
      sendJson(response, 201, bookingFromBaserow(created));
      return;
    }

    if (request.method === "PATCH") {
      const { id, status } = request.body;
      if (!id || !status) {
        sendJson(response, 400, { error: "Missing booking id or status" });
        return;
      }
      const updated = await updateRow(config, config.tables.bookings, id, { Status: status });
      sendJson(response, 200, bookingFromBaserow(updated));
      return;
    }

    sendJson(response, 405, { error: "Method not allowed" });
  } catch (error) {
    sendJson(response, 502, { error: error instanceof Error ? error.message : "Baserow request failed" });
  }
}
