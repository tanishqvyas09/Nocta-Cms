import { useState, useEffect } from 'react';

export default function VerifyTables() {
  const [tables, setTables] = useState([]);
  const [results, setResults] = useState([]);
  const [testing, setTesting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    fetchTables();
  }, []);

  async function fetchTables() {
    setLoading(true);
    try {
      const resp = await fetch('/api/tables');
      const data = await resp.json();
      if (data.tables && data.tables.length > 0) {
        setTables(data.tables);
      }
    } catch (err) {
      console.error('Error fetching tables:', err);
    } finally {
      setLoading(false);
    }
  }

  async function testAllTables() {
    setTesting(true);
    setResults([]);
    setSummary(null);

    const testResults = [];
    let accessible = 0;
    let failed = 0;

    for (const tableName of tables) {
      
      try {
        const resp = await fetch(`/api/${encodeURIComponent(tableName)}?limit=1`);
        const data = await resp.json();
        
        if (resp.ok) {
          testResults.push({
            table: tableName,
            status: 'success',
            rowCount: data.data?.length || 0,
            message: '✓ Accessible'
          });
          accessible++;
        } else {
          testResults.push({
            table: tableName,
            status: 'error',
            message: `✗ Error: ${data.error || resp.statusText}`,
            details: data.details || ''
          });
          failed++;
        }
      } catch (err) {
        testResults.push({
          table: tableName,
          status: 'error',
          message: `✗ Exception: ${err.message}`
        });
        failed++;
      }

      setResults([...testResults]);
    }

    setSummary({
      total: tables.length,
      accessible,
      failed
    });
    
    setTesting(false);
  }

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a0b2e 0%, #2d1b4e 25%, #4a2c6d 50%, #2d1b4e 75%, #1a0b2e 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      color: '#ffffff',
      padding: 0,
      margin: 0
    }}>
      {/* Header */}
      <div style={{ 
        padding: '20px 40px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(26, 11, 46, 0.5)',
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
          <h1 style={{ 
            margin: 0,
            fontSize: 28,
            fontWeight: 600,
            letterSpacing: '0.5px',
            background: 'linear-gradient(135deg, #ff9a56 0%, #ff6b9d 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>ATCON</h1>
          <span style={{ fontSize: 14, color: '#a0a0a0' }}>Database Tables Verification</span>
        </div>
        <a href="/" style={{ 
          padding: '10px 20px',
          backgroundColor: 'rgba(255, 154, 86, 0.2)',
          border: '1px solid #ff9a56',
          borderRadius: 8,
          color: '#ff9a56',
          fontSize: 14,
          fontWeight: 500,
          textDecoration: 'none',
          transition: 'all 0.3s'
        }}>
          ← Back to Dashboard
        </a>
      </div>

      <div style={{ padding: '30px 40px', maxWidth: 1400, margin: '0 auto' }}>
        <h2 style={{ 
          margin: '0 0 25px 0',
          fontSize: 24,
          fontWeight: 600,
          color: '#ffffff'
        }}>Database Tables Verification</h2>
      
        {loading ? (
          <div style={{ 
            marginBottom: 20,
            padding: 20,
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderRadius: 12,
            border: '1px solid rgba(255, 255, 255, 0.1)',
            textAlign: 'center'
          }}>
            <p style={{ margin: 0, color: '#a0a0a0' }}>Loading tables from database...</p>
          </div>
        ) : (
          <div style={{ 
            marginBottom: 25,
            padding: 20,
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderRadius: 12,
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <p style={{ margin: '0 0 15px 0', fontSize: 16, color: '#e0e0e0' }}>
              <strong style={{ color: '#ff9a56' }}>Total tables in database:</strong> {tables.length}
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button 
                onClick={testAllTables} 
                disabled={testing || tables.length === 0}
                style={{ 
                  padding: '12px 24px', 
                  fontSize: 15,
                  fontWeight: 600,
                  cursor: (testing || tables.length === 0) ? 'not-allowed' : 'pointer',
                  background: (testing || tables.length === 0) ? 'rgba(255, 255, 255, 0.1)' : 'linear-gradient(135deg, #ff9a56 0%, #ff6b9d 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: 8,
                  boxShadow: (testing || tables.length === 0) ? 'none' : '0 4px 15px rgba(255, 154, 86, 0.3)',
                  transition: 'all 0.3s'
                }}
              >
                {testing ? '⏳ Testing...' : '🧪 Test All Tables'}
              </button>
              <button 
                onClick={fetchTables}
                style={{ 
                  padding: '12px 24px', 
                  fontSize: 15,
                  fontWeight: 500,
                  cursor: 'pointer',
                  backgroundColor: 'rgba(255, 154, 86, 0.2)',
                  border: '1px solid #ff9a56',
                  color: '#ff9a56',
                  borderRadius: 8,
                  transition: 'all 0.3s'
                }}
              >
                🔄 Reload Tables
              </button>
            </div>
          </div>
        )}

        {summary && (
          <div style={{ 
            marginBottom: 25, 
            padding: 20, 
            backgroundColor: summary.failed === 0 ? 'rgba(76, 175, 80, 0.15)' : 'rgba(255, 107, 157, 0.15)',
            border: `1px solid ${summary.failed === 0 ? 'rgba(76, 175, 80, 0.5)' : 'rgba(255, 107, 157, 0.5)'}`,
            borderRadius: 12
          }}>
            <h3 style={{ 
              margin: '0 0 15px 0',
              fontSize: 20,
              fontWeight: 600,
              color: summary.failed === 0 ? '#4caf50' : '#ff6b9d'
            }}>📊 Summary</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 15 }}>
              <div style={{ padding: 15, backgroundColor: 'rgba(76, 175, 80, 0.2)', borderRadius: 8 }}>
                <p style={{ margin: 0, fontSize: 13, color: '#a0ffa0' }}>Accessible</p>
                <p style={{ margin: '5px 0 0 0', fontSize: 28, fontWeight: 600, color: '#4caf50' }}>{summary.accessible}</p>
              </div>
              <div style={{ padding: 15, backgroundColor: 'rgba(255, 107, 157, 0.2)', borderRadius: 8 }}>
                <p style={{ margin: 0, fontSize: 13, color: '#ffa0c0' }}>Failed</p>
                <p style={{ margin: '5px 0 0 0', fontSize: 28, fontWeight: 600, color: '#ff6b9d' }}>{summary.failed}</p>
              </div>
              <div style={{ padding: 15, backgroundColor: 'rgba(255, 154, 86, 0.2)', borderRadius: 8 }}>
                <p style={{ margin: 0, fontSize: 13, color: '#ffc896' }}>Total</p>
                <p style={{ margin: '5px 0 0 0', fontSize: 28, fontWeight: 600, color: '#ff9a56' }}>{summary.total}</p>
              </div>
            </div>
            
            {summary.failed === 0 ? (
              <p style={{ margin: '15px 0 0 0', fontSize: 16, fontWeight: 600, color: '#4caf50' }}>
                🎉 All tables are accessible!
              </p>
            ) : (
              <p style={{ margin: '15px 0 0 0', fontSize: 16, fontWeight: 600, color: '#ff6b9d' }}>
                ⚠️ Some tables have permission issues. Check the results below.
              </p>
            )}
          </div>
        )}

        {testing && (
          <div style={{ 
            marginBottom: 25,
            padding: 20,
            backgroundColor: 'rgba(255, 154, 86, 0.1)',
            borderRadius: 12,
            border: '1px solid rgba(255, 154, 86, 0.3)'
          }}>
            <p style={{ margin: '0 0 10px 0', color: '#e0e0e0', fontSize: 15 }}>
              Testing tables... <strong style={{ color: '#ff9a56' }}>{results.length} / {tables.length}</strong>
            </p>
            <div style={{ 
              width: '100%',
              height: 8,
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              borderRadius: 4,
              overflow: 'hidden'
            }}>
              <div style={{
                width: `${(results.length / tables.length) * 100}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #ff9a56 0%, #ff6b9d 100%)',
                transition: 'width 0.3s ease'
              }} />
            </div>
          </div>
        )}

        {results.length > 0 && (
          <div>
            <h2 style={{ 
              margin: '0 0 20px 0',
              fontSize: 22,
              fontWeight: 600,
              color: '#ffffff'
            }}>📋 Test Results</h2>
            <div style={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              borderRadius: 12,
              border: '1px solid rgba(255, 255, 255, 0.1)',
              overflow: 'hidden'
            }}>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 800 }}>
                  <thead>
                    <tr style={{ backgroundColor: 'rgba(255, 154, 86, 0.1)' }}>
                      <th style={{ 
                        padding: '12px 15px',
                        textAlign: 'left',
                        fontSize: 13,
                        fontWeight: 600,
                        color: '#ff9a56',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                      }}>#</th>
                      <th style={{ 
                        padding: '12px 15px',
                        textAlign: 'left',
                        fontSize: 13,
                        fontWeight: 600,
                        color: '#ff9a56',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                      }}>Table Name</th>
                      <th style={{ 
                        padding: '12px 15px',
                        textAlign: 'left',
                        fontSize: 13,
                        fontWeight: 600,
                        color: '#ff9a56',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                      }}>Status</th>
                      <th style={{ 
                        padding: '12px 15px',
                        textAlign: 'left',
                        fontSize: 13,
                        fontWeight: 600,
                        color: '#ff9a56',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                      }}>Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((result, idx) => (
                      <tr key={idx} style={{ 
                        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                        backgroundColor: result.status === 'success' ? 'rgba(76, 175, 80, 0.05)' : 'rgba(255, 107, 157, 0.05)'
                      }}>
                        <td style={{ 
                          padding: '12px 15px',
                          fontSize: 13,
                          color: '#a0a0a0'
                        }}>{idx + 1}</td>
                        <td style={{ 
                          padding: '12px 15px',
                          fontFamily: 'monospace',
                          fontSize: 13,
                          color: '#e0e0e0'
                        }}>
                          {result.table}
                        </td>
                        <td style={{ 
                          padding: '12px 15px',
                          fontSize: 13,
                          color: result.status === 'success' ? '#4caf50' : '#ff6b9d',
                          fontWeight: 500
                        }}>
                          {result.message}
                        </td>
                        <td style={{ 
                          padding: '12px 15px',
                          fontSize: 12,
                          color: '#a0a0a0'
                        }}>
                          {result.details || '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        <div style={{ 
          marginTop: 30,
          padding: 20,
          backgroundColor: 'rgba(255, 193, 7, 0.1)',
          border: '1px solid rgba(255, 193, 7, 0.3)',
          borderRadius: 12
        }}>
          <h3 style={{ 
            margin: '0 0 15px 0',
            fontSize: 18,
            fontWeight: 600,
            color: '#ffc107'
          }}>💡 How to fix permission errors:</h3>
          <p style={{ margin: '0 0 15px 0', color: '#e0e0e0', fontSize: 14 }}>
            If tables show permission errors, run this SQL in your Supabase SQL Editor:
          </p>
          <pre style={{ 
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            padding: 15,
            borderRadius: 8,
            overflow: 'auto',
            fontSize: 12,
            color: '#a0ffa0',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
{`-- Grant permissions to service_role
GRANT USAGE ON SCHEMA public TO service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO service_role;

-- Disable RLS on all tables (if using service role)
DO $$
DECLARE
  r RECORD;
BEGIN
  FOR r IN SELECT tablename FROM pg_tables WHERE schemaname = 'public'
  LOOP
    EXECUTE 'ALTER TABLE ' || quote_ident(r.tablename) || ' DISABLE ROW LEVEL SECURITY';
  END LOOP;
END $$;`}
          </pre>
        </div>
      </div>
    </div>
  );
}
