import { NextRequest, NextResponse } from "next/server";

// In-memory store for demo (resets on server restart)
const registrations: Record<string, unknown>[] = [];

function generateRegistrationId(): string {
  return (
    "ACH-" +
    Date.now().toString(36).toUpperCase() +
    "-" +
    Math.random().toString(36).substring(2, 6).toUpperCase()
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const registrationId = generateRegistrationId();

    const entry = {
      registrationId,
      timestamp: new Date().toISOString(),
      ...body,
    };

    registrations.push(entry);

    // Log to console for demo
    console.log("✅ New Registration:", JSON.stringify(entry, null, 2));
    console.log(`Total registrations: ${registrations.length}`);

    return NextResponse.json({
      success: true,
      registrationId,
      message: "Registration successful! Details sent to your email.",
    });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to register. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    total: registrations.length,
    registrations,
  });
}
