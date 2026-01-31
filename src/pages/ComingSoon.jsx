function ComingSoon({ title, reason }) {
    return (
        <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
            <div className="card" style={{ maxWidth: '500px', textAlign: 'center', borderStyle: 'dashed', background: '#f8f9fa' }}>
                <h2 style={{ fontSize: '24px', fontWeight: 400, color: '#5f6368', marginBottom: '16px' }}>{title}</h2>
                <div style={{ color: '#1a73e8', fontWeight: 600, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>
                    Coming Soon
                </div>
                <p style={{ color: '#5f6368', fontSize: '14px', lineHeight: '1.6' }}>
                    This module is part of the Phase 2 roadmap. It {reason}.
                </p>
                <div style={{ marginTop: '32px', padding: '16px', background: 'white', border: '1px solid #dadce0', borderRadius: '4px', textAlign: 'left' }}>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: '#202124', marginBottom: '8px' }}>Requirements for activation:</div>
                    <ul style={{ fontSize: '12px', color: '#5f6368', paddingLeft: '16px' }}>
                        <li>Student profile integration</li>
                        <li>Curriculum schema mapping</li>
                        <li>Role-based skill depth analysis</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default ComingSoon
