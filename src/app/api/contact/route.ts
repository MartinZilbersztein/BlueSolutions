import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { emailConfig, generateEmailHTML } from '@/lib/email-config';

export async function POST(request: NextRequest) {
  // Only accept POST requests
  if (request.method !== 'POST') {
    return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
  }

  try {
    // Parse form data
    const data = await request.json();
    const { name, email, projectType, message, language } = data;

    // Validate required fields
    if (!name || !email || !projectType || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if SMTP credentials are configured
    if (!emailConfig.smtp.auth.user || !emailConfig.smtp.auth.pass) {
      console.warn(
        '\n⚠️  EMAIL NOT CONFIGURED - Form submission blocked\n',
        'To enable email submissions:\n',
        '1. Copy .env.example to .env.local\n',
        '2. Fill in SMTP_USER and SMTP_PASSWORD with your credentials\n',
        '3. Restart the development server\n',
        'Form data received:', JSON.stringify(data, null, 2)
      );
      return NextResponse.json(
        {
          success: false,
          error: 'Email configuration missing. Check server console for setup instructions.',
          configured: false,
        },
        { status: 503 }
      );
    }

    // Create transporter
    const transporter = nodemailer.createTransport(emailConfig.smtp);

    // Generate email content
    const emailHTML = generateEmailHTML({
      name,
      email,
      projectType,
      message,
      language,
    });

    // Send email to all recipients
    const sendToRecipients = emailConfig.recipients.filter(
      (r) => r && r.trim()
    );

    if (sendToRecipients.length === 0) {
      console.warn('No email recipients configured');
      return NextResponse.json({ success: true, message: 'Form received' });
    }

    await transporter.sendMail({
      from: emailConfig.from,
      to: sendToRecipients.join(', '),
      subject: emailConfig.subject,
      html: emailHTML,
      replyTo: email,
    });

    return NextResponse.json({
      success: true,
      message: 'Email sent successfully',
    });
  } catch (error) {
    console.error('Email sending error:', error);
    return NextResponse.json(
      { 
        error: error instanceof Error ? error.message : 'Failed to send email',
        details: process.env.NODE_ENV === 'development' ? String(error) : undefined,
      },
      { status: 500 }
    );
  }
}
