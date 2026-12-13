/**
 * Email configuration for the contact form.
 *
 * Every secret comes from environment variables (see .env.example and
 * EMAIL_SETUP.md). Nothing sensitive is written in the code.
 */

const DEFAULT_RECIPIENT = "hello.bluesolutions@gmail.com";

export const emailConfig = {
  // Resend API key (https://resend.com/api-keys)
  apiKey: process.env.RESEND_API_KEY?.trim() || "",

  // Who receives the form submissions (one or two addresses)
  recipients: [process.env.RECIPIENT_1, process.env.RECIPIENT_2]
    .map((r) => r?.trim())
    .filter((r): r is string => Boolean(r)),

  // Sender. "onboarding@resend.dev" works without a verified domain, but then
  // Resend only delivers to the email of the Resend account itself.
  // Once a domain is verified in Resend, use e.g. "Blue Solutions <web@tudominio.com.ar>".
  from: process.env.EMAIL_FROM?.trim() || "Blue Solutions <onboarding@resend.dev>",

  subject: "Nuevo contacto desde la web",
};

if (emailConfig.recipients.length === 0) {
  emailConfig.recipients.push(DEFAULT_RECIPIENT);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isEmail(value: string) {
  return EMAIL_REGEX.test(value.trim());
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export type ContactData = {
  name: string;
  email: string; // email or phone number
  projectType: string;
  message: string;
  language: string;
};

export function generateEmailText(data: ContactData) {
  return [
    `Nombre: ${data.name}`,
    `Email o teléfono: ${data.email}`,
    `Tipo de proyecto: ${data.projectType}`,
    "",
    "Mensaje:",
    data.message || "(sin mensaje)",
  ].join("\n");
}

export function generateEmailHTML(data: ContactData) {
  const name = escapeHtml(data.name);
  const contact = escapeHtml(data.email);
  const projectType = escapeHtml(data.projectType);
  const message = escapeHtml(data.message || "(sin mensaje)");

  const contactValue = isEmail(data.email)
    ? `<a href="mailto:${contact}">${contact}</a>`
    : `<a href="https://wa.me/${data.email.replace(/\D/g, "")}">${contact}</a> (teléfono / WhatsApp)`;

  const date = new Date().toLocaleString("es-AR", {
    timeZone: "America/Argentina/Buenos_Aires",
  });

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f5f5; }
          .content { background: white; padding: 30px; border-radius: 8px; }
          .header { border-bottom: 2px solid #1e40af; padding-bottom: 20px; margin-bottom: 20px; }
          .field { margin-bottom: 20px; }
          .label { font-weight: bold; color: #1e40af; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; }
          .value { margin-top: 5px; }
          .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #666; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="content">
            <div class="header">
              <h2 style="margin: 0; color: #1e40af;">Blue Solutions</h2>
              <p style="margin: 5px 0 0 0; color: #666;">Nuevo mensaje desde el formulario de contacto</p>
            </div>

            <div class="field">
              <div class="label">Nombre</div>
              <div class="value">${name}</div>
            </div>

            <div class="field">
              <div class="label">Email o teléfono</div>
              <div class="value">${contactValue}</div>
            </div>

            <div class="field">
              <div class="label">Tipo de proyecto</div>
              <div class="value">${projectType}</div>
            </div>

            <div class="field">
              <div class="label">Mensaje</div>
              <div class="value" style="white-space: pre-wrap; background: #f9f9f9; padding: 12px; border-left: 3px solid #1e40af; border-radius: 4px;">${message}</div>
            </div>

            <div class="footer">
              <p>Idioma de la web: ${data.language === "en" ? "inglés" : "español"}</p>
              <p>Fecha y hora: ${date}</p>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;
}
