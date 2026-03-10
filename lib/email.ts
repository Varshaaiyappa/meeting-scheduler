import nodemailer from 'nodemailer';
import { Booking } from './types';

export async function sendConfirmationEmail(booking: Booking) {
  const testAccount = await nodemailer.createTestAccount();
  
  const transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });

  const emailHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #4F46E5; color: white; padding: 20px; border-radius: 8px 8px 0 0; }
        .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
        .details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
        .detail-row { margin: 10px 0; }
        .label { font-weight: bold; color: #6B7280; }
        .value { color: #111827; }
        .button { display: inline-block; padding: 12px 24px; margin: 10px 5px; background: #4F46E5; color: white; text-decoration: none; border-radius: 6px; }
        .button.secondary { background: #6B7280; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Meeting Confirmed! 🎉</h1>
        </div>
        <div class="content">
          <p>Hi ${booking.firstName},</p>
          <p>Your meeting has been successfully scheduled. Here are the details:</p>
          
          <div class="details">
            <div class="detail-row">
              <span class="label">Date:</span>
              <span class="value">${booking.date}</span>
            </div>
            <div class="detail-row">
              <span class="label">Time:</span>
              <span class="value">${booking.time} (${booking.timezone})</span>
            </div>
            <div class="detail-row">
              <span class="label">Meeting Type:</span>
              <span class="value">Google Meet</span>
            </div>
            <div class="detail-row">
              <span class="label">Meeting Link:</span>
              <span class="value"><a href="${booking.meetingLink}">${booking.meetingLink}</a></span>
            </div>
          </div>

          <p>Need to make changes?</p>
          <div style="text-align: center;">
            <a href="#" class="button">Reschedule</a>
            <a href="#" class="button secondary">Cancel</a>
          </div>

          <p style="margin-top: 30px; color: #6B7280; font-size: 14px;">
            We look forward to meeting with you!
          </p>
        </div>
      </div>
    </body>
    </html>
  `;

  const info = await transporter.sendMail({
    from: '"Meeting Scheduler" <noreply@meetingscheduler.com>',
    to: booking.email,
    subject: `Meeting Confirmed - ${booking.date} at ${booking.time}`,
    html: emailHtml,
  });

  console.log('Message sent: %s', info.messageId);
  console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  
  return nodemailer.getTestMessageUrl(info);
}
