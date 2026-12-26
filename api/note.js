// The notes jar's back end, run by Vercel as a serverless function at
// /api/note. Notes are kept in a Postgres database (Neon, added from the
// project's Storage tab in Vercel, which sets DATABASE_URL).
//
//   GET  /api/note                    -> { count }      how many notes there are
//   POST /api/note  { note: "..." }   -> { count }      saves one, returns the new total
//
// Nothing about the sender is stored: only the text and the time.
// To read the notes: SELECT * FROM notes ORDER BY created_at DESC;
const { neon } = require('@neondatabase/serverless');

const MAX_LENGTH = 200;
// a brake on floods: no more than this many notes, from everyone, a minute
const MAX_PER_MINUTE = 20;

let tableReady;
const ensureTable = (sql) => {
  if (!tableReady) {
    tableReady = sql`
      CREATE TABLE IF NOT EXISTS notes (
        id bigserial PRIMARY KEY,
        body text NOT NULL,
        created_at timestamptz NOT NULL DEFAULT now()
      )
    `.catch((err) => {
      tableReady = undefined; // try again on the next request
      throw err;
    });
  }
  return tableReady;
};

const countNotes = async (sql) => {
  const [row] = await sql`SELECT count(*)::int AS count FROM notes`;
  return row.count;
};

const readBody = (req) => {
  if (req.body && typeof req.body === 'object') return req.body;
  try {
    return JSON.parse(req.body || '{}') || {};
  } catch {
    return {};
  }
};

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) return res.status(503).json({ error: 'notes are not set up yet' });

  try {
    const sql = neon(url);
    await ensureTable(sql);

    if (req.method === 'GET') {
      return res.status(200).json({ count: await countNotes(sql) });
    }

    if (req.method !== 'POST') {
      res.setHeader('Allow', 'GET, POST');
      return res.status(405).json({ error: 'method not allowed' });
    }

    const { note: raw } = readBody(req);
    const note = typeof raw === 'string' ? raw.trim() : '';
    if (!note) return res.status(400).json({ error: 'the note is empty' });
    if (note.length > MAX_LENGTH) return res.status(400).json({ error: 'the note is too long' });

    const [recent] = await sql`
      SELECT count(*)::int AS count FROM notes WHERE created_at > now() - interval '1 minute'
    `;
    if (recent.count >= MAX_PER_MINUTE) {
      return res.status(429).json({ error: 'the jar is busy, try again in a minute' });
    }

    await sql`INSERT INTO notes (body) VALUES (${note})`;
    return res.status(201).json({ count: await countNotes(sql) });
  } catch (err) {
    console.error('note function failed:', err);
    return res.status(500).json({ error: 'something went wrong' });
  }
};
