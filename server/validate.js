import { services, engagementTypes, budgetRanges } from "../shared/content.js";
import { positions } from "../shared/careers.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,19}$/;

const serviceSlugs = new Set(services.map((s) => s.slug));
const engagementValues = new Set(engagementTypes.map((e) => e.value));
const budgetValues = new Set(budgetRanges.map((b) => b.value));

const str = (v) => (typeof v === "string" ? v.trim() : "");

/**
 * Validates and normalises a contact submission.
 * Returns { data } on success or { errors } (field -> message) on failure.
 */
export function validateContact(body = {}) {
  const data = {
    name: str(body.name),
    email: str(body.email).toLowerCase(),
    phone: str(body.phone),
    company: str(body.company),
    engagement: str(body.engagement),
    services: Array.isArray(body.services)
      ? [...new Set(body.services.map(str))]
      : [],
    budget: str(body.budget),
    message: str(body.message),
  };

  const errors = {};

  if (data.name.length < 2) errors.name = "Please enter your name.";
  else if (data.name.length > 100) errors.name = "Name is too long.";

  if (!EMAIL_RE.test(data.email) || data.email.length > 200)
    errors.email = "Please enter a valid email address.";

  if (data.phone && !PHONE_RE.test(data.phone))
    errors.phone = "Please enter a valid phone number.";

  if (data.company.length > 120) errors.company = "Company name is too long.";

  if (!engagementValues.has(data.engagement))
    errors.engagement = "Please choose how you'd like to work with us.";

  if (data.services.some((s) => !serviceSlugs.has(s)))
    errors.services = "Unknown service selected.";

  if (!budgetValues.has(data.budget)) errors.budget = "Invalid budget option.";

  if (data.message.length < 10)
    errors.message = "Please tell us a little more (at least 10 characters).";
  else if (data.message.length > 5000)
    errors.message = "Message is too long (max 5000 characters).";

  return Object.keys(errors).length ? { errors } : { data };
}

const positionSlugs = new Set([...positions.map((p) => p.slug), "general"]);

function isHttpUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

/** Validates a job application. Same return shape as validateContact. */
export function validateApplication(body = {}) {
  const data = {
    name: str(body.name),
    email: str(body.email).toLowerCase(),
    phone: str(body.phone),
    position: str(body.position),
    link: str(body.link),
    message: str(body.message),
  };

  const errors = {};

  if (data.name.length < 2) errors.name = "Please enter your name.";
  else if (data.name.length > 100) errors.name = "Name is too long.";

  if (!EMAIL_RE.test(data.email) || data.email.length > 200)
    errors.email = "Please enter a valid email address.";

  if (data.phone && !PHONE_RE.test(data.phone))
    errors.phone = "Please enter a valid phone number.";

  if (!positionSlugs.has(data.position)) errors.position = "Please choose a position.";

  if (!data.link) errors.link = "Please add a link to your CV, portfolio, LinkedIn or GitHub.";
  else if (!isHttpUrl(data.link) || data.link.length > 500)
    errors.link = "Please enter a valid link starting with https://";

  if (data.message.length < 20)
    errors.message = "Please tell us a little about yourself (at least 20 characters).";
  else if (data.message.length > 5000)
    errors.message = "Message is too long (max 5000 characters).";

  return Object.keys(errors).length ? { errors } : { data };
}
