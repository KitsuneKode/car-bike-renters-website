const DEFAULT_API_URL = "https://api.baserow.io";

export function getBaserowConfig() {
  const token = process.env.BASEROW_TOKEN;
  const tables = {
    vehicles: process.env.BASEROW_VEHICLES_TABLE_ID,
    bookings: process.env.BASEROW_BOOKINGS_TABLE_ID,
    inquiries: process.env.BASEROW_INQUIRIES_TABLE_ID,
    settings: process.env.BASEROW_SETTINGS_TABLE_ID,
  };

  return {
    apiUrl: process.env.BASEROW_API_URL || DEFAULT_API_URL,
    token,
    tables,
    configured: Boolean(token && tables.vehicles && tables.bookings && tables.inquiries && tables.settings),
  };
}

export function sendJson(response, status, body) {
  response.status(status).json(body);
}

export function assertBaserowConfigured(response) {
  const config = getBaserowConfig();
  if (!config.configured) {
    sendJson(response, 503, {
      error:
        "Baserow is not configured. Set BASEROW_TOKEN and the four BASEROW_*_TABLE_ID variables in Vercel.",
    });
    return null;
  }
  return config;
}

async function baserowFetch(config, path, options = {}) {
  const response = await fetch(`${config.apiUrl}${path}`, {
    ...options,
    headers: {
      Authorization: `Token ${config.token}`,
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  const text = await response.text();
  const body = text ? JSON.parse(text) : null;

  if (!response.ok) {
    const detail = body?.detail || body?.error || `Baserow request failed with ${response.status}`;
    throw new Error(Array.isArray(detail) ? detail.join(", ") : String(detail));
  }

  return body;
}

export async function listRows(config, tableId) {
  const body = await baserowFetch(
    config,
    `/api/database/rows/table/${tableId}/?user_field_names=true&size=200`
  );
  return body?.results || [];
}

export async function createRow(config, tableId, row) {
  return baserowFetch(config, `/api/database/rows/table/${tableId}/?user_field_names=true`, {
    method: "POST",
    body: JSON.stringify(row),
  });
}

export async function updateRow(config, tableId, rowId, row) {
  return baserowFetch(config, `/api/database/rows/table/${tableId}/${rowId}/?user_field_names=true`, {
    method: "PATCH",
    body: JSON.stringify(row),
  });
}

export async function deleteRow(config, tableId, rowId) {
  return baserowFetch(config, `/api/database/rows/table/${tableId}/${rowId}/`, {
    method: "DELETE",
  });
}

function readSelect(value, fallback = "") {
  if (typeof value === "object" && value !== null && "value" in value) {
    return value.value;
  }
  return value ?? fallback;
}

function readBoolean(value, fallback = false) {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") return value.toLowerCase() === "true" || value.toLowerCase() === "yes";
  return fallback;
}

function readNumber(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function readFeatures(value) {
  if (Array.isArray(value)) {
    return value.map((item) => (typeof item === "object" && item !== null && "value" in item ? item.value : String(item)));
  }
  if (typeof value === "string") {
    return value.split(",").map((item) => item.trim()).filter(Boolean);
  }
  return [];
}

export function vehicleFromBaserow(row) {
  return {
    id: row.id,
    name: row.Name || "",
    subtitle: row.Subtitle || "",
    type: row.Type || "",
    category: readSelect(row.Category, "Cars"),
    image: row.Image || "",
    pricePerDay: readNumber(row["Price Per Day"]),
    pricePerHour: readNumber(row["Price Per Hour"]),
    minHours: readNumber(row["Min Hours"], 3),
    features: readFeatures(row.Features),
    seats: readNumber(row.Seats, 2),
    fuel: row.Fuel || "Petrol",
    transmission: readSelect(row.Transmission, "Automatic"),
    location: row.Location || "",
    rating: readNumber(row.Rating, 5),
    reviews: readNumber(row.Reviews, 0),
    available: readBoolean(row.Available, true),
    tag: row.Tag || null,
  };
}

export function vehicleToBaserow(vehicle) {
  return {
    Name: vehicle.name,
    Subtitle: vehicle.subtitle,
    Type: vehicle.type,
    Category: vehicle.category,
    Image: vehicle.image,
    "Price Per Day": vehicle.pricePerDay,
    "Price Per Hour": vehicle.pricePerHour,
    "Min Hours": vehicle.minHours,
    Features: vehicle.features.join(", "),
    Seats: vehicle.seats,
    Fuel: vehicle.fuel,
    Transmission: vehicle.transmission,
    Location: vehicle.location,
    Rating: vehicle.rating ?? 5,
    Reviews: vehicle.reviews ?? 0,
    Available: vehicle.available,
    Tag: vehicle.tag || "",
  };
}

export function bookingFromBaserow(row) {
  return {
    id: String(row.id),
    vehicleId: readNumber(row["Vehicle ID"]),
    vehicleName: row["Vehicle Name"] || "",
    vehicleType: row["Vehicle Type"] || "",
    customerName: row["Customer Name"] || "",
    customerPhone: row["Customer Phone"] || "",
    customerEmail: row["Customer Email"] || undefined,
    pickupLocation: row["Pickup Location"] || "",
    pickupDate: row["Pickup Date"] || "",
    rentalType: readSelect(row["Rental Type"], "daily"),
    duration: readNumber(row.Duration, 1),
    priceEstimate: readNumber(row["Price Estimate"]),
    notes: row.Notes || undefined,
    status: readSelect(row.Status, "pending"),
    createdAt: row["Created At"] || row.created_on || new Date().toISOString(),
  };
}

export function bookingToBaserow(booking) {
  return {
    "Vehicle ID": booking.vehicleId,
    "Vehicle Name": booking.vehicleName,
    "Vehicle Type": booking.vehicleType,
    "Customer Name": booking.customerName,
    "Customer Phone": booking.customerPhone,
    "Customer Email": booking.customerEmail || "",
    "Pickup Location": booking.pickupLocation,
    "Pickup Date": booking.pickupDate,
    "Rental Type": booking.rentalType,
    Duration: booking.duration,
    "Price Estimate": booking.priceEstimate,
    Notes: booking.notes || "",
    Status: booking.status || "pending",
    "Created At": booking.createdAt || new Date().toISOString(),
  };
}

export function inquiryFromBaserow(row) {
  return {
    id: String(row.id),
    name: row.Name || "",
    phone: row.Phone || "",
    email: row.Email || undefined,
    subject: row.Subject || undefined,
    message: row.Message || "",
    createdAt: row["Created At"] || row.created_on || new Date().toISOString(),
  };
}

export function inquiryToBaserow(inquiry) {
  return {
    Name: inquiry.name,
    Phone: inquiry.phone,
    Email: inquiry.email || "",
    Subject: inquiry.subject || "",
    Message: inquiry.message,
    "Created At": inquiry.createdAt || new Date().toISOString(),
  };
}

export function settingsFromBaserow(row) {
  return {
    businessName: row["Business Name"] || "AXON RIDE",
    whatsappNumber: row["WhatsApp Number"] || "",
    phoneNumber: row["Phone Number"] || "",
    email: row.Email || "",
    address: row.Address || "",
    baseDiscountPercent: readNumber(row["Base Discount Percent"]),
    defaultThemeStyle: row["Default Theme Style"] || "cyberpunk",
    heroHeadline: row["Hero Headline"] || "",
    heroSubheadline: row["Hero Subheadline"] || "",
    heroImage: row["Hero Image"] || "",
    promoBannerText: row["Promo Banner Text"] || "",
    trustLine: row["Trust Line"] || "",
  };
}

export function settingsToBaserow(settings) {
  return {
    "Business Name": settings.businessName,
    "WhatsApp Number": settings.whatsappNumber,
    "Phone Number": settings.phoneNumber,
    Email: settings.email,
    Address: settings.address,
    "Base Discount Percent": settings.baseDiscountPercent,
    "Default Theme Style": settings.defaultThemeStyle,
    "Hero Headline": settings.heroHeadline,
    "Hero Subheadline": settings.heroSubheadline,
    "Hero Image": settings.heroImage,
    "Promo Banner Text": settings.promoBannerText,
    "Trust Line": settings.trustLine,
  };
}
