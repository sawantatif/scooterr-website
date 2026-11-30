type JsonObject = Record<string, unknown>;

interface Env {
  ALLOWED_ORIGINS?: string;
  NOTIFICATION_EMAIL?: string;
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  SUBMISSION_STORE: DurableObjectNamespace;
}

interface EmailMessage {
  from: string;
  to: string;
  subject: string;
  html: string;
  text: string;
  reply_to?: string;
}

function getString(body: JsonObject, key: string) {
  return typeof body[key] === "string" ? (body[key] as string).trim() : "";
}

function isObject(value: unknown): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function allowedOrigins(env: Env) {
  return new Set(
    (env.ALLOWED_ORIGINS ?? "")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean)
  );
}

function notificationEmail(env: Env) {
  return env.NOTIFICATION_EMAIL || "info@ferryautomotive.in";
}

function senderEmail(env: Env) {
  return env.RESEND_FROM_EMAIL || "SCOOTERR <no-reply@ferryautomotive.in>";
}

function jsonResponse(
  request: Request,
  env: Env,
  body: JsonObject,
  status = 200
) {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    Vary: "Origin",
  });
  const origin = request.headers.get("Origin");

  if (origin && allowedOrigins(env).has(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
  }

  return new Response(JSON.stringify(body), { status, headers });
}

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

async function sendEmail(env: Env, message: EmailMessage) {
  if (!env.RESEND_API_KEY) return "missing" as const;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: message.from,
        to: message.to,
        subject: message.subject,
        html: message.html,
        text: message.text,
        ...(message.reply_to ? { reply_to: message.reply_to } : {}),
      }),
    });

    if (!response.ok) {
      console.error(`Resend request failed with status ${response.status}.`);
      return "failed" as const;
    }

    return "sent" as const;
  } catch (error) {
    console.error("Resend request failed.", error);
    return "failed" as const;
  }
}

async function storeSubmission(
  env: Env,
  kind: "waitlist" | "partner",
  id: string,
  record: JsonObject
) {
  const objectId = env.SUBMISSION_STORE.idFromName("all-submissions");
  const store = env.SUBMISSION_STORE.get(objectId);
  const response = await store.fetch("https://submission-store/save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind, id, record }),
  });

  if (!response.ok) {
    throw new Error(`Submission storage failed with status ${response.status}.`);
  }

  return (await response.json()) as { id: string; duplicate: boolean };
}

async function sha256(value: string) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value)
  );
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");
}

export class SubmissionStore {
  constructor(private readonly state: DurableObjectState) {}

  async fetch(request: Request) {
    if (request.method !== "POST") {
      return Response.json({ success: false }, { status: 405 });
    }

    try {
      const body: unknown = await request.json();
      if (
        !isObject(body) ||
        (body.kind !== "waitlist" && body.kind !== "partner") ||
        typeof body.id !== "string" ||
        !isObject(body.record)
      ) {
        return Response.json({ success: false }, { status: 400 });
      }

      const { kind, id, record } = body;
      if (kind === "waitlist") {
        const [emailKey, phoneKey] = await Promise.all([
          sha256(`email:${getString(record, "email").toLowerCase()}`),
          sha256(`phone:${getString(record, "phone")}`),
        ]);
        const existingId =
          (await this.state.storage.get<string>(`waitlist:${emailKey}`)) ??
          (await this.state.storage.get<string>(`waitlist:${phoneKey}`));

        if (existingId) {
          return Response.json({ id: existingId, duplicate: true });
        }

        await this.state.storage.put(`waitlist:${emailKey}`, id);
        await this.state.storage.put(`waitlist:${phoneKey}`, id);
      }

      await this.state.storage.put(`record:${kind}:${id}`, record);
      return Response.json({ id, duplicate: false });
    } catch (error) {
      console.error("Submission storage failed.", error);
      return Response.json({ success: false }, { status: 500 });
    }
  }
}

