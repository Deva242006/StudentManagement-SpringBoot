import React, { useState } from 'react';

/**
 * Shows the student's uploaded photo if available,
 * otherwise falls back to a coloured initial avatar.
 */
export default function StudentAvatar({ student, size = 42, radius = 12 }) {
    const [imgError, setImgError] = useState(false);
    const hasPhoto = student?.imageName && !imgError;

    const style = {
        width: size, height: size, borderRadius: radius,
        flexShrink: 0, overflow: 'hidden',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
    };

    if (hasPhoto) {
        return (
            <div style={style}>
                <img
                    src={`/Student/${student.id}/image`}
                    alt={student.name}
                    onError={() => setImgError(true)}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
            </div>
        );
    }

    return (
        <div className="avatar" style={{ width: size, height: size, borderRadius: radius }}>
            {student?.name?.charAt(0).toUpperCase() || '?'}
        </div>
    );
}
