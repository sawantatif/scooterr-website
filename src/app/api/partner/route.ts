import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { Resend } from "resend";

interface PartnerPayload {
  partnerType: "fleet" | "business";
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  city?: string;
  // Fleet specific fields
  fleetSize?: string;
  deliveryType?: string;
  dailyDistance?: string;
  // Business / Host specific fields
  businessModel?: string;
  spaceSize?: string;
  powerAvailable?: string;
  address?: string;
  // Message
  message?: string;
}

export async function POST(req: Request) {
  try {
    const body: PartnerPayload = await req.json();

    const partnerType = body.partnerType || "fleet";
    const companyName = body.companyName?.trim();
    const contactPerson = body.contactPerson?.trim();
    const email = body.email?.trim().toLowerCase();
    const phone = body.phone?.trim();
    const city = body.city?.trim() || "N/A";
    const message = body.message?.trim() || "";

    if (!companyName || !contactPerson || !email || !phone) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required company contact details." },
        { status: 400 }
      );
    }

    const partnerId = `PRT-${Date.now().toString().slice(-6)}`;
    const timestamp = new Date().toISOString();
    
    const record = {
      id: partnerId,
      timestamp,
      partnerType: partnerType === "fleet" ? "Fleet Partner" : "Business / Space Partner",
      companyName,
      contactPerson,
      email,
      phone,
      city,
      // Fleet details
      fleetSize: body.fleetSize || "N/A",
      deliveryType: body.deliveryType || "N/A",
      dailyDistance: body.dailyDistance || "N/A",
      // Business / Host details
      businessModel: body.businessModel || "N/A",
      spaceSize: body.spaceSize || "N/A",
      powerAvailable: body.powerAvailable || "N/A",
      address: body.address || "N/A",
      message,
    };

    // 1. Instant local persistence to data/partners.json
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "partners.json");

    try {
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }

      let existing = [];
      if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, "utf-8");
        existing = content ? JSON.parse(content) : [];
      }
      existing.push(record);
      fs.writeFileSync(filePath, JSON.stringify(existing, null, 2));
    } catch (fsErr) {
      console.error("Local partner file write error:", fsErr);
    }

    // 2. Dispatch the notification email with Resend
    const targetEmail = process.env.NOTIFICATION_EMAIL || "info@ferryautomotive.in";
    const partnerCategoryLabel = partnerType === "fleet" ? "Fleet Partner" : "Business Partner";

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
      subject: `New ${partnerCategoryLabel} Enquiry: ${companyName} [${partnerId}]`,
      html: `
              <div style="font-family: Arial, sans-serif; background-color: #071B12; color: #ffffff; padding: 25px; border-radius: 12px; max-width: 600px;">
                <h2 style="color: #B6F36B; margin-top: 0;">🤝 New ${partnerCategoryLabel} Enquiry</h2>
                <p style="color: #cbd5e1; font-size: 14px;">A commercial organization has submitted an enquiry via scooterr.in.</p>
                <div style="background-color: #0B2418; padding: 18px; border-radius: 8px; border: 1px solid #16A05A; margin: 15px 0;">
                  <p><strong>Enquiry ID:</strong> <span style="color: #B6F36B;">${partnerId}</span></p>
                  <p><strong>Category:</strong> ${partnerCategoryLabel}</p>
                  <p><strong>Company:</strong> ${companyName}</p>
                  <p><strong>Contact:</strong> ${contactPerson}</p>
                  <p><strong>Email:</strong> ${email}</p>
                  <p><strong>Phone:</strong> ${phone}</p>
                  <p style="font-size: 11px; color: #94a3b8;">Timestamp: ${timestamp}</p>
                </div>
              </div>
      `,
    });

    if (error) {
      console.error("Resend dispatch:", error);
      return NextResponse.json(
        { success: false, message: "Your enquiry was saved, but its email notification could not be sent. Please try again later." },
        { status: 502 }
      );
    }

    // 3. Return INSTANT response
    return NextResponse.json({
      success: true,
      id: partnerId,
      partnerType: partnerCategoryLabel,
      message: "Partnership enquiry successfully received! Our executive team will connect with you within 24 hours.",
    });

  } catch (error) {
    console.error("Partner API error:", error);
    return NextResponse.json(
      { success: false, message: "Server error processing partner request." },
      { status: 500 }
    );
  }
}
