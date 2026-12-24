import nodemailer from "nodemailer";
import { services, engagementTypes, budgetRanges } from "../shared/content.js";
import { positions } from "../shared/careers.js";

// Email notifications are optional: if SMTP_HOST isn't set, enquiries are
// still saved to disk and the site keeps working.
const {
  SMTP_HOST,
  SMTP_PORT = "587",
  SMTP_USER,
  SMTP_PASS,
  MAIL_FROM,
  MAIL_TO,
} = process.env;

const transporter = SMTP_HOST
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    })
  : null;

export const mailEnabled = Boolean(transporter && MAIL_TO);

const labelOf = (list, value) =>
  list.find((i) => i.value === value)?.label ?? value;

export async function notifyNewEnquiry(e) {
  if (!mailEnabled) return;

  const serviceNames = e.services.length
    ? e.services
        .map((slug) => services.find((s) => s.slug === slug)?.title ?? slug)
        .join(", ")
    : "Not specified";

  const text = [
    `New enquiry from ${e.name} <${e.email}>`,
    "",
    `Phone:      ${e.phone || "-"}`,
    `Company:    ${e.company || "-"}`,
    `Engagement: ${labelOf(engagementTypes, e.engagement)}`,
    `Services:   ${serviceNames}`,
    `Budget:     ${e.budget ? labelOf(budgetRanges, e.budget) : "-"}`,
    "",
    e.message,
  ].join("\n");

  await transporter.sendMail({
    from: MAIL_FROM || SMTP_USER,
    to: MAIL_TO,
    replyTo: e.email,
    subject: `New website enquiry: ${e.name}`,
    text,
  });
}

export async function notifyNewApplication(a) {
  if (!mailEnabled) return;

  const role = positions.find((p) => p.slug === a.position)?.title ?? "General application";

  await transporter.sendMail({
    from: MAIL_FROM || SMTP_USER,
    to: MAIL_TO,
    replyTo: a.email,
    subject: `New job application: ${a.name} (${role})`,
    text: [
      `New application from ${a.name} <${a.email}>`,
      "",
      `Position: ${role}`,
      `Phone:    ${a.phone || "-"}`,
      `CV/Link:  ${a.link}`,
      "",
      a.message,
    ].join("\n"),
  });
}
