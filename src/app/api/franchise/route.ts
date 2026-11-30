import { NextResponse } from "next/server";
import { Resend } from "resend";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Please submit valid enquiry details." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json(
      { success: false, message: "Please submit valid enquiry details." },
      { status: 400 }
    );
  }

  const fields = body as Record<string, unknown>;
  const fullName = typeof fields.fullName === "string" ? fields.fullName.trim() : "";
  const email =
    typeof fields.email === "string" ? fields.email.trim().toLowerCase() : "";
  const rawPhone = typeof fields.phone === "string" ? fields.phone.trim() : "";
  const city = typeof fields.city === "string" ? fields.city.trim() : "";
  const message = typeof fields.message === "string" ? fields.message.trim() : "";

  const phoneDigits = rawPhone.replace(/\D/g, "");
  const indianPhone =
    phoneDigits.length === 12 && phoneDigits.startsWith("91")
      ? phoneDigits.slice(2)
      : phoneDigits;

  if (!fullName || !email || !rawPhone || !city) {
    return NextResponse.json(
      { success: false, message: "Please complete all required fields." },
      { status: 400 }
    );
  }

  if (fullName.length > 100 || city.length > 100 || message.length > 2000) {
    return NextResponse.json(
      { success: false, message: "One or more fields exceed the allowed length." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json(
      { success: false, message: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!/^[6-9]\d{9}$/.test(indianPhone)) {
    return NextResponse.json(
      { success: false, message: "Please enter a valid 10-digit Indian mobile number." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    console.error("RESEND_API_KEY is not configured.");
    return NextResponse.json(
      { success: false, message: "Email notifications are not configured. Please try again later." },
      { status: 503 }
    );
  }

  const submittedAt = new Date().toLocaleString("en-IN", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });
  const escapedName = escapeHtml(fullName);
  const escapedEmail = escapeHtml(email);
  const escapedPhone = escapeHtml(`+91 ${indianPhone}`);
  const escapedCity = escapeHtml(city);
  const escapedMessage = escapeHtml(message || "Not provided").replace(/\n/g, "<br>");

  try {
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "SCOOTERR <no-reply@ferryautomotive.in>",
      to: process.env.NOTIFICATION_EMAIL || "info@ferryautomotive.in",
      replyTo: email,
      subject: `New SCOOTERR Franchise Enquiry – ${fullName}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #0f172a; max-width: 640px; margin: 0 auto; padding: 28px;">
          <h1 style="color: #075c35; font-size: 22px; margin: 0 0 8px;">New Franchise Enquiry</h1>
          <p style="color: #475569; margin: 0 0 24px;">A prospective partner submitted an enquiry through scooterr.in.</p>
          <table style="width: 100%; border-collapse: collapse;">
            <tbody>
              <tr><th align="left" style="padding: 10px 12px; background: #f1f5f9;">Full Name</th><td style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0;">${escapedName}</td></tr>
              <tr><th align="left" style="padding: 10px 12px; background: #f1f5f9;">Phone Number</th><td style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0;">${escapedPhone}</td></tr>
              <tr><th align="left" style="padding: 10px 12px; background: #f1f5f9;">Email Address</th><td style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0;">${escapedEmail}</td></tr>
              <tr><th align="left" style="padding: 10px 12px; background: #f1f5f9;">City</th><td style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0;">${escapedCity}</td></tr>
              <tr><th align="left" style="padding: 10px 12px; background: #f1f5f9;">Business Experience / Message</th><td style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0;">${escapedMessage}</td></tr>
              <tr><th align="left" style="padding: 10px 12px; background: #f1f5f9;">Submission Date</th><td style="padding: 10px 12px;">${escapeHtml(submittedAt)}</td></tr>
            </tbody>
          </table>
        </div>
      `,
      text: [
        "New SCOOTERR Franchise Enquiry",
        `Full Name: ${fullName}`,
        `Phone Number: +91 ${indianPhone}`,
        `Email Address: ${email}`,
        `City: ${city}`,
        `Business Experience / Message: ${message || "Not provided"}`,
        `Submission Date: ${submittedAt}`,
      ].join("\n"),
    });

    if (error) {
      console.error("Franchise enquiry email delivery failed:", error);
      return NextResponse.json(
        { success: false, message: "We couldn't send your enquiry right now. Please try again later." },
        { status: 502 }
      );
    }
  } catch (error) {
    console.error("Franchise enquiry email request failed:", error);
    return NextResponse.json(
      { success: false, message: "We couldn't send your enquiry right now. Please try again later." },
      { status: 502 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Your franchise enquiry has been received.",
  });
}
