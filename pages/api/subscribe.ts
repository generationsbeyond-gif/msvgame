// pages/api/subscribe.ts
import type { NextApiRequest, NextApiResponse } from "next";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const TO_EMAIL = "jesse@decommoditized.com"; // where you want submissions sent

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  try {
    const { email, result, score } = JSON.parse(req.body || "{}");

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return res.status(400).json({ error: "Invalid email" });
    }

    const html = `
      <div style="font-family:system-ui,-apple-system,Segoe UI,Roboto">
        <h2>New MSV Quiz Submission</h2>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Result:</strong> ${result}</p>
        <pre style="background:#111;color:#eee;padding:12px;border-radius:8px">${JSON.stringify(score, null, 2)}</pre>
        <p style="color:#888">Time: ${new Date().toLocaleString()}</p>
      </div>
    `;

    await resend.emails.send({
      from: "MSV Quiz <noreply@resend.dev>",
      to: [TO_EMAIL],
      subject: `MSV Quiz: ${result} — ${email}`,
      html,
    });

    return res.status(200).json({ ok: true });
  } catch (err: any) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
}
