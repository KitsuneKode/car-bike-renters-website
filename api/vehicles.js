import {
  assertBaserowConfigured,
  createRow,
  deleteRow,
  sendJson,
  updateRow,
  vehicleFromBaserow,
  vehicleToBaserow,
} from "./_baserow.js";

export default async function handler(request, response) {
  const config = assertBaserowConfigured(response);
  if (!config) return;

  try {
    if (request.method === "POST") {
      const created = await createRow(config, config.tables.vehicles, vehicleToBaserow(request.body));
      sendJson(response, 201, vehicleFromBaserow(created));
      return;
    }

    if (request.method === "PATCH") {
      const { id, ...vehicle } = request.body;
      const updated = await updateRow(config, config.tables.vehicles, id, vehicleToBaserow(vehicle));
      sendJson(response, 200, vehicleFromBaserow(updated));
      return;
    }

    if (request.method === "DELETE") {
      const id = request.query.id;
      if (!id) {
        sendJson(response, 400, { error: "Missing vehicle id" });
        return;
      }
      await deleteRow(config, config.tables.vehicles, id);
      sendJson(response, 200, { id: Number(id) });
      return;
    }

    sendJson(response, 405, { error: "Method not allowed" });
  } catch (error) {
    sendJson(response, 502, { error: error instanceof Error ? error.message : "Baserow request failed" });
  }
}
