import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const NAV = [
    { to: '/', icon: '⊞', label: 'Dashboard' },
    { to: '/students', icon: '👥', label: 'All Students' },
    { to: '/add', icon: '＋', label: 'Add Student' },
    { to: '/search', icon: '⌕', label: 'Search' },
    { to: '/upload', icon: '🖼', label: 'Upload Photo' },
];

export default function Navbar() {
    const loc = useLocation();

    return (
        <aside style={{
            width: 230, minHeight: '100vh', background: 'var(--bg-secondary)',
            borderRight: '1px solid var(--border)', padding: '24px 16px',
            display: 'flex', flexDirection: 'column', gap: 4,
            position: 'fixed', top: 0, left: 0, zIndex: 100
        }}>
            {/* Brand */}
            <div style={{ padding: '6px 12px 28px' }}>
                <div style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                }}>
                    <div style={{
                        width: 38, height: 38, borderRadius: 10,
                        background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 18, boxShadow: '0 4px 16px rgba(124,58,237,0.4)'
                    }}>🎓</div>
                    <div>
                        <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: 1.2 }}>StudyBase</div>
                        <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.04em' }}>MANAGEMENT</div>
                    </div>
                </div>
            </div>

            <p className="section-label">Menu</p>

            {NAV.map(({ to, icon, label }) => (
                <NavLink
                    key={to}
                    to={to}
                    className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
                    end={to === '/'}
                >
                    <span style={{ fontSize: '1rem', width: 20, textAlign: 'center' }}>{icon}</span>
                    {label}
                </NavLink>
            ))}

            {/* Bottom */}
            <div style={{ marginTop: 'auto', padding: '16px 4px 0', borderTop: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                        width: 34, height: 34, borderRadius: 10,
                        background: 'linear-gradient(135deg, #3b82f6, #7c3aed)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 700, fontSize: '0.8rem', color: '#fff'
                    }}>A</div>
                    <div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>Admin</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Administrator</div>
                    </div>
                </div>
            </div>
        </aside>
    );
}
