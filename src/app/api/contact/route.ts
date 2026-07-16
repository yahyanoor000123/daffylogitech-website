import { NextResponse } from "next/server";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  phone?: unknown;
  interest?: unknown;
  budget?: unknown;
  message?: unknown;
  website?: unknown;
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as ContactPayload;

    // Honeypot: silently accept bot submissions.
    if (isNonEmptyString(payload.website)) {
      return NextResponse.json({ message: "Your request has been received." });
    }

    if (
      !isNonEmptyString(payload.name) ||
      !isNonEmptyString(payload.email) ||
      !isNonEmptyString(payload.company) ||
      !isNonEmptyString(payload.message)
    ) {
      return NextResponse.json(
        { message: "Please complete all required fields." },
        { status: 422 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(payload.email)) {
      return NextResponse.json(
        { message: "Please enter a valid email address." },
        { status: 422 }
      );
    }

    /*
      Production handoff:
      Connect this validated payload to your preferred email/CRM provider
      (Resend, Postmark, HubSpot, Zoho, Salesforce, Laravel API, etc.).
      Never expose provider API keys in client-side code.
    */
    console.info("DaffyLogitech contact request", {
      name: payload.name.trim(),
      email: payload.email.trim(),
      company: payload.company.trim(),
      phone: isNonEmptyString(payload.phone) ? payload.phone.trim() : "",
      interest: isNonEmptyString(payload.interest) ? payload.interest.trim() : "",
      budget: isNonEmptyString(payload.budget) ? payload.budget.trim() : "",
      message: payload.message.trim()
    });

    return NextResponse.json({
      message:
        "Your project brief has been received. Our team will review it and respond shortly."
    });
  } catch {
    return NextResponse.json(
      { message: "Unable to process the request. Please try again." },
      { status: 400 }
    );
  }
}
