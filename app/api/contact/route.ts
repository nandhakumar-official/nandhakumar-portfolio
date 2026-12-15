import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  inquiryType?: string;
  message?: string;
  website?: string;
  startedAt?: number;
};

const VALID_INQUIRIES = new Set([
  "full-time",
  "freelance",
  "website",
  "web-app",
  "collaboration",
  "other",
]);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot check: silently succeed for bots
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const errors: Record<string, string> = {};
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const inquiryType = body.inquiryType?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name) errors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!VALID_INQUIRIES.has(inquiryType)) {
      errors.inquiryType = "Please select an inquiry type.";
    }
    if (!message) {
      errors.message = "Please tell me a little about your project.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          kind: "validation",
          errors,
          message: "Please review the highlighted fields.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Inquiry received.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { message: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
