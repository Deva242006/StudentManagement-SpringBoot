import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { studentAPI } from '../services/api';
import Toast from './Toast';
import StudentAvatar from './StudentAvatar';

export default function StudentList() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [toast, setToast] = useState(null);
    const [deleting, setDeleting] = useState(null);
    const [confirmId, setConfirmId] = useState(null);
    const PAGE_SIZE = 6;

    const fetchPage = useCallback((p) => {
        setLoading(true);
        studentAPI.getPaginated(p, PAGE_SIZE)
            .then(data => {
                setStudents(Array.isArray(data.content) ? data.content : []);
                setTotalPages(data.totalPages || 1);
                setPage(p);
            })
            .catch(() => showToast('Failed to load students', 'error'))
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => { fetchPage(0); }, [fetchPage]);

    function showToast(message, type = 'success') {
        setToast({ message, type });
    }

    async function handleDelete(id) {
        setDeleting(id);
        try {
            await studentAPI.delete(id);
            showToast('Student deleted successfully');
            fetchPage(page);
        } catch {
            showToast('Failed to delete student', 'error');
        } finally {
            setDeleting(null);
            setConfirmId(null);
        }
    }

    return (
        <div>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            {/* Confirm Delete Modal */}
            {confirmId !== null && (
                <div className="modal-overlay" onClick={() => setConfirmId(null)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div style={{ textAlign: 'center', marginBottom: 24 }}>
                            <div style={{ fontSize: 44, marginBottom: 12 }}>🗑️</div>
                            <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700 }}>Delete Student?</h3>
                            <p style={{ margin: '8px 0 0', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                                This action cannot be undone. Student ID <strong style={{ color: '#f87171' }}>#{confirmId}</strong> will be permanently removed.
                            </p>
                        </div>
                        <div style={{ display: 'flex', gap: 12 }}>
                            <button className="btn-ghost" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setConfirmId(null)}>
                                Cancel
                            </button>
                            <button className="btn-primary" style={{ flex: 1, justifyContent: 'center', background: 'linear-gradient(135deg,#ef4444,#dc2626)', boxShadow: 'none' }}
                                onClick={() => handleDelete(confirmId)} disabled={deleting === confirmId}>
                                {deleting === confirmId ? 'Deleting…' : 'Delete'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>All Students</h1>
                    <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                        Paginated list — {PAGE_SIZE} per page
                    </p>
                </div>
                <Link to="/add" className="btn-primary" style={{ textDecoration: 'none' }}>
                    <span>＋</span> Add Student
                </Link>
            </div>

            <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
                {loading ? (
                    <div style={{ padding: 64 }}><div className="spinner" /></div>
                ) : students.length === 0 ? (
                    <div className="empty-state">
                        <div className="icon">🎓</div>
                        <p style={{ color: 'var(--text-secondary)' }}>No students on this page.</p>
                    </div>
                ) : (
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Student</th>
                                <th>ID</th>
                                <th>Age</th>
                                <th>Photo</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map(st => (
                                <tr key={st.id}>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                            <StudentAvatar student={st} size={42} radius={12} />
                                            <div>
                                                <div style={{ fontWeight: 600, marginBottom: 2 }}>{st.name}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td><span className="badge badge-purple">#{st.id}</span></td>
                                    <td><span className="age-chip">{st.age} yrs</span></td>
                                    <td>
                                        {st.imageName
                                            ? <span className="badge badge-green">✓ Has photo</span>
                                            : <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>—</span>}
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                                            <Link to={`/edit/${st.id}`} className="btn-edit" style={{ textDecoration: 'none' }}>
                                                ✎ Edit
                                            </Link>
                                            <button className="btn-danger" onClick={() => setConfirmId(st.id)}>
                                                🗑 Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Pagination */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 24 }}>
                <button className="page-btn" onClick={() => fetchPage(page - 1)} disabled={page === 0}>‹</button>
                {Array.from({ length: totalPages }, (_, i) => (
                    <button key={i} className={`page-btn ${i === page ? 'active' : ''}`} onClick={() => fetchPage(i)}>
                        {i + 1}
                    </button>
                ))}
                <button className="page-btn" onClick={() => fetchPage(page + 1)} disabled={page >= totalPages - 1}>›</button>
            </div>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.78rem', marginTop: 8 }}>
                Page {page + 1} of {totalPages}
            </p>
        </div>
    );
}
