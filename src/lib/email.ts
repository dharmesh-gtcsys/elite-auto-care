import nodemailer from "nodemailer";
import { SITE_CONFIG } from "./constants";
import type { InquiryFormData } from "./validations";

function createTransporter() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

function formatVehicle(data: InquiryFormData) {
  const parts = [data.vehicleBrand, data.vehicleModel].filter(Boolean);
  return parts.length > 0 ? parts.join(" ") : "Not specified";
}

export async function sendInquiryEmail(data: InquiryFormData) {
  const transporter = createTransporter();
  const notifyEmail = process.env.INQUIRY_NOTIFY_EMAIL ?? SITE_CONFIG.email;

  if (!transporter) {
    console.warn("[email] SMTP not configured — skipping notification");
    return { sent: false, reason: "SMTP not configured" };
  }

  const html = `
    <h2>New Service Inquiry — ${SITE_CONFIG.name}</h2>
    <table style="border-collapse:collapse;width:100%;max-width:600px;">
      <tr><td style="padding:8px;border:1px solid #ddd;"><strong>Name</strong></td><td style="padding:8px;border:1px solid #ddd;">${data.fullName}</td></tr>
      <tr><td style="padding:8px;border:1px solid #ddd;"><strong>Phone</strong></td><td style="padding:8px;border:1px solid #ddd;">${data.phone}</td></tr>
      <tr><td style="padding:8px;border:1px solid #ddd;"><strong>Email</strong></td><td style="padding:8px;border:1px solid #ddd;">${data.email}</td></tr>
      <tr><td style="padding:8px;border:1px solid #ddd;"><strong>Vehicle</strong></td><td style="padding:8px;border:1px solid #ddd;">${formatVehicle(data)}</td></tr>
      <tr><td style="padding:8px;border:1px solid #ddd;"><strong>Service</strong></td><td style="padding:8px;border:1px solid #ddd;">${data.serviceRequired}</td></tr>
      <tr><td style="padding:8px;border:1px solid #ddd;"><strong>Preferred Date</strong></td><td style="padding:8px;border:1px solid #ddd;">${data.preferredDate || "—"}</td></tr>
      <tr><td style="padding:8px;border:1px solid #ddd;"><strong>Message</strong></td><td style="padding:8px;border:1px solid #ddd;">${data.message || "—"}</td></tr>
    </table>
    <p style="margin-top:16px;color:#666;">Submitted from ${SITE_CONFIG.url}</p>
  `;

  await transporter.sendMail({
    from: `"${SITE_CONFIG.name}" <${process.env.SMTP_USER}>`,
    to: notifyEmail,
    replyTo: data.email,
    subject: `New Inquiry: ${data.serviceRequired} — ${data.fullName}`,
    html,
  });

  return { sent: true };
}

export async function sendConfirmationEmail(data: InquiryFormData) {
  const transporter = createTransporter();

  if (!transporter) {
    return { sent: false, reason: "SMTP not configured" };
  }

  const html = `
    <h2>Thank You, ${data.fullName}!</h2>
    <p>We received your inquiry for <strong>${data.serviceRequired}</strong> at ${SITE_CONFIG.name}.</p>
    <p>Our team will contact you shortly at <strong>${data.phone}</strong>.</p>
    <p>For urgent assistance, call us at ${SITE_CONFIG.phoneDisplay} or WhatsApp us anytime.</p>
    <p style="margin-top:24px;color:#666;">${SITE_CONFIG.name}<br/>${SITE_CONFIG.address.full}<br/>${SITE_CONFIG.phoneDisplay}</p>
  `;

  await transporter.sendMail({
    from: `"${SITE_CONFIG.name}" <${process.env.SMTP_USER}>`,
    to: data.email,
    subject: `Inquiry Received — ${SITE_CONFIG.name}`,
    html,
  });

  return { sent: true };
}
