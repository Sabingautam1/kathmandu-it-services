# Kathmandu IT Services – Website

React (Vite) frontend + Express backend.

**Live site:** https://kathmandu-it-services.vercel.app/

[![Kathmandu IT Services home page](docs/screenshot.jpg)](https://kathmandu-it-services.vercel.app/)

## Getting started

```bash
npm install
cp .env.example .env    # optional: set ADMIN_TOKEN / SMTP settings
npm run dev             # runs the site (5173) and the API (3001) together
```

Vite proxies `/api/*` to the Express server in development.

## Production

```bash
npm run build   # builds the React app into dist/
npm start       # Express serves the API and dist/ on PORT (default 3001)
```

## Deploying to Vercel

The site is deployed on Vercel: the React build is served from Vercel's CDN and
`api/index.js` runs the same Express app as a serverless function
(see `vercel.json`). Pushing to `main` redeploys automatically.

Set environment variables (ADMIN_TOKEN, SMTP_*, MAIL_TO) in the Vercel dashboard
under Project → Settings → Environment Variables.

> ⚠ Vercel's filesystem is temporary, so form submissions saved there are lost
> when the function restarts. Configure SMTP so every enquiry and application
> is emailed to you, or move storage to a hosted database.

## Project structure

```
shared/content.js   Company details, services, process, FAQs, form options
shared/blog.js      Blog posts (add a new object to publish a post)
shared/careers.js   Open positions, culture values, hiring steps
                    (all shared/ files are used by BOTH the React app and the API)
server/
  app.js            Express app, routes, rate limiting, static hosting
  index.js          Local/self-hosted entry point (app.listen)
  validate.js       Contact-form validation (server side)
  storage.js        Saves submissions to server/data/<collection>.json
  mailer.js         Optional email notification via SMTP
api/index.js        Vercel serverless entry point (exports the Express app)
src/                React app (pages, components, styles)
```

## API

| Method | Route                   | Description                                   |
| ------ | ----------------------- | --------------------------------------------- |
| GET    | `/api/health`           | Health check                                  |
| GET    | `/api/content`          | Company info, services, process, FAQs         |
| GET    | `/api/services`         | All services                                  |
| GET    | `/api/services/:slug`   | A single service                              |
| GET    | `/api/blog`             | Blog post list (without bodies)               |
| GET    | `/api/blog/:slug`       | A single blog post                            |
| GET    | `/api/careers`          | Positions, values and hiring steps            |
| POST   | `/api/contact`          | Submit an enquiry (validated, rate limited)   |
| POST   | `/api/careers/apply`    | Submit a job application (validated, rate limited) |
| GET    | `/api/admin/enquiries`  | List enquiries (`Authorization: Bearer <ADMIN_TOKEN>`) |
| GET    | `/api/admin/applications` | List job applications (same auth)           |

### Email notifications

Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` and
`MAIL_TO` in `.env`. Without them, enquiries are still saved to
`server/data/enquiries.json` and `server/data/applications.json`.
