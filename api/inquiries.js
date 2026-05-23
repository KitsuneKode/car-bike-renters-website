import {
  assertBaserowConfigured,
  createRow,
  inquiryFromBaserow,
  inquiryToBaserow,
  sendJson,
} from "./_baserow.js";

export default async function handler(request, response) {
  const config = assertBaserowConfigured(response);
  if (!config) return;

  try {
    if (request.method === "POST") {
      const created = await createRow(config, config.tables.inquiries, inquiryToBaserow(request.body));
      sendJson(response, 201, inquiryFromBaserow(created));
      return;
    }

    sendJson(response, 405, { error: "Method not allowed" });
  } catch (error) {
    sendJson(response, 502, { error: error instanceof Error ? error.message : "Baserow request failed" });
  }
}
