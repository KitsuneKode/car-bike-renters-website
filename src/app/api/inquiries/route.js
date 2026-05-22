import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, phone, email, message } = body;

    if (!name || !phone || !message) {
      return Response.json(
        { error: "Name, phone and message are required" },
        { status: 400 },
      );
    }

    const result = await sql`
      INSERT INTO inquiries (name, phone, email, message)
      VALUES (${name}, ${phone}, ${email || null}, ${message})
      RETURNING id, created_at
    `;

    return Response.json({ success: true, id: result[0].id });
  } catch (err) {
    console.error("Inquiry error:", err);
    return Response.json(
      { error: "Failed to submit. Please call us directly." },
      { status: 500 },
    );
  }
}
