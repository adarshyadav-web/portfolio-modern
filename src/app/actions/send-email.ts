'use server';

import nodemailer from 'nodemailer';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  service: z.string().min(1),
  message: z.string().min(10),
});

export async function sendEmail(formData: FormData) {
  // Convert FormData to object for validation
  const rawData = {
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    service: formData.get('service'),
    message: formData.get('message'),
  };

  // Safe validation
  const validation = contactSchema.safeParse(rawData);

  if (!validation.success) {
    return { success: false, error: 'Invalid input data. Please check your fields.' };
  }

  const { name, email, phone, service, message } = validation.data;

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = process.env.SMTP_PORT;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpHost || !smtpPort || !smtpUser || !smtpPass) {
    console.error('SMTP Config Missing');
    return { success: false, error: `Email service configuration error.` };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: parseInt(smtpPort),
      secure: parseInt(smtpPort) === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const mailOptions = {
      from: `"Inquiry System" <${smtpUser}>`,
      to: 'adarshyg2005@gmail.com',
      replyTo: email,
      subject: `[${service}] ${name} — Portfolio Inquiry`,
      text: `New Portfolio Inquiry\n\nClient Details:\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nService: ${service}\n\nMessage:\n${message}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            .email-container { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #1a1a1a; line-height: 1.6; }
            .header { border-bottom: 2px solid #D4AF37; padding-bottom: 20px; margin-bottom: 30px; }
            .label { font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.15em; color: #D4AF37; margin-bottom: 4px; }
            .value { font-size: 16px; font-weight: 500; color: #000; margin-bottom: 20px; }
            .message-box { background-color: #F9F9F9; border-radius: 12px; padding: 24px; border: 1px solid #EAEAEA; margin-top: 10px; }
            .footer { margin-top: 40px; font-size: 11px; color: #999; text-align: center; border-top: 1px solid #EEE; padding-top: 20px; }
            .badge { display: inline-block; padding: 2px 8px; background: #D4AF37; color: #fff; border-radius: 4px; font-size: 10px; font-weight: 900; }
          </style>
        </head>
        <body style="background-color: #FFFFFF; padding: 40px 20px;">
          <div class="email-container" style="max-width: 600px; margin: 0 auto;">
            <div class="header">
              <h1 style="font-size: 24px; font-weight: 900; margin: 0; color: #000; letter-spacing: -0.02em;">New Portfolio Inquiry</h1>
              <p style="font-size: 12px; color: #666; margin: 5px 0 0 0;">Received on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}</p>
            </div>

            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td width="50%">
                  <div class="label">Client Name</div>
                  <div class="value">${name}</div>
                </td>
                <td width="50%">
                  <div class="label">Email Address</div>
                  <div class="value">${email}</div>
                </td>
              </tr>
              <tr>
                <td width="50%">
                  <div class="label">Phone Reference</div>
                  <div class="value">${phone || 'Not provided'}</div>
                </td>
                <td width="50%">
                  <div class="label">Interested Service</div>
                  <div class="value"><span class="badge">${service}</span></div>
                </td>
              </tr>
            </table>

            <div class="label" style="margin-top: 10px;">Message Contents</div>
            <div class="message-box">
              <p style="margin: 0; white-space: pre-wrap; font-size: 15px; color: #333;">${message}</p>
            </div>

            <div class="footer">
              This is an automated notification from your portfolio inquiry system.<br/>
              © ${new Date().getFullYear()} ADARSH PORTFOLIO
            </div>
          </div>
        </body>
        </html>
      `,
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error: any) {
    console.error('Nodemailer Error:', error);
    return { success: false, error: 'Failed to deliver message. Please try again later.' };
  }
}
