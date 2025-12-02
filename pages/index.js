// pages/index.js
import { useEffect, useState, useMemo } from 'react';
import { Plus, Search, Edit2, Trash2, ChevronRight, ChevronDown, Database, Save, RefreshCw, Home as HomeIcon, Settings, Users, FileText, LayoutDashboard, Menu, LogOut, X } from 'lucide-react';

// ---- SCHEMA START (your JSON schema embedded) ----
const SCHEMA = [
  {
    "table": "digital_spectrum_section",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" }
    ]
  },
  {
    "table": "digital_spectrum_section_translations",
    "columns": [
      { "column": "section_id", "type": "uuid", "nullable": "NO" },
      { "column": "language_code", "type": "text", "nullable": "NO" },
      { "column": "heading_line1", "type": "text", "nullable": "NO" },
      { "column": "heading_highlight", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "tunnel_questions_translations",
    "columns": [
      { "column": "tunnel_questions_id", "type": "uuid", "nullable": "YES" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "question_2", "type": "text", "nullable": "NO" },
      { "column": "question_3", "type": "text", "nullable": "NO" },
      { "column": "closing_statement", "type": "text", "nullable": "YES" },
      { "column": "subtitle", "type": "text", "nullable": "NO" },
      { "column": "opening_line1", "type": "text", "nullable": "NO" },
      { "column": "opening_line2", "type": "text", "nullable": "NO" },
      { "column": "closing_line1", "type": "text", "nullable": "NO" },
      { "column": "closing_line2", "type": "text", "nullable": "NO" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "opening_statement", "type": "text", "nullable": "YES" },
      { "column": "question_1", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "digital_spectrum_cards",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "card_number", "type": "integer", "nullable": "NO" },
      { "column": "display_order", "type": "integer", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" }
    ]
  },
  {
    "table": "hero_section",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" }
    ]
  },
  {
    "table": "hero_section_translations",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "hero_section_id", "type": "uuid", "nullable": "YES" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "title_line2", "type": "text", "nullable": "NO" },
      { "column": "subtitle", "type": "text", "nullable": "NO" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "title_line1", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "galaxy_journey_cards",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "galaxy_journey_section_id", "type": "uuid", "nullable": "YES" },
      { "column": "card_number", "type": "integer", "nullable": "NO" },
      { "column": "display_order", "type": "integer", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" }
    ]
  },
  {
    "table": "galaxy_journey_cards_translations",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "card_id", "type": "uuid", "nullable": "YES" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "card_title", "type": "text", "nullable": "NO" },
      { "column": "card_description", "type": "text", "nullable": "NO" },
      { "column": "tagline_1", "type": "text", "nullable": "NO" },
      { "column": "tagline_2", "type": "text", "nullable": "NO" },
      { "column": "tagline_3", "type": "text", "nullable": "NO" },
      { "column": "tagline_4", "type": "text", "nullable": "NO" },
      { "column": "tagline_5", "type": "text", "nullable": "NO" },
      { "column": "modal_overview", "type": "text", "nullable": "NO" },
      { "column": "modal_content", "type": "text", "nullable": "NO" },
      { "column": "modal_cta_button", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "digital_spectrum_cards_translations",
    "columns": [
      { "column": "card_id", "type": "uuid", "nullable": "NO" },
      { "column": "language_code", "type": "text", "nullable": "NO" },
      { "column": "card_title", "type": "text", "nullable": "NO" },
      { "column": "card_description", "type": "text", "nullable": "NO" },
      { "column": "bullet_1", "type": "text", "nullable": "NO" },
      { "column": "bullet_2", "type": "text", "nullable": "NO" },
      { "column": "bullet_3", "type": "text", "nullable": "NO" },
      { "column": "bullet_4", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "tunnel_questions",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" }
    ]
  },
  {
    "table": "galaxy_journey_section",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" }
    ]
  },
  {
    "table": "galaxy_journey_section_translations",
    "columns": [
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "galaxy_journey_section_id", "type": "uuid", "nullable": "YES" },
      { "column": "language_code", "type": "character varying", "nullable": "NO" },
      { "column": "heading_line1", "type": "text", "nullable": "NO" },
      { "column": "heading_highlight", "type": "text", "nullable": "NO" },
      { "column": "heading_line2", "type": "text", "nullable": "NO" },
      { "column": "subtitle", "type": "text", "nullable": "NO" }
    ]
  },
  {
    "table": "partnership_categories",
    "columns": [
      { "column": "display_order", "type": "integer", "nullable": "NO" },
      { "column": "created_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "updated_at", "type": "timestamp with time zone", "nullable": "YES" },
      { "column": "id", "type": "uuid", "nullable": "NO" },
      { "column": "is_active", "type": "boolean", "nullable": "YES" },
      { "column": "category_id", "type": "character varying", "nullable": "NO" },
      { "column": "icon_name", "type": "character varying", "nullable": "NO" }
    ]
  }
];
// ---- SCHEMA END ----

