import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      vehicle_id,
      vehicle_name,
      vehicle_type,
      customer_name,
      customer_phone,
      customer_email,
      pickup_location,
      pickup_date,
      rental_type,
      duration,
      price_estimate,
      notes,
    } = body;

    if (
      !vehicle_id ||
      !vehicle_name ||
      !customer_name ||
      !customer_phone ||
      !pickup_location ||
      !pickup_date ||
      !rental_type ||
      !duration
    ) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Basic phone validation
    const phoneClean = customer_phone.replace(/\s+/g, "");
    if (phoneClean.length < 10) {
      return Response.json(
        { error: "Please enter a valid phone number" },
        { status: 400 },
      );
    }

    const result = await sql`
      INSERT INTO bookings (
        vehicle_id, vehicle_name, vehicle_type,
        customer_name, customer_phone, customer_email,
        pickup_location, pickup_date,
        rental_type, duration, price_estimate, notes,
        status
      ) VALUES (
        ${vehicle_id}, ${vehicle_name}, ${vehicle_type},
        ${customer_name}, ${phoneClean}, ${customer_email || null},
        ${pickup_location}, ${pickup_date},
        ${rental_type}, ${duration}, ${price_estimate || null}, ${notes || null},
        'pending'
      )
      RETURNING id, status, created_at
    `;

    const booking = result[0];

    return Response.json({
      success: true,
      booking_id: booking.id,
      message: `Booking #${booking.id} received! Our team will call you at ${phoneClean} within 15 minutes.`,
    });
  } catch (err) {
    console.error("Booking error:", err);
    return Response.json(
      { error: "Something went wrong. Please try again or call us directly." },
      { status: 500 },
    );
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const limit = parseInt(searchParams.get("limit") || "50");

    let bookings;
    if (status) {
      bookings = await sql`
        SELECT * FROM bookings
        WHERE status = ${status}
        ORDER BY created_at DESC
        LIMIT ${limit}
      `;
    } else {
      bookings = await sql`
        SELECT * FROM bookings
        ORDER BY created_at DESC
        LIMIT ${limit}
      `;
    }

    return Response.json({ bookings });
  } catch (err) {
    console.error("Fetch bookings error:", err);
    return Response.json(
      { error: "Failed to fetch bookings" },
      { status: 500 },
    );
  }
}
