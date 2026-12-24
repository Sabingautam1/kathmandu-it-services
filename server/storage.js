import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";

// Simple JSON-file storage. Good enough for a small business site; swap for a
// real database (Postgres, MongoDB, Supabase…) when needed.
// Each "collection" is one file: server/data/<collection>.json
//
// ⚠ On Vercel the filesystem is read-only except /tmp, and /tmp is wiped
// whenever the function restarts. Submissions written there are temporary,
// so on Vercel rely on the email notifications (set the SMTP_* env vars) or
// switch this module to a hosted database.
const DATA_DIR = process.env.VERCEL
  ? "/tmp/kathmandu-data"
  : path.resolve(import.meta.dirname, "data");

// Serialise writes so concurrent requests can't clobber each other.
let queue = Promise.resolve();

const fileFor = (collection) => path.join(DATA_DIR, `${collection}.json`);

async function readAll(collection) {
  try {
    return JSON.parse(await fs.readFile(fileFor(collection), "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

export function saveRecord(collection, data, meta = {}) {
  const record = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    status: "new",
    ...data,
    meta,
  };

  const run = queue.then(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const all = await readAll(collection);
    all.push(record);
    const file = fileFor(collection);
    const tmp = `${file}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(all, null, 2));
    await fs.rename(tmp, file);
    return record;
  });

  queue = run.catch(() => {});
  return run;
}

export async function listRecords(collection) {
  await queue;
  return (await readAll(collection)).reverse();
}
