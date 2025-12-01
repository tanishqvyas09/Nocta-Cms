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
    // Execute raw SQL to get all table names
    const { data, error } = await supabase.rpc('exec_sql', {
      query: `
        SELECT table_name 
        FROM information_schema.tables 
        WHERE table_schema = 'public' 
        AND table_type = 'BASE TABLE'
        ORDER BY table_name;
      `
    });

    if (error) {
      console.error('RPC error:', error);
      // Return empty array if RPC doesn't exist
      return res.status(200).json({ 
        tables: [],
        error: 'RPC function not available. Please check Supabase setup.',
        note: 'You may need to create a custom SQL function to list tables.'
      });
    }

    const tables = data?.map(row => row.table_name) || [];
    
    return res.status(200).json({ 
      tables,
      count: tables.length,
      source: 'direct_query'
    });
  } catch (err) {
    console.error('Error verifying tables:', err);
    res.status(500).json({ 
      error: 'Failed to verify tables',
      details: err.message 
    });
  }
}
