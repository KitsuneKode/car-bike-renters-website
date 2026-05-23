import {
  assertBaserowConfigured,
  createRow,
  listRows,
  sendJson,
  settingsFromBaserow,
  settingsToBaserow,
  updateRow,
} from "./_baserow.js";

export default async function handler(request, response) {
  const config = assertBaserowConfigured(response);
  if (!config) return;

  try {
    if (request.method === "PATCH") {
      const rows = await listRows(config, config.tables.settings);
      const payload = settingsToBaserow(request.body);
      const saved = rows[0]
        ? await updateRow(config, config.tables.settings, rows[0].id, payload)
        : await createRow(config, config.tables.settings, payload);
      sendJson(response, 200, settingsFromBaserow(saved));
      return;
    }

    sendJson(response, 405, { error: "Method not allowed" });
  } catch (error) {
    sendJson(response, 502, { error: error instanceof Error ? error.message : "Baserow request failed" });
  }
}
