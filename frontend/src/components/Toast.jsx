import React, { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose }) {
    useEffect(() => {
        const t = setTimeout(onClose, 3200);
        return () => clearTimeout(t);
    }, [onClose]);

    const icon = type === 'success' ? '✓' : '✕';
    const color = type === 'success' ? '#10b981' : '#ef4444';

    return (
        <div className={`toast ${type}`}>
            <span style={{
                width: 28, height: 28, borderRadius: '50%', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                background: `${color}22`, color, fontWeight: 700, fontSize: '0.85rem', flexShrink: 0
            }}>{icon}</span>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-primary)', fontWeight: 500 }}>{message}</span>
            <button onClick={onClose} style={{
                marginLeft: 'auto', background: 'none', border: 'none',
                color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1rem', lineHeight: 1, padding: 0
            }}>×</button>
        </div>
    );
}
