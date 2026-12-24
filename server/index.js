// Local / self-hosted entry point. On Vercel, api/index.js is used instead.
import app, { mailEnabled, ADMIN_TOKEN } from "./app.js";

const PORT = Number(process.env.PORT) || 3001;

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
  if (!mailEnabled) console.log("[mail] SMTP not configured – enquiries will only be saved to server/data/");
  if (!ADMIN_TOKEN) console.log("[admin] ADMIN_TOKEN not set – admin endpoints disabled");
});
