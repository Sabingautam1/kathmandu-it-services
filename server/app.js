import express from "express";
import path from "node:path";
import { existsSync } from "node:fs";
import { timingSafeEqual } from "node:crypto";

import * as content from "../shared/content.js";
import { posts, sortedPosts, readingTime } from "../shared/blog.js";
import * as careers from "../shared/careers.js";
import { validateContact, validateApplication } from "./validate.js";
import { saveRecord, listRecords } from "./storage.js";
import { notifyNewEnquiry, notifyNewApplication, mailEnabled } from "./mailer.js";

const ADMIN_TOKEN = process.env.ADMIN_TOKEN;

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(express.json({ limit: "20kb" }));

// Basic security headers
app.use((req, res, next) => {
  res.set({
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "strict-origin-when-cross-origin",
  });
  next();
});

/* ---------- Tiny in-memory rate limiter (per IP) ---------- */
function rateLimit({ windowMs, max }) {
  const hits = new Map();
  setInterval(() => {
    const now = Date.now();
    for (const [ip, h] of hits) if (now - h.start > windowMs) hits.delete(ip);
  }, windowMs).unref();

  return (req, res, next) => {
    const now = Date.now();
    const h = hits.get(req.ip);
    if (!h || now - h.start > windowMs) {
      hits.set(req.ip, { start: now, count: 1 });
      return next();
    }
    if (++h.count > max) {
      return res
        .status(429)
        .json({ error: "Too many requests. Please try again later." });
    }
    next();
  };
}

/* ---------- Public API ---------- */

app.get("/api/health", (req, res) => {
  res.json({ ok: true, mail: mailEnabled });
});

app.get("/api/content", (req, res) => {
  res.json({
    company: content.company,
    services: content.services,
    capabilities: content.capabilities,
    whyUs: content.whyUs,
    solutions: content.solutions,
    industries: content.industries,
    techStack: content.techStack,
    process: content.process,
    engagementModels: content.engagementModels,
    standards: content.standards,
    expertise: content.expertise,
    faqs: content.faqs,
  });
});

app.get("/api/services", (req, res) => res.json(content.services));

app.get("/api/services/:slug", (req, res) => {
  const service = content.services.find((s) => s.slug === req.params.slug);
  if (!service) return res.status(404).json({ error: "Service not found" });
  res.json(service);
});

/* ---------- Blog ---------- */

app.get("/api/blog", (req, res) => {
  // List view: everything except the full body
  res.json(
    sortedPosts.map(({ body, ...meta }) => ({ ...meta, readingTime: readingTime({ body }) }))
  );
});

app.get("/api/blog/:slug", (req, res) => {
  const post = posts.find((p) => p.slug === req.params.slug);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json({ ...post, readingTime: readingTime(post) });
});

/* ---------- Careers ---------- */

app.get("/api/careers", (req, res) => {
  res.json({
    values: careers.cultureValues,
    hiringSteps: careers.hiringSteps,
    positions: careers.positions,
  });
});

/* ---------- Form submissions ---------- */

// Shared handler: honeypot → validate → save → notify (email is fire-and-forget)
function formHandler({ collection, validate, notify }) {
  return async (req, res) => {
    // Honeypot: real users never fill the hidden "website" field.
    if (req.body?.website) return res.status(201).json({ ok: true });

    const { data, errors } = validate(req.body);
    if (errors) return res.status(400).json({ error: "Validation failed", errors });

    try {
      const saved = await saveRecord(collection, data, {
        ip: req.ip,
        userAgent: req.get("user-agent")?.slice(0, 200),
      });

      // Await the email (but never fail the request because of it): on
      // serverless hosts like Vercel the function may be frozen as soon as
      // the response is sent, which would cut off a fire-and-forget email.
      try {
        await notify(saved);
      } catch (err) {
        console.error(`[mail] failed to send ${collection} notification:`, err.message);
      }

      res.status(201).json({ ok: true, id: saved.id });
    } catch (err) {
      console.error(`[${collection}] failed to save:`, err);
      res.status(500).json({ error: "Something went wrong. Please email us directly." });
    }
  };
}

const formLimit = rateLimit({ windowMs: 15 * 60 * 1000, max: 10 });

app.post(
  "/api/contact",
  formLimit,
  formHandler({ collection: "enquiries", validate: validateContact, notify: notifyNewEnquiry })
);

app.post(
  "/api/careers/apply",
  formLimit,
  formHandler({ collection: "applications", validate: validateApplication, notify: notifyNewApplication })
);

/* ---------- Admin API (token protected) ---------- */

function requireAdmin(req, res, next) {
  const header = req.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  const ok =
    ADMIN_TOKEN &&
    token.length === ADMIN_TOKEN.length &&
    timingSafeEqual(Buffer.from(token), Buffer.from(ADMIN_TOKEN));
  if (!ok) return res.status(401).json({ error: "Unauthorized" });
  next();
}

app.get("/api/admin/enquiries", requireAdmin, async (req, res) => {
  res.json(await listRecords("enquiries"));
});

app.get("/api/admin/applications", requireAdmin, async (req, res) => {
  res.json(await listRecords("applications"));
});

app.use("/api", (req, res) => res.status(404).json({ error: "Not found" }));

/* ---------- Serve the built React app (self-hosted production) ---------- */
// On Vercel the static files are served by Vercel's CDN instead (see vercel.json).

const dist = path.resolve(import.meta.dirname, "..", "dist");
if (!process.env.VERCEL && existsSync(dist)) {
  app.use(express.static(dist, { maxAge: "1h", index: false }));
  // SPA fallback so /about, /services etc. work on refresh
  app.get("/{*splat}", (req, res) => res.sendFile(path.join(dist, "index.html")));
}

// JSON error handler (e.g. malformed JSON body)
// Express needs all 4 params to treat this as an error handler
app.use((err, req, res, _next) => {
  if (err.type === "entity.parse.failed")
    return res.status(400).json({ error: "Invalid JSON" });
  if (err.type === "entity.too.large")
    return res.status(413).json({ error: "Request too large" });
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

export { mailEnabled, ADMIN_TOKEN };
export default app;
