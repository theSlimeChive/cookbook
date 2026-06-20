const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_KEY;

async function supabase(path, method = 'GET', body = null) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    method,
    headers: {
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': method === 'POST' ? 'return=representation' : ''
    },
    body: body ? JSON.stringify(body) : null
  });
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    // GET current week plan
    if (req.method === 'GET') {
      const data = await supabase('week_plans?order=id.desc&limit=1');
      return res.status(200).json(data?.[0] || null);
    }

    // POST — upsert week plan
    if (req.method === 'POST') {
      const { plan, week_counter } = req.body;
      // upsert into row id=1 (single user, single active plan)
      const existing = await supabase('week_plans?id=eq.1');
      if (existing && existing.length > 0) {
        await supabase('week_plans?id=eq.1', 'PATCH', { plan, week_counter, updated_at: new Date().toISOString() });
      } else {
        await supabase('week_plans', 'POST', { id: 1, plan, week_counter, updated_at: new Date().toISOString() });
      }
      return res.status(200).json({ success: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
