import { Resend } from 'resend';
import { env } from './env';

const resend = new Resend(env.RESEND_API_KEY);

export async function sendLeadEmail(email: string, auditId: string, totalSavings: number) {
  const auditUrl = `${env.NEXT_PUBLIC_APP_URL}/audit/${auditId}`;
  const isHighValue = totalSavings > 500;

  await resend.emails.send({
    from: env.RESEND_FROM_EMAIL,
    to: email,
    subject: `Your SpendSight AI Audit: $${totalSavings.toLocaleString()}/mo found`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #6366f1;">Your AI Spend Report</h1>
        <p>We found <strong>$${totalSavings.toLocaleString()} per month</strong> in potential savings for your team.</p>
        <a href="${auditUrl}" style="display: inline-block; background: #6366f1; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 20px 0;">View Full Breakdown</a>
        <p>This report identifies redundant tools, overpriced plans, and seat-level optimizations based on your current stack.</p>
        ${isHighValue ? `
          <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
          <h3>Special Note for High-Growth Teams</h3>
          <p>Since your savings potential is high, you may also qualify for Credex infrastructure credits, which can save you an additional 15-30% on Claude, ChatGPT, and Cursor.</p>
          <a href="https://credex.rocks" style="color: #6366f1; font-weight: bold;">Learn about Credex Credits →</a>
        ` : ''}
        <p style="color: #94a3b8; font-size: 12px; margin-top: 40px;">
          © 2026 SpendSight · A tool for the Credex Internship.
        </p>
      </div>
    `,
  });
}
