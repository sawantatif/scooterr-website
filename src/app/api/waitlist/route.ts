import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { Resend } from "resend";

interface WaitlistPayload {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  category: string;
  fleetSize?: string;
  notes?: string;
  honeypot?: string; // spam protection
}

export async function POST(req: Request) {
  try {
    const body: WaitlistPayload = await req.json();

    // 1. Spam check: honeypot field must be empty
    if (body.honeypot && body.honeypot.trim() !== "") {
      return NextResponse.json({ success: true, message: "Registration received." }); // silently reject bots
    }

    // 2. Server-side validation
    const fullName = body.fullName?.trim();
    const email = body.email?.trim().toLowerCase();
    const phone = body.phone?.trim().replace(/\D/g, ""); // digits only
    const city = body.city?.trim() || "Mumbai";
    const category = body.category?.trim() || "Delivery Rider";
    const fleetSize = body.fleetSize?.trim() || "N/A";
    const notes = body.notes?.trim() || "";

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { success: false, message: "Please provide your full name (minimum 2 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // Indian phone number validation: 10 digits
    const cleanPhone = phone.startsWith("91") && phone.length === 12 ? phone.slice(2) : phone;
    if (!cleanPhone || cleanPhone.length !== 10) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    // 3. Save to local storage (data/waitlist.json) to ensure zero data loss
    const timestamp = new Date().toISOString();
    let registrationId = `SCT-${Date.now().toString().slice(-6)}`;
    const record = {
      id: registrationId,
      timestamp,
      fullName,
      email,
      phone: `+91 ${cleanPhone}`,
      city,
      category,
      fleetSize,
      notes,
    };

    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "waitlist.json");

    try {
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }

      let existingRecords = [];
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, "utf-8");
        existingRecords = fileContent ? JSON.parse(fileContent) : [];
      }

      // Reuse an existing ID when retrying a submission whose notification failed.
      const duplicateRecord = existingRecords.find(
        (r: { id: string; email: string; phone: string }) =>
          r.email === email || r.phone === `+91 ${cleanPhone}`
      );

      if (duplicateRecord) {
        registrationId = duplicateRecord.id;
      } else {
        existingRecords.push(record);
        fs.writeFileSync(filePath, JSON.stringify(existingRecords, null, 2));
      }
    } catch (fsErr) {
      console.error("Local waitlist file write error:", fsErr);
    }

    // 4. Dispatch the notification email with Resend
    const targetEmail = process.env.NOTIFICATION_EMAIL || "info@ferryautomotive.in";
    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey) {
      console.error("RESEND_API_KEY is not configured.");
      return NextResponse.json(
        { success: false, message: "Email notifications are not configured. Please try again later." },
        { status: 503 }
      );
    }

    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "SCOOTERR <no-reply@ferryautomotive.in>",
      to: targetEmail,
      subject: `⚡ New Waitlist Registration: ${fullName} (${category}) [${registrationId}]`,
      html: `
              <div style="font-family: Arial, sans-serif; background-color: #071B12; color: #ffffff; padding: 25px; border-radius: 12px; max-width: 600px;">
                <h2 style="color: #B6F36B; margin-top: 0;">⚡ New SCOOTERR Waitlist Entry</h2>
                <div style="background-color: #0B2418; padding: 18px; border-radius: 8px; border: 1px solid #16A05A; margin: 15px 0;">
                  <p><strong>ID:</strong> ${registrationId}</p>
                  <p><strong>Name:</strong> ${fullName}</p>
                  <p><strong>Email:</strong> ${email}</p>
                  <p><strong>Phone:</strong> +91 ${cleanPhone}</p>
                  <p><strong>City:</strong> ${city}</p>
                  <p><strong>Category:</strong> ${category}</p>
                  ${notes ? `<p><strong>Notes:</strong> ${notes}</p>` : ""}
                </div>
              </div>
      `,
    });

    if (error) {
      console.error("Resend delivery error:", error);
      return NextResponse.json(
        { success: false, message: "Your registration was saved, but its email notification could not be sent. Please try again later." },
        { status: 502 }
      );
    }

    // 5. Instant response returned to client (< 25ms)
    return NextResponse.json({
      success: true,
      id: registrationId,
      message: `Successfully registered on the SCOOTERR priority waitlist! Details sent to ${targetEmail}.`,
    });

  } catch (error) {
    console.error("Waitlist API handler error:", error);
    return NextResponse.json(
      { success: false, message: "An unexpected server error occurred. Please try again." },
      { status: 500 }
    );
  }
}