async function handleWaitlist(
  request: Request,
  env: Env,
  body: JsonObject
) {
  if (getString(body, "honeypot")) {
    return jsonResponse(request, env, {
      success: true,
      message: "Registration received.",
    });
  }

  const fullName = getString(body, "fullName");
  const email = getString(body, "email").toLowerCase();
  const digits = getString(body, "phone").replace(/\D/g, "");
  const phone =
    digits.startsWith("91") && digits.length === 12 ? digits.slice(2) : digits;
  const city = getString(body, "city") || "Mumbai";
  const category = getString(body, "category") || "Delivery Rider";
  const fleetSize = getString(body, "fleetSize") || "N/A";
  const notes = getString(body, "notes");

  if (!fullName || fullName.length < 2) {
    return jsonResponse(
      request,
      env,
      {
        success: false,
        message: "Please provide your full name (minimum 2 characters).",
      },
      400
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse(
      request,
      env,
      { success: false, message: "Please provide a valid email address." },
      400
    );
  }

  if (phone.length !== 10) {
    return jsonResponse(
      request,
      env,
      {
        success: false,
        message: "Please provide a valid 10-digit Indian mobile number.",
      },
      400
    );
  }

  const timestamp = new Date().toISOString();
  const id = `SCT-${Date.now().toString().slice(-6)}`;
  const record = {
    id,
    timestamp,
    fullName,
    email,
    phone: `+91 ${phone}`,
    city,
    category,
    fleetSize,
    notes,
  };
  const stored = await storeSubmission(env, "waitlist", id, record);
  const registrationId = stored.id;

  const emailResult = await sendEmail(env, {
    from: senderEmail(env),
    to: notificationEmail(env),
    subject: `⚡ New Waitlist Registration: ${fullName} (${category}) [${registrationId}]`,
    html: `
      <div style="font-family: Arial, sans-serif; background-color: #071B12; color: #ffffff; padding: 25px; border-radius: 12px; max-width: 600px;">
        <h2 style="color: #B6F36B; margin-top: 0;">⚡ New SCOOTERR Waitlist Entry</h2>
        <div style="background-color: #0B2418; padding: 18px; border-radius: 8px; border: 1px solid #16A05A; margin: 15px 0;">
          <p><strong>ID:</strong> ${escapeHtml(registrationId)}</p>
          <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Phone:</strong> +91 ${escapeHtml(phone)}</p>
          <p><strong>City:</strong> ${escapeHtml(city)}</p>
          <p><strong>Category:</strong> ${escapeHtml(category)}</p>
          ${notes ? `<p><strong>Notes:</strong> ${escapeHtml(notes)}</p>` : ""}
        </div>
      </div>
    `,
    text: [
      "New SCOOTERR Waitlist Entry",
      `ID: ${registrationId}`,
      `Name: ${fullName}`,
      `Email: ${email}`,
      `Phone: +91 ${phone}`,
      `City: ${city}`,
      `Category: ${category}`,
      ...(notes ? [`Notes: ${notes}`] : []),
    ].join("\n"),
  });

  if (emailResult === "missing") {
    console.error("RESEND_API_KEY is not configured.");
    return jsonResponse(
      request,
      env,
      {
        success: false,
        message: "Email notifications are not configured. Please try again later.",
      },
      503
    );
  }

  if (emailResult === "failed") {
    return jsonResponse(
      request,
      env,
      {
        success: false,
        message:
          "Your registration was saved, but its email notification could not be sent. Please try again later.",
      },
      502
    );
  }

  return jsonResponse(request, env, {
    success: true,
    id: registrationId,
    duplicate: stored.duplicate,
    message: `Successfully registered on the SCOOTERR priority waitlist! Details sent to ${notificationEmail(env)}.`,
  });
}

async function handlePartner(request: Request, env: Env, body: JsonObject) {
  const partnerType = body.partnerType === "business" ? "business" : "fleet";
  const companyName = getString(body, "companyName");
  const contactPerson = getString(body, "contactPerson");
  const email = getString(body, "email").toLowerCase();
  const phone = getString(body, "phone");

  if (!companyName || !contactPerson || !email || !phone) {
    return jsonResponse(
      request,
      env,
      {
        success: false,
        message: "Please fill in all required company contact details.",
      },
      400
    );
  }

  const partnerId = `PRT-${Date.now().toString().slice(-6)}`;
  const partnerCategoryLabel =
    partnerType === "fleet" ? "Fleet Partner" : "Business Partner";
  const record = {
    id: partnerId,
    timestamp: new Date().toISOString(),
    partnerType:
      partnerType === "fleet" ? "Fleet Partner" : "Business / Space Partner",
    companyName,
    contactPerson,
    email,
    phone,
    city: getString(body, "city") || "N/A",
    fleetSize: getString(body, "fleetSize") || "N/A",
    deliveryType: getString(body, "deliveryType") || "N/A",
    dailyDistance: getString(body, "dailyDistance") || "N/A",
    businessModel: getString(body, "businessModel") || "N/A",
    spaceSize: getString(body, "spaceSize") || "N/A",
    powerAvailable: getString(body, "powerAvailable") || "N/A",
    address: getString(body, "address") || "N/A",
    message: getString(body, "message"),
  };

  await storeSubmission(env, "partner", partnerId, record);
  const emailResult = await sendEmail(env, {
    from: senderEmail(env),
    to: notificationEmail(env),
    subject: `New ${partnerCategoryLabel} Enquiry: ${companyName} [${partnerId}]`,
    html: `
      <div style="font-family: Arial, sans-serif; background-color: #071B12; color: #ffffff; padding: 25px; border-radius: 12px; max-width: 600px;">
        <h2 style="color: #B6F36B; margin-top: 0;">🤝 New ${partnerCategoryLabel} Enquiry</h2>
        <p style="color: #cbd5e1; font-size: 14px;">A commercial organization has submitted an enquiry via scooterr.in.</p>
        <div style="background-color: #0B2418; padding: 18px; border-radius: 8px; border: 1px solid #16A05A; margin: 15px 0;">
          <p><strong>Enquiry ID:</strong> <span style="color: #B6F36B;">${escapeHtml(partnerId)}</span></p>
          <p><strong>Category:</strong> ${escapeHtml(partnerCategoryLabel)}</p>
          <p><strong>Company:</strong> ${escapeHtml(companyName)}</p>
          <p><strong>Contact:</strong> ${escapeHtml(contactPerson)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
          <p style="font-size: 11px; color: #94a3b8;">Timestamp: ${escapeHtml(record.timestamp)}</p>
        </div>
      </div>
    `,
    text: [
      `New ${partnerCategoryLabel} Enquiry`,
      `Enquiry ID: ${partnerId}`,
      `Company: ${companyName}`,
      `Contact: ${contactPerson}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
    ].join("\n"),
  });

  if (emailResult === "missing") {
    console.error("RESEND_API_KEY is not configured.");
    return jsonResponse(
      request,
      env,
      {
        success: false,
        message: "Email notifications are not configured. Please try again later.",
      },
      503
    );
  }

  if (emailResult === "failed") {
    return jsonResponse(
      request,
      env,
      {
        success: false,
        message:
          "Your enquiry was saved, but its email notification could not be sent. Please try again later.",
      },
      502
    );
  }

  return jsonResponse(request, env, {
    success: true,
    id: partnerId,
    partnerType: partnerCategoryLabel,
    message:
      "Partnership enquiry successfully received! Our executive team will connect with you within 24 hours.",
  });
}

async function handleFranchise(
  request: Request,
  env: Env,
  body: JsonObject
) {
  const fullName = getString(body, "fullName");
  const email = getString(body, "email").toLowerCase();
  const rawPhone = getString(body, "phone");
  const city = getString(body, "city");
  const message = getString(body, "message");
  const digits = rawPhone.replace(/\D/g, "");
  const phone =
    digits.length === 12 && digits.startsWith("91")
      ? digits.slice(2)
      : digits;

  if (!fullName || !email || !rawPhone || !city) {
    return jsonResponse(
      request,
      env,
      { success: false, message: "Please complete all required fields." },
      400
    );
  }

  if (fullName.length > 100 || city.length > 100 || message.length > 2000) {
    return jsonResponse(
      request,
      env,
      {
        success: false,
        message: "One or more fields exceed the allowed length.",
      },
      400
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return jsonResponse(
      request,
      env,
      { success: false, message: "Please enter a valid email address." },
      400
    );
  }

  if (!/^[6-9]\d{9}$/.test(phone)) {
    return jsonResponse(
      request,
      env,
      {
        success: false,
        message: "Please enter a valid 10-digit Indian mobile number.",
      },
      400
    );
  }

  const submittedAt = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date());
  const escapedName = escapeHtml(fullName);
  const escapedEmail = escapeHtml(email);
  const escapedPhone = escapeHtml(`+91 ${phone}`);
  const escapedCity = escapeHtml(city);
  const escapedMessage = escapeHtml(message || "Not provided").replace(
    /\n/g,
    "<br>"
  );
  const emailResult = await sendEmail(env, {
    from: senderEmail(env),
    to: notificationEmail(env),
    reply_to: email,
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
      `Phone Number: +91 ${phone}`,
      `Email Address: ${email}`,
      `City: ${city}`,
      `Business Experience / Message: ${message || "Not provided"}`,
      `Submission Date: ${submittedAt}`,
    ].join("\n"),
  });

  if (emailResult !== "sent") {
    if (emailResult === "missing") {
      console.error("RESEND_API_KEY is not configured.");
      return jsonResponse(
        request,
        env,
        {
          success: false,
          message:
            "Email notifications are not configured. Please try again later.",
        },
        503
      );
    }
    return jsonResponse(
      request,
      env,
      {
        success: false,
        message: "We couldn't send your enquiry right now. Please try again later.",
      },
      502
    );
  }

  return jsonResponse(request, env, {
    success: true,
    message: "Your franchise enquiry has been received.",
  });
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin");
    if (origin && !allowedOrigins(env).has(origin)) {
      return jsonResponse(
        request,
        env,
        { success: false, message: "Origin not allowed." },
        403
      );
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Origin": origin ?? "",
          "Access-Control-Max-Age": "86400",
          Vary: "Origin",
        },
      });
    }

    const path = new URL(request.url).pathname;
    if (request.method === "GET" && path === "/health") {
      return jsonResponse(request, env, { ok: true });
    }

    if (request.method !== "POST") {
      return jsonResponse(
        request,
        env,
        { success: false, message: "Method not allowed." },
        405
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return jsonResponse(
        request,
        env,
        { success: false, message: "Please submit valid enquiry details." },
        400
      );
    }

    if (!isObject(body)) {
      return jsonResponse(
        request,
        env,
        { success: false, message: "Please submit valid enquiry details." },
        400
      );
    }

    try {
      if (path === "/api/waitlist") {
        return await handleWaitlist(request, env, body);
      }
      if (path === "/api/partner") {
        return await handlePartner(request, env, body);
      }
      if (path === "/api/franchise") {
        return await handleFranchise(request, env, body);
      }
      return jsonResponse(
        request,
        env,
        { success: false, message: "Not found." },
        404
      );
    } catch (error) {
      console.error("API request failed.", error);
      return jsonResponse(
        request,
        env,
        { success: false, message: "An unexpected server error occurred. Please try again." },
        500
      );
    }
  },
};

export default worker;
