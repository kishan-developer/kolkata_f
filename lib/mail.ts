import nodemailer from "nodemailer";

let cachedTransport: nodemailer.Transporter | null = null;

function getTransport() {
  if (cachedTransport) return cachedTransport;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST) return null;
  cachedTransport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: Number(SMTP_PORT || 587) === 465,
    auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
  });
  return cachedTransport;
}

export async function sendMail(opts: { to: string; subject: string; html: string; text?: string }) {
  const t = getTransport();
  if (!t) {
    console.warn("[mail] SMTP not configured; skipping send to", opts.to);
    return;
  }
  await t.sendMail({
    from: process.env.SMTP_FROM || "no-reply@example.com",
    ...opts,
  });
}
