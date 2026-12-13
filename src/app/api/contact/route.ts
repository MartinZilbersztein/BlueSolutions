import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import {
  emailConfig,
  generateEmailHTML,
  generateEmailText,
  isEmail,
  type ContactData,
} from "@/lib/email-config";

const MAX_LENGTH = { name: 120, email: 160, projectType: 120, message: 5000 };

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field, bots usually do.
  if (clean(body.website, 200)) {
    return NextResponse.json({ success: true });
  }

  const data: ContactData = {
    name: clean(body.name, MAX_LENGTH.name),
    email: clean(body.email, MAX_LENGTH.email),
    projectType: clean(body.projectType, MAX_LENGTH.projectType),
    message: clean(body.message, MAX_LENGTH.message),
    language: body.language === "en" ? "en" : "es",
  };

  if (!data.name || !data.email || !data.projectType) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  if (!emailConfig.apiKey) {
    console.error(
      "[contact] RESEND_API_KEY no está configurada. El mensaje no se envió:",
      JSON.stringify(data),
    );
    return NextResponse.json(
      { error: "Email configuration missing", configured: false },
      { status: 503 },
    );
  }

  const resend = new Resend(emailConfig.apiKey);

  const { error } = await resend.emails.send({
    from: emailConfig.from,
    to: emailConfig.recipients,
    subject: `${emailConfig.subject}: ${data.name}`,
    html: generateEmailHTML(data),
    text: generateEmailText(data),
    // Only set reply-to when the visitor left an email (they may leave a phone).
    ...(isEmail(data.email) ? { replyTo: data.email } : {}),
  });

  if (error) {
    console.error("[contact] Error de Resend:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}
