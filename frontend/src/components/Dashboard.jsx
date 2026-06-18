import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { studentAPI } from '../services/api';
import StudentAvatar from './StudentAvatar';

export default function Dashboard() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        studentAPI.getAll()
            .then(data => setStudents(Array.isArray(data) ? data : []))
            .catch(() => setStudents([]))
            .finally(() => setLoading(false));
    }, []);

    const avgAge = students.length
        ? Math.round(students.reduce((s, st) => s + st.age, 0) / students.length)
        : 0;

    const stats = [
        { icon: '👥', label: 'Total Students', value: students.length, color: '#7c3aed', bg: 'rgba(124,58,237,0.14)' },
        { icon: '🎂', label: 'Average Age', value: avgAge, color: '#3b82f6', bg: 'rgba(59,130,246,0.14)' },
        { icon: '✅', label: 'Active Records', value: students.length, color: '#10b981', bg: 'rgba(16,185,129,0.14)' },
        { icon: '📊', label: 'API Status', value: 'Online', color: '#f59e0b', bg: 'rgba(245,158,11,0.14)' },
    ];

    return (
        <div>
            {/* Header */}
            <div style={{ marginBottom: 32 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
                    <div>
                        <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                            Welcome back, <span style={{ color: '#a78bfa' }}>Admin</span> 👋
                        </h1>
                        <p style={{ margin: '6px 0 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            Here's what's happening in StudyBase today.
                        </p>
                    </div>
                    <Link to="/add" className="btn-primary" style={{ textDecoration: 'none' }}>
                        <span style={{ fontSize: '1rem' }}>＋</span> Add Student
                    </Link>
                </div>
            </div>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 32 }}>
                {stats.map(s => (
                    <div className="stat-card" key={s.label}>
                        <div className="stat-icon" style={{ background: s.bg, color: s.color }}>
                            {s.icon}
                        </div>
                        <div>
                            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>{s.value}</div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 4, fontWeight: 500 }}>{s.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent students table */}
            <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>Recent Students</h2>
                        <p style={{ margin: '4px 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Latest 5 records</p>
                    </div>
                    <Link to="/students" className="btn-ghost" style={{ textDecoration: 'none', fontSize: '0.8rem', padding: '8px 14px' }}>
                        View all →
                    </Link>
                </div>

                {loading ? (
                    <div style={{ padding: 48 }}><div className="spinner" /></div>
                ) : students.length === 0 ? (
                    <div className="empty-state">
                        <div className="icon">🎓</div>
                        <p style={{ color: 'var(--text-secondary)' }}>No students yet.</p>
                        <Link to="/add" className="btn-primary" style={{ textDecoration: 'none', marginTop: 8, display: 'inline-flex' }}>Add First Student</Link>
                    </div>
                ) : (
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Student</th>
                                <th>ID</th>
                                <th>Age</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.slice(0, 5).map(st => (
                                <tr key={st.id}>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                            <StudentAvatar student={st} size={42} radius={12} />
                                            <span style={{ fontWeight: 600 }}>{st.name}</span>
                                        </div>
                                    </td>
                                    <td><span className="badge badge-purple">#{st.id}</span></td>
                                    <td><span className="age-chip">{st.age} yrs</span></td>
                                    <td>
                                        <Link to={`/edit/${st.id}`} className="btn-edit" style={{ textDecoration: 'none', fontSize: '0.78rem' }}>
                                            Edit
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Quick actions */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginTop: 20 }}>
                {[
                    { to: '/add', icon: '＋', label: 'Add New Student', desc: 'Create a record', color: '#7c3aed' },
                    { to: '/search', icon: '⌕', label: 'Search Students', desc: 'Find by name', color: '#3b82f6' },
                    { to: '/upload', icon: '🖼', label: 'Upload Photo', desc: 'Attach student photo', color: '#10b981' },
                    { to: '/students', icon: '⊞', label: 'Browse All', desc: 'Paginated view', color: '#f59e0b' },
                ].map(q => (
                    <Link key={q.to} to={q.to} style={{ textDecoration: 'none' }}>
                        <div className="glass-card" style={{ padding: '20px', cursor: 'pointer' }}>
                            <div style={{
                                width: 40, height: 40, borderRadius: 10,
                                background: `${q.color}20`, color: q.color,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '1.1rem', marginBottom: 12
                            }}>{q.icon}</div>
                            <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 4 }}>{q.label}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{q.desc}</div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