export default function Home() {
  // Data states
  const [tables, setTables] = useState([]);
  const [allTablesFromDB, setAllTablesFromDB] = useState([]);
  const [selectedTable, setSelectedTable] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingTables, setLoadingTables] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [mounted, setMounted] = useState(false);
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({});
  const [expandedRows, setExpandedRows] = useState({});

  // Handle client-side mounting
  useEffect(() => {
    setMounted(true);
  }, []);

  // Build tables list
  useEffect(() => {
    if (!mounted) return;
    const uniqueTables = SCHEMA.map(s => s.table);
    const combinedTables = [...new Set([...uniqueTables, ...allTablesFromDB])];
    setTables(combinedTables.sort());
    if (!selectedTable && combinedTables.length > 0) {
      setSelectedTable(combinedTables[0]);
    }
  }, [allTablesFromDB, selectedTable, mounted]);

  // Fetch all tables from database
  const fetchAllTables = async () => {
    setLoadingTables(true);
    setError(null);
    try {
      const res = await fetch('/api/tables');
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to fetch tables');
      }
      const data = await res.json();
      setAllTablesFromDB(data.tables || []);
    } catch (e) {
      console.error('Error fetching tables:', e);
    } finally {
      setLoadingTables(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    if (mounted) {
      fetchAllTables();
    }
  }, [mounted]);

  // Fetch records when table changes
  useEffect(() => {
    if (selectedTable && mounted) {
      fetchRecords();
    }
  }, [selectedTable, mounted]);

  // Fetch records
  const fetchRecords = async () => {
    if (!selectedTable) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/${selectedTable}`);
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to fetch records');
      }
      const json = await res.json();
      // API returns { data: [...] }, so extract the array
      const recordsData = Array.isArray(json) ? json : (json.data || []);
      setRecords(recordsData);
    } catch (e) {
      setError(e.message);
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };

  // Get columns for current table
  const getColumns = () => {
    const schemaEntry = SCHEMA.find(s => s.table === selectedTable);
    if (schemaEntry) {
      return schemaEntry.columns;
    }
    if (records.length > 0) {
      return Object.keys(records[0]).map(key => ({
        column: key,
        type: typeof records[0][key],
        nullable: 'YES'
      }));
    }
    return [];
  };

  // Filter tables based on search
  const filteredTables = useMemo(() => {
    if (!searchTerm) return tables;
    return tables.filter(t => 
      t.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [tables, searchTerm]);

  // Handle create new
  const handleCreate = () => {
    const columns = getColumns();
    const initialData = {};
    columns.forEach(col => {
      if (col.column !== 'id' && col.column !== 'created_at' && col.column !== 'updated_at') {
        initialData[col.column] = '';
      }
    });
    setFormData(initialData);
    setEditing(null);
    setIsModalOpen(true);
  };

  // Handle edit
  const handleEdit = (record) => {
    setFormData({ ...record });
    setEditing(record);
    setIsModalOpen(true);
  };

  // Handle delete
  const handleDelete = async (record) => {
    if (!confirm('Are you sure you want to delete this record?')) return;
    
    try {
      const res = await fetch(`/api/${selectedTable}?id=${record.id}`, {
        method: 'DELETE'
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to delete');
      }
      await fetchRecords();
    } catch (e) {
      setError(e.message);
    }
  };

  // Handle save (create or update)
  const handleSave = async () => {
    try {
      const method = editing ? 'PUT' : 'POST';
      const res = await fetch(`/api/${selectedTable}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to save');
      }
      setIsModalOpen(false);
      setEditing(null);
      setFormData({});
      await fetchRecords();
    } catch (e) {
      setError(e.message);
    }
  };

  // Toggle row expansion
  const toggleRowExpansion = (id) => {
    setExpandedRows(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Get display value for table cell
  const getDisplayValue = (value) => {
    if (value === null || value === undefined) return '-';
    if (typeof value === 'boolean') return value ? 'Yes' : 'No';
    if (typeof value === 'object') return JSON.stringify(value);
    const str = String(value);
    if (str.length > 50) return str.substring(0, 50) + '...';
    return str;
  };

  const columns = getColumns();
  const displayColumns = columns.slice(0, 4);

  // Show loading state during SSR/hydration
  if (!mounted) {
    return (
      <div className="flex h-screen bg-[#030216] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-[#FE7710] border-t-transparent rounded-full animate-spin" />
          <p className="text-white/60 text-sm">Loading CMS...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#030216]">
      {/* Main Navigation Sidebar */}
      <div className="w-16 bg-[#030216] border-r border-white/5 flex flex-col items-center py-4 gap-2">
        {/* Logo */}
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FE7710] to-[#ff9a4d] flex items-center justify-center mb-4">
          <span className="text-white font-bold text-lg">N</span>
        </div>
        
        {/* Nav Items */}
        <button className="w-10 h-10 rounded-xl bg-white/5 text-[#FE7710] flex items-center justify-center hover:bg-white/10 transition-colors">
          <LayoutDashboard className="w-5 h-5" />
        </button>
        <button className="w-10 h-10 rounded-xl text-white/40 flex items-center justify-center hover:bg-white/5 hover:text-white/60 transition-colors">
          <Database className="w-5 h-5" />
        </button>
        <button className="w-10 h-10 rounded-xl text-white/40 flex items-center justify-center hover:bg-white/5 hover:text-white/60 transition-colors">
          <Users className="w-5 h-5" />
        </button>
        <button className="w-10 h-10 rounded-xl text-white/40 flex items-center justify-center hover:bg-white/5 hover:text-white/60 transition-colors">
          <FileText className="w-5 h-5" />
        </button>
        
        {/* Spacer */}
        <div className="flex-1" />
        
        {/* Settings */}
        <button className="w-10 h-10 rounded-xl text-white/40 flex items-center justify-center hover:bg-white/5 hover:text-white/60 transition-colors">
          <Settings className="w-5 h-5" />
        </button>
      </div>

      {/* Pages/Tables Sidebar */}
      <div className="w-64 bg-[#0a0820] border-r border-white/5 flex flex-col">
        {/* Search */}
        <div className="p-4 border-b border-white/5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Search tables..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#FE7710] focus:ring-1 focus:ring-[#FE7710] transition-colors"
            />
          </div>
        </div>
        
        {/* Tables Header */}
        <div className="px-4 py-3 flex items-center justify-between">
          <span className="text-xs font-medium text-white/40 uppercase tracking-wider">Tables</span>
          <button 
            onClick={fetchAllTables}
            disabled={loadingTables}
            className="p-1 text-white/40 hover:text-white/60 rounded transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingTables ? 'animate-spin' : ''}`} />
          </button>
        </div>
        
        {/* Tables List */}
        <div className="flex-1 overflow-auto px-2 pb-4">
          {filteredTables.map((table) => (
            <button
              key={table}
              onClick={() => setSelectedTable(table)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm mb-1 transition-colors flex items-center gap-2 ${
                selectedTable === table
                  ? 'bg-[#FE7710]/10 text-[#FE7710] border border-[#FE7710]/20'
                  : 'text-white/60 hover:bg-white/5 hover:text-white/80 border border-transparent'
              }`}
            >
              <Database className="w-4 h-4 flex-shrink-0 opacity-60" />
              <span className="truncate">{table}</span>
            </button>
          ))}
          
          {filteredTables.length === 0 && (
            <div className="text-center py-8 text-white/40 text-sm">
              No tables found
            </div>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-[#0a0820] border-b border-white/5 flex items-center justify-between px-6">
          <div>
            <h1 className="text-lg font-semibold text-white">
              {selectedTable || 'Select a Table'}
            </h1>
            <p className="text-xs text-white/40">{records.length} records</p>
          </div>
          
          {selectedTable && (
            <div className="flex items-center gap-3">
              <button
                onClick={fetchRecords}
                disabled={loading}
                className="h-9 px-3 text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-colors flex items-center gap-2"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
              <button
                onClick={handleCreate}
                className="h-9 px-4 bg-[#FE7710] text-white rounded-lg hover:bg-[#e56a0d] transition-colors flex items-center gap-2 text-sm font-medium"
              >
                <Plus className="w-4 h-4" />
                Add Record
              </button>
            </div>
          )}
        </header>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          {error && (
            <div className="mb-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400">
              <p className="text-sm">{error}</p>
              <button 
                onClick={() => setError(null)}
                className="text-xs text-red-300 hover:text-red-200 mt-1"
              >
                Dismiss
              </button>
            </div>
          )}

          {!selectedTable ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
                <Database className="w-8 h-8 text-white/40" />
              </div>
              <h3 className="text-lg font-medium text-white mb-2">No Table Selected</h3>
              <p className="text-sm text-white/40">Select a table from the sidebar to view and manage records</p>
            </div>
          ) : loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="w-10 h-10 border-2 border-[#FE7710] border-t-transparent rounded-full animate-spin" />
            </div>
          ) : records.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
                <Database className="w-8 h-8 text-white/40" />
              </div>
              <h3 className="text-lg font-medium text-white mb-2">No Records Found</h3>
              <p className="text-sm text-white/40 mb-4">The {selectedTable} table is empty</p>
              <button
                onClick={handleCreate}
                className="h-10 px-5 bg-[#FE7710] text-white rounded-lg hover:bg-[#e56a0d] transition-colors flex items-center gap-2 text-sm font-medium"
              >
                <Plus className="w-4 h-4" />
                Add First Record
              </button>
            </div>
          ) : (
            <div className="bg-[#0d0b24] rounded-xl border border-white/10 overflow-hidden">
              {/* Table Header */}
              <div 
                className="grid gap-4 p-4 bg-[#0a0820] border-b border-white/10 font-medium text-sm text-white/40"
                style={{ gridTemplateColumns: `40px repeat(${displayColumns.length}, 1fr) 100px` }}
              >
                <div></div>
                {displayColumns.map(col => (
                  <div key={col.column} className="truncate">
                    {col.column}
                  </div>
                ))}
                <div className="text-right">Actions</div>
              </div>

              {/* Table Body */}
              <div className="divide-y divide-white/5">
                {records.map((record, idx) => (
                  <div key={record.id || idx}>
                    {/* Row */}
                    <div 
                      className="grid gap-4 p-4 hover:bg-white/5 transition-colors cursor-pointer text-sm"
                      style={{ gridTemplateColumns: `40px repeat(${displayColumns.length}, 1fr) 100px` }}
                      onClick={() => toggleRowExpansion(record.id || idx)}
                    >
                      <div className="flex items-center justify-center text-white/40">
                        {expandedRows[record.id || idx] ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                      </div>
                      {displayColumns.map(col => (
                        <div key={col.column} className="truncate text-white/70">
                          {col.column === 'is_active' ? (
                            <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                              record[col.column] 
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                                : 'bg-white/5 text-white/50 border border-white/10'
                            }`}>
                              {record[col.column] ? 'Active' : 'Inactive'}
                            </span>
                          ) : (
                            getDisplayValue(record[col.column])
                          )}
                        </div>
                      ))}
                      <div className="flex items-center justify-end gap-2" onClick={e => e.stopPropagation()}>
                        <button
                          onClick={() => handleEdit(record)}
                          className="p-1.5 text-white/40 hover:text-[#FE7710] hover:bg-[#FE7710]/10 rounded-lg transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(record)}
                          className="p-1.5 text-white/40 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {expandedRows[record.id || idx] && (
                      <div className="px-4 pb-4 pt-0 bg-[#030216]/50 border-t border-white/5">
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 rounded-lg bg-[#0a0820]/50">
                          {columns.map(col => (
                            <div key={col.column}>
                              <p className="text-xs text-white/40 mb-1">{col.column}</p>
                              <p className="text-sm text-white/70 break-all">
                                {getDisplayValue(record[col.column])}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Setup Instructions for new users */}
          {allTablesFromDB.length === 0 && (
            <div className="mt-6 p-6 bg-[#FE7710]/5 border border-[#FE7710]/20 rounded-xl">
              <h3 className="text-lg font-semibold text-[#FE7710] mb-3 flex items-center gap-2">
                <Database className="w-5 h-5" />
                Setup Instructions
              </h3>
              <p className="text-white/60 text-sm mb-4">
                Currently showing only {tables.length} hardcoded tables. To fetch all tables dynamically, run this SQL in your Supabase Dashboard:
              </p>
              <pre className="bg-[#030216] p-4 rounded-lg overflow-auto text-xs text-green-400 border border-white/10">
{`CREATE OR REPLACE FUNCTION get_all_table_names()
RETURNS TABLE(table_name text) 
LANGUAGE sql
SECURITY DEFINER
AS $$
  SELECT tablename::text 
  FROM pg_tables 
  WHERE schemaname = 'public'
  ORDER BY tablename;
$$;

GRANT EXECUTE ON FUNCTION get_all_table_names() TO service_role;`}
              </pre>
            </div>
          )}
        </div>
      </div>

      {/* Create/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => {
              setIsModalOpen(false);
              setEditing(null);
              setFormData({});
            }}
          />
          
          {/* Modal */}
          <div className="relative bg-[#0d0b24] border border-white/10 rounded-2xl shadow-2xl w-full max-w-lg mx-4 max-h-[85vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="text-lg font-semibold text-white">
                {editing ? 'Edit Record' : 'Create New Record'}
              </h2>
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  setEditing(null);
                  setFormData({});
                }}
                className="p-2 text-white/40 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {columns
                .filter(col => col.column !== 'id' && col.column !== 'created_at' && col.column !== 'updated_at')
                .map(col => (
                  <div key={col.column}>
                    <label className="block text-sm font-medium text-white/60 mb-2">
                      {col.column}
                      {col.nullable === 'NO' && <span className="text-[#FE7710] ml-1">*</span>}
                    </label>
                    {col.type === 'boolean' ? (
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                            formData[col.column] === true
                              ? 'bg-[#FE7710] text-white'
                              : 'bg-white/5 text-white/60 hover:bg-white/10'
                          }`}
                          onClick={() => setFormData({ ...formData, [col.column]: true })}
                        >
                          Yes
                        </button>
                        <button
                          type="button"
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                            formData[col.column] === false
                              ? 'bg-[#FE7710] text-white'
                              : 'bg-white/5 text-white/60 hover:bg-white/10'
                          }`}
                          onClick={() => setFormData({ ...formData, [col.column]: false })}
                        >
                          No
                        </button>
                      </div>
                    ) : col.type?.includes('text') || col.column.includes('description') || col.column.includes('content') ? (
                      <textarea
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#FE7710] focus:ring-1 focus:ring-[#FE7710] resize-none"
                        rows={3}
                        value={formData[col.column] || ''}
                        onChange={(e) => setFormData({ ...formData, [col.column]: e.target.value })}
                        placeholder={`Enter ${col.column}...`}
                      />
                    ) : (
                      <input
                        type={col.type?.includes('integer') ? 'number' : 'text'}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#FE7710] focus:ring-1 focus:ring-[#FE7710]"
                        value={formData[col.column] || ''}
                        onChange={(e) => setFormData({ ...formData, [col.column]: e.target.value })}
                        placeholder={`Enter ${col.column}...`}
                      />
                    )}
                    <p className="text-xs text-white/40 mt-1">
                      Type: {col.type}
                    </p>
                  </div>
                ))}
            </div>
            
            {/* Footer */}
            <div className="flex items-center justify-end gap-3 p-6 border-t border-white/10">
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  setEditing(null);
                  setFormData({});
                }}
                className="h-10 px-4 text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-colors text-sm font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="h-10 px-5 bg-[#FE7710] text-white rounded-lg hover:bg-[#e56a0d] transition-colors flex items-center gap-2 text-sm font-medium"
              >
                <Save className="w-4 h-4" />
                {editing ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
