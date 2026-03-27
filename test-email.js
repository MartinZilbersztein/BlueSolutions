// Test script to verify email configuration
import { config } from 'dotenv';
import nodemailer from 'nodemailer';

// Load .env.local file
config({ path: '.env.local' });

const emailConfig = {
  smtp: {
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER || '',
      pass: process.env.SMTP_PASSWORD || '',
    },
    tls: {
      rejectUnauthorized: false,
      ciphers: 'SSLv3',
    },
  },
  recipients: [
    process.env.RECIPIENT_1 || 'hello.bluesolutions@gmail.com',
    process.env.RECIPIENT_2 || 'martinzilbersztein@gmail.com',
  ],
  from: process.env.EMAIL_FROM || 'noreply@bluesolutions.ar',
};

async function testEmail() {
  try {
    console.log('Testing email configuration...');
    console.log('SMTP Config:', {
      host: emailConfig.smtp.host,
      port: emailConfig.smtp.port,
      secure: emailConfig.smtp.secure,
      user: emailConfig.smtp.auth.user ? 'SET' : 'NOT SET',
      pass: emailConfig.smtp.auth.pass ? 'SET' : 'NOT SET',
    });

    const transporter = nodemailer.createTransport(emailConfig.smtp);

    // Verify connection
    await transporter.verify();
    console.log('✅ SMTP connection successful!');

    // Send test email
    const result = await transporter.sendMail({
      from: emailConfig.from,
      to: emailConfig.recipients[0],
      subject: 'Test Email from Blue Solutions',
      html: '<h1>Test Email</h1><p>This is a test email to verify the configuration works.</p>',
    });

    console.log('✅ Test email sent successfully!');
    console.log('Message ID:', result.messageId);

  } catch (error) {
    console.error('❌ Email test failed:', error.message);
    console.error('Full error:', error);
  }
}

testEmail();