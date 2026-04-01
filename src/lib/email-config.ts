/**
 * Email Configuration
 * Edit these values to customize where form submissions are sent
 */

export const emailConfig = {
  // SMTP Configuration - Edit these for your email provider
  smtp: {
    host: process.env.SMTP_HOST || 'smtp.resend.com',
    port: parseInt(process.env.SMTP_PORT || '465'),
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for 587
    auth: {
      user: process.env.SMTP_USER || 'resend',
      pass: process.env.SMTP_PASSWORD || 're_GUk3ZdJF_ActfVc5DtUXcJQivSfyCAvn9',
    },
    // TLS options for Resend and other providers
    tls: {
      rejectUnauthorized: false, // Allow self-signed certificates
      ciphers: 'SSLv3',
    },
  },

  // Recipients - where form submissions will be sent
  recipients: [
    'hello.bluesolutions@gmail.com',
  ],

  // Sender email address
  from: (process.env.SMTP_USER && process.env.SMTP_USER !== 'undefined' && process.env.SMTP_USER.trim() !== '') 
    ? process.env.SMTP_USER 
    : 'noreply@resend.dev',

  // Email subject for form submissions
  subject: 'New form submission from website',
};

// Email template
export function generateEmailHTML(data: {
  name: string;
  email: string;
  projectType: string;
  message: string;
  language: string;
}) {
  const isSpanish = data.language === 'es';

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
              <p style="margin: 5px 0 0 0; color: #666;">${isSpanish ? 'Nuevo formulario de contacto' : 'New Contact Form Submission'}</p>
            </div>
            
            <div class="field">
              <div class="label">${isSpanish ? 'Nombre' : 'Name'}</div>
              <div class="value">${data.name}</div>
            </div>
            
            <div class="field">
              <div class="label">Email</div>
              <div class="value"><a href="mailto:${data.email}">${data.email}</a></div>
            </div>
            
            <div class="field">
              <div class="label">${isSpanish ? 'Tipo de Proyecto' : 'Project Type'}</div>
              <div class="value">${data.projectType}</div>
            </div>
            
            <div class="field">
              <div class="label">${isSpanish ? 'Mensaje' : 'Message'}</div>
              <div class="value" style="white-space: pre-wrap; background: #f9f9f9; padding: 12px; border-left: 3px solid #1e40af; border-radius: 4px;">${data.message}</div>
            </div>
            
            <div class="footer">
              <p>${isSpanish ? 'Este mensaje fue enviado desde el formulario de contacto en tu sitio web.' : 'This message was sent from your website contact form.'}</p>
              <p>${isSpanish ? 'Fecha y hora: ' : 'Date & Time: '} ${new Date().toLocaleString(isSpanish ? 'es-ES' : 'en-US')}</p>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;
}
