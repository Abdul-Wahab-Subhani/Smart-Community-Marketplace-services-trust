const nodemailer = require('nodemailer');

/**
 * Sends an email using SMTP credentials from .env.
 * If no SMTP credentials are configured, the email is logged to the
 * console instead so the app remains fully usable in local/dev setups
 * without requiring a real mail provider.
 */
const sendEmail = async ({ to, subject, html, text }) => {
  const hasSmtpConfig = process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS;

  if (!hasSmtpConfig) {
    console.log('\n[email:mock] ---------------------------------');
    console.log(`[email:mock] To: ${to}`);
    console.log(`[email:mock] Subject: ${subject}`);
    console.log(`[email:mock] Body: ${text || html}`);
    console.log('[email:mock] ---------------------------------\n');
    return { mocked: true };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  const info = await transporter.sendMail({
    from: process.env.EMAIL_FROM || 'Smart Community <no-reply@smartcommunity.local>',
    to,
    subject,
    html,
    text,
  });

  return info;
};

module.exports = sendEmail;
