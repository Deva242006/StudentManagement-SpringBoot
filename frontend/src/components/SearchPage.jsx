import React, { useState } from 'react';
import { studentAPI } from '../services/api';
import Toast from './Toast';

export default function SearchPage() {
    const [query, setQuery] = useState('');
    const [mode, setMode] = useState('exact'); // 'exact' | 'keyword'
    const [results, setResults] = useState([]);
    const [searched, setSearched] = useState(false);
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState(null);

    async function handleSearch(e) {
        e.preventDefault();
        if (!query.trim()) return;
        setLoading(true);
        setSearched(false);
        try {
            const data = mode === 'exact'
                ? await studentAPI.searchByName(query.trim())
                : await studentAPI.searchByKeyword(query.trim());
            setResults(Array.isArray(data) ? data : []);
            setSearched(true);
        } catch {
            setToast({ message: 'Search failed. Is the backend running?', type: 'error' });
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            <div style={{ marginBottom: 28 }}>
                <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>⌕ Search Students</h1>
                <p style={{ margin: '6px 0 0', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    Search by exact name or keyword match.
                </p>
            </div>

            {/* Search card */}
            <div className="glass-card" style={{ padding: 28, marginBottom: 24 }}>
                {/* Mode toggle */}
                <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
                    {[['exact', '🎯 Exact Name'], ['keyword', '🔍 Keyword']].map(([val, label]) => (
                        <button key={val}
                            onClick={() => { setMode(val); setResults([]); setSearched(false); }}
                            style={{
                                padding: '8px 18px', borderRadius: 8, border: '1px solid',
                                fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                                background: mode === val ? 'rgba(124,58,237,0.18)' : 'rgba(255,255,255,0.04)',
                                borderColor: mode === val ? 'rgba(124,58,237,0.5)' : 'var(--border)',
                                color: mode === val ? '#c4b5fd' : 'var(--text-secondary)',
                                transition: 'all 0.15s'
                            }}>
                            {label}
                        </button>
                    ))}
                </div>

                <form onSubmit={handleSearch} style={{ display: 'flex', gap: 12 }}>
                    <div className="search-wrap" style={{ flex: 1 }}>
                        <span className="search-icon" style={{ fontSize: '1.05rem' }}>⌕</span>
                        <input
                            className="input-field"
                            type="text"
                            placeholder={mode === 'exact' ? 'Enter exact student name…' : 'Enter keyword…'}
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn-primary" disabled={loading || !query.trim()}>
                        {loading ? 'Searching…' : 'Search'}
                    </button>
                </form>
            </div>

            {/* Results */}
            {loading && <div style={{ padding: 48 }}><div className="spinner" /></div>}

            {!loading && searched && (
                <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
                    <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)' }}>
                        <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                            {results.length === 0
                                ? 'No results found'
                                : `${results.length} result${results.length > 1 ? 's' : ''} found`}
                        </span>
                        {results.length > 0 && (
                            <span style={{ marginLeft: 10, color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                                for "{query}"
                            </span>
                        )}
                    </div>

                    {results.length === 0 ? (
                        <div className="empty-state">
                            <div className="icon">🔍</div>
                            <p style={{ color: 'var(--text-secondary)' }}>No students match your query.</p>
                        </div>
                    ) : (
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Student</th>
                                    <th>ID</th>
                                    <th>Age</th>
                                    <th>Photo</th>
                                </tr>
                            </thead>
                            <tbody>
                                {results.map(st => (
                                    <tr key={st.id}>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                                <div className="avatar">
                                                    {st.imageName
                                                        ? <span style={{ fontSize: '0.8rem' }}>📸</span>
                                                        : st.name?.charAt(0).toUpperCase()}
                                                </div>
                                                <span style={{ fontWeight: 600 }}>{st.name}</span>
                                            </div>
                                        </td>
                                        <td><span className="badge badge-purple">#{st.id}</span></td>
                                        <td><span className="age-chip">{st.age} yrs</span></td>
                                        <td>
                                            {st.imageName
                                                ? <span className="badge badge-green">✓ {st.imageName}</span>
                                                : <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>No photo</span>}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}
        </div>
    );
}
