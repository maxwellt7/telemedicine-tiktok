import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, phone, condition, appointmentTime } = body;

    if (!firstName || !lastName || !email || !phone || !condition || !appointmentTime) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
    }

    // Log lead (replace with CRM/email integration as needed)
    console.log("New lead:", { firstName, lastName, email, phone, condition, appointmentTime, submittedAt: new Date().toISOString() });

    return NextResponse.json({ success: true, message: "Consultation request received" });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
