import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false }
});

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Try the custom RPC function first
    const { data, error } = await supabase.rpc('get_all_table_names');
    
    if (!error && data) {
      const tables = data.map(row => row.table_name);
      return res.status(200).json({ 
        tables,
        count: tables.length,
        source: 'rpc_function'
      });
    }

    // Fallback: Return error with instructions
    console.error('RPC error:', error);
    return res.status(200).json({ 
      tables: [],
      count: 0,
      error: 'RPC function not found',
      message: 'Please create the get_all_table_names() function in Supabase SQL Editor',
      source: 'fallback'
    });
  } catch (err) {
    console.error('Error fetching tables:', err);
    res.status(500).json({ 
      error: 'Failed to fetch tables',
      details: err.message 
    });
  }
}
