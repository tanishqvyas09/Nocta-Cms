// pages/api/[table].js
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.warn('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in env');
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false }
});

export default async function handler(req, res) {
  const { table } = req.query;
  if (!table) return res.status(400).json({ error: 'Missing table name' });

  try {
    if (req.method === 'GET') {
      const { id, limit = 100 } = req.query;
      if (id) {
        const { data, error } = await supabase.from(table).select('*').eq('id', id).maybeSingle();
        if (error) throw error;
        return res.json({ data });
      } else {
        // Basic protection: limit maximum rows returned to 1000
        const lim = Math.min(parseInt(limit, 10) || 100, 1000);
        const { data, error } = await supabase.from(table).select('*').limit(lim);
        if (error) throw error;
        return res.json({ data });
      }
    }

    if (req.method === 'POST') {
      const payload = req.body;
      const { data, error } = await supabase.from(table).insert(payload).select();
      if (error) throw error;
      return res.status(201).json({ data });
    }

    if (req.method === 'PUT') {
      const payload = req.body;
      if (!payload || !payload.id) return res.status(400).json({ error: 'Missing id in body for update' });
      const id = payload.id;
      const updatePayload = { ...payload };
      delete updatePayload.id;
      const { data, error } = await supabase.from(table).update(updatePayload).eq('id', id).select();
      if (error) throw error;
      return res.json({ data });
    }

    if (req.method === 'DELETE') {
      const { id } = req.query;
      if (!id) return res.status(400).json({ error: 'Missing id for delete' });
      const { data, error } = await supabase.from(table).delete().eq('id', id);
      if (error) throw error;
      return res.json({ data });
    }

    res.setHeader('Allow', ['GET','POST','PUT','DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  } catch (err) {
    console.error('API error for table:', table);
    console.error('Error details:', err);
    res.status(500).json({ 
      error: 'Database query failed',
      details: err.message || String(err),
      hint: err.hint || null,
      code: err.code || null
    });
  }
}
