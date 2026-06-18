import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { studentAPI } from '../services/api';
import Toast from './Toast';

export default function StudentForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);

    const [form, setForm] = useState({ id: '', name: '', age: '' });
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(isEdit);
    const [toast, setToast] = useState(null);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (!isEdit) return;
        studentAPI.getById(id)
            .then(data => setForm({ id: data.id, name: data.name, age: data.age }))
            .catch(() => showToast('Could not load student', 'error'))
            .finally(() => setFetching(false));
    }, [id, isEdit]);

    function showToast(message, type = 'success') { setToast({ message, type }); }

    function validate() {
        const e = {};
        if (!form.id && !isEdit) e.id = 'ID is required';
        if (!form.name.trim()) e.name = 'Name is required';
        if (!form.age || isNaN(form.age) || Number(form.age) < 1) e.age = 'Valid age required';
        setErrors(e);
        return Object.keys(e).length === 0;
    }

    async function handleSubmit(ev) {
        ev.preventDefault();
        if (!validate()) return;
        setLoading(true);
        try {
            const payload = { id: Number(form.id), name: form.name.trim(), age: Number(form.age) };
            if (isEdit) {
                await studentAPI.update(payload);
                showToast('Student updated successfully!');
            } else {
                await studentAPI.add(payload);
                showToast('Student added successfully!');
                setForm({ id: '', name: '', age: '' });
            }
            setTimeout(() => navigate('/students'), 1400);
        } catch (err) {
            showToast(err?.response?.data?.message || 'Something went wrong', 'error');
        } finally {
            setLoading(false);
        }
    }

    if (fetching) return <div style={{ padding: 80, textAlign: 'center' }}><div className="spinner" /></div>;

    return (
        <div style={{ maxWidth: 520, margin: '0 auto' }}>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            {/* Page header */}
            <div style={{ marginBottom: 28 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                    <button className="btn-ghost" style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                        onClick={() => navigate(-1)}>← Back</button>
                </div>
                <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>
                    {isEdit ? '✎ Edit Student' : '＋ Add New Student'}
                </h1>
                <p style={{ margin: '6px 0 0', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    {isEdit ? `Editing record for student ID #${id}` : 'Fill in the details to create a new student record.'}
                </p>
            </div>

            <div className="glass-card" style={{ padding: 32 }}>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                    {/* ID */}
                    {!isEdit && (
                        <div>
                            <label style={labelStyle}>Student ID</label>
                            <input
                                className="input-field"
                                type="number"
                                placeholder="e.g. 101"
                                value={form.id}
                                onChange={e => setForm(f => ({ ...f, id: e.target.value }))}
                            />
                            {errors.id && <p style={errStyle}>{errors.id}</p>}
                        </div>
                    )}

                    {/* Name */}
                    <div>
                        <label style={labelStyle}>Full Name</label>
                        <input
                            className="input-field"
                            type="text"
                            placeholder="e.g. Rahul Sharma"
                            value={form.name}
                            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        />
                        {errors.name && <p style={errStyle}>{errors.name}</p>}
                    </div>

                    {/* Age */}
                    <div>
                        <label style={labelStyle}>Age</label>
                        <input
                            className="input-field"
                            type="number"
                            placeholder="e.g. 20"
                            value={form.age}
                            onChange={e => setForm(f => ({ ...f, age: e.target.value }))}
                        />
                        {errors.age && <p style={errStyle}>{errors.age}</p>}
                    </div>

                    {/* Preview card */}
                    {(form.name || form.age) && (
                        <div style={{
                            background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.2)',
                            borderRadius: 12, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 14
                        }}>
                            <div className="avatar">{form.name?.charAt(0).toUpperCase() || '?'}</div>
                            <div>
                                <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{form.name || '—'}</div>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', marginTop: 2 }}>
                                    Age: {form.age || '—'}
                                    {!isEdit && form.id && <>&nbsp;&bull;&nbsp;ID: #{form.id}</>}
                                </div>
                            </div>
                            <span className="badge badge-purple" style={{ marginLeft: 'auto' }}>Preview</span>
                        </div>
                    )}

                    {/* Submit */}
                    <div style={{ display: 'flex', gap: 12, paddingTop: 4 }}>
                        <button type="button" className="btn-ghost" style={{ flex: 1, justifyContent: 'center' }}
                            onClick={() => navigate(-1)}>Cancel</button>
                        <button type="submit" className="btn-primary" style={{ flex: 2, justifyContent: 'center' }} disabled={loading}>
                            {loading ? 'Saving…' : isEdit ? '✓ Update Student' : '＋ Add Student'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

const labelStyle = {
    display: 'block', marginBottom: 7,
    fontSize: '0.8rem', fontWeight: 600,
    color: 'var(--text-secondary)', letterSpacing: '0.02em'
};
const errStyle = { margin: '6px 0 0', fontSize: '0.78rem', color: '#f87171' };
