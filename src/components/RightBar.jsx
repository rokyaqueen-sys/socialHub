export default function RightBar({ suggestions }) {
  return (
    <aside className="sidebar">
      {/* Sponsored */}
      <div className="sidebar-card">
        <h3 className="sidebar-title">Sponsored</h3>
        <div style={{ marginBottom: '16px', cursor: 'pointer' }} role="button" tabIndex={0}>
          <div style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)', borderRadius: '12px', padding: '16px', color: 'white' }}>
            <p style={{ fontWeight: 600, marginBottom: '4px' }}>Upgrade to Premium</p>
            <p style={{ fontSize: '12px', opacity: 0.9 }}>Get exclusive features and remove ads</p>
          </div>
        </div>
        <div style={{ cursor: 'pointer' }} role="button" tabIndex={0}>
          <div style={{ background: 'linear-gradient(135deg, #f093fb, #f5576c)', borderRadius: '12px', padding: '16px', color: 'white' }}>
            <p style={{ fontWeight: 600, marginBottom: '4px' }}>Join Pro Community</p>
            <p style={{ fontSize: '12px', opacity: 0.9 }}>Connect with professionals worldwide</p>
          </div>
        </div>
      </div>

      {/* Friends You May Know */}
      <div className="sidebar-card">
        <h3 className="sidebar-title">Friends You May Know</h3>
        {suggestions?.slice(0, 4).map((suggestion) => (
          <div
            key={suggestion.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '10px 0',
              borderBottom: '1px solid #e2e8f0',
            }}
          >
            <img
              src={suggestion.avatar}
              alt={suggestion.name}
              style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
            />
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600, fontSize: '14px', color: '#1e293b' }}>{suggestion.name}</p>
              <p style={{ fontSize: '12px', color: '#64748b' }}>{suggestion.mutualFollowers} mutual friends</p>
            </div>
            <button
              style={{
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                color: 'white',
                border: 'none',
                padding: '6px 12px',
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '12px',
                cursor: 'pointer',
              }}
              role="button"
            >
              Connect
            </button>
          </div>
        ))}
        <button
          style={{
            width: '100%',
            background: 'transparent',
            border: 'none',
            color: '#6366f1',
            fontWeight: 600,
            fontSize: '14px',
            cursor: 'pointer',
            marginTop: '12px',
          }}
        >
          See All Recommendations
        </button>
      </div>

      {/* Footer Links */}
      <div style={{ padding: '16px', fontSize: '12px', color: '#94a3b8' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
          <span style={{ cursor: 'pointer' }}>Privacy</span>
          <span>·</span>
          <span style={{ cursor: 'pointer' }}>Terms</span>
          <span>·</span>
          <span style={{ cursor: 'pointer' }}>Advertising</span>
          <span>·</span>
          <span style={{ cursor: 'pointer' }}>Data Policy</span>
        </div>
        <p>© 2024 SocialHub, Inc.</p>
      </div>
    </aside>
  );
}
