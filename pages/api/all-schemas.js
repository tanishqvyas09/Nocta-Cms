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
    // Get tables from all schemas
    const { data, error } = await supabase.rpc('get_all_schemas_tables');
    
    if (error) {
      console.error('RPC error:', error);
      return res.status(200).json({ 
        schemas: {},
        error: 'Could not fetch tables from all schemas',
        message: 'Create the get_all_schemas_tables() function in Supabase'
      });
    }

    // Group tables by schema
    const schemas = {};
    data.forEach(row => {
      if (!schemas[row.schema_name]) {
        schemas[row.schema_name] = [];
      }
      schemas[row.schema_name].push(row.table_name);
    });

    return res.status(200).json({ 
      schemas,
      totalTables: data.length,
      schemaCount: Object.keys(schemas).length
    });
  } catch (err) {
    console.error('Error fetching all schemas:', err);
    res.status(500).json({ 
      error: 'Failed to fetch schemas',
      details: err.message 
    });
  }
}
