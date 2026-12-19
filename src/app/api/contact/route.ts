import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      organisation?: string;
      inquiryType?: string;
      message?: string;
      website?: string;
    };

    // Quietly neutralize bots caught by the honeypot field
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Thank you. Your inquiry has been received.",
      });
    }

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, message: "Please complete your name, email and message." },
        { status: 400 }
      );
    }

    if (!EMAIL_PATTERN.test(email)) {
      return NextResponse.json(
        { ok: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length > 4000) {
      return NextResponse.json(
        { ok: false, message: "Message is too long. Please keep it concise." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      preview: true,
      message:
        "Your inquiry passed validation in preview mode. Once Jayalaxmi confirms her email and connects NEXT_PUBLIC_FORM_ENDPOINT, submissions will arrive directly in her inbox.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request format." },
      { status: 400 }
    );
  }
}
