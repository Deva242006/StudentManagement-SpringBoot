import React, { useState, useRef } from 'react';
import { studentAPI } from '../services/api';
import Toast from './Toast';

export default function UploadPhoto() {
    const [studentId, setStudentId] = useState('');
    const [studentData, setStudentData] = useState(null);
    const [finding, setFinding] = useState(false);
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [dragging, setDragging] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [toast, setToast] = useState(null);
    const inputRef = useRef();

    function showToast(message, type = 'success') { setToast({ message, type }); }

    async function findStudent() {
        if (!studentId) return;
        setFinding(true);
        try {
            const data = await studentAPI.getById(studentId);
            setStudentData(data);
        } catch {
            showToast('Student not found', 'error');
            setStudentData(null);
        } finally {
            setFinding(false);
        }
    }

    function handleFile(f) {
        if (!f) return;
        setFile(f);
        const reader = new FileReader();
        reader.onload = e => setPreview(e.target.result);
        reader.readAsDataURL(f);
    }

    function onDrop(e) {
        e.preventDefault();
        setDragging(false);
        handleFile(e.dataTransfer.files[0]);
    }

    async function handleUpload() {
        if (!studentData || !file) return;
        setUploading(true);
        try {
            await studentAPI.uploadImage(studentData, file);
            showToast('Photo uploaded successfully! 🎉');
            setFile(null);
            setPreview(null);
        } catch (err) {
            showToast('Upload failed: ' + (err?.response?.data || 'Server error'), 'error');
        } finally {
            setUploading(false);
        }
    }

    return (
        <div>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            <div style={{ marginBottom: 28 }}>
                <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>🖼 Upload Student Photo</h1>
                <p style={{ margin: '6px 0 0', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    Attach a profile photo to an existing student record.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, alignItems: 'start' }}>
                {/* Left: find student */}
                <div className="glass-card" style={{ padding: 28 }}>
                    <p style={{ margin: '0 0 16px', fontWeight: 700, fontSize: '0.95rem' }}>Step 1 — Find Student</p>
                    <label style={labelStyle}>Student ID</label>
                    <div style={{ display: 'flex', gap: 10 }}>
                        <input
                            className="input-field"
                            type="number"
                            placeholder="e.g. 101"
                            value={studentId}
                            onChange={e => { setStudentId(e.target.value); setStudentData(null); }}
                            style={{ flex: 1 }}
                        />
                        <button className="btn-primary" onClick={findStudent} disabled={finding || !studentId}>
                            {finding ? '…' : 'Find'}
                        </button>
                    </div>

                    {studentData && (
                        <div style={{
                            marginTop: 20, background: 'rgba(16,185,129,0.08)',
                            border: '1px solid rgba(16,185,129,0.25)', borderRadius: 12, padding: '16px 18px',
                            display: 'flex', alignItems: 'center', gap: 14
                        }}>
                            <div className="avatar">{studentData.name?.charAt(0).toUpperCase()}</div>
                            <div>
                                <div style={{ fontWeight: 700 }}>{studentData.name}</div>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', marginTop: 2 }}>
                                    ID #{studentData.id} &bull; Age {studentData.age}
                                </div>
                            </div>
                            <span className="badge badge-green" style={{ marginLeft: 'auto' }}>Found</span>
                        </div>
                    )}
                </div>

                {/* Right: file drop */}
                <div className="glass-card" style={{ padding: 28 }}>
                    <p style={{ margin: '0 0 16px', fontWeight: 700, fontSize: '0.95rem' }}>Step 2 — Choose Photo</p>

                    <div
                        className={`upload-zone ${dragging ? 'drag-over' : ''}`}
                        onDragOver={e => { e.preventDefault(); setDragging(true); }}
                        onDragLeave={() => setDragging(false)}
                        onDrop={onDrop}
                        onClick={() => inputRef.current?.click()}
                    >
                        <input ref={inputRef} type="file" accept="image/*" style={{ display: 'none' }}
                            onChange={e => handleFile(e.target.files[0])} />

                        {preview ? (
                            <div>
                                <img src={preview} alt="preview" className="photo-preview" style={{ width: 100, height: 100, borderRadius: 14 }} />
                                <p style={{ margin: '12px 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                    {file?.name} ({(file?.size / 1024).toFixed(1)} KB)
                                </p>
                                <p style={{ margin: '4px 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Click to change</p>
                            </div>
                        ) : (
                            <div>
                                <div style={{ fontSize: 36, marginBottom: 10 }}>📷</div>
                                <p style={{ margin: 0, fontWeight: 600, fontSize: '0.88rem' }}>
                                    {dragging ? 'Drop it here!' : 'Drag & drop or click to select'}
                                </p>
                                <p style={{ margin: '6px 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                    JPG, PNG, WEBP — max 10 MB
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Upload button */}
            <div style={{ marginTop: 24, display: 'flex', justifyContent: 'flex-end' }}>
                <button
                    className="btn-primary"
                    onClick={handleUpload}
                    disabled={!studentData || !file || uploading}
                    style={{ padding: '13px 32px', fontSize: '0.95rem', gap: 10 }}
                >
                    {uploading ? '⏳ Uploading…' : '⬆ Upload Photo'}
                </button>
            </div>

            {(!studentData || !file) && (
                <p style={{ textAlign: 'right', color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: 8 }}>
                    {!studentData && !file ? 'Find a student and select a file to continue.'
                        : !studentData ? 'Find a student first.'
                            : 'Select a photo to continue.'}
                </p>
            )}
        </div>
    );
}

const labelStyle = {
    display: 'block', marginBottom: 8,
    fontSize: '0.8rem', fontWeight: 600,
    color: 'var(--text-secondary)', letterSpacing: '0.02em'
};
