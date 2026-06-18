export default function LeftBar({ user }) {
  const menuItems = [
    { icon: '🏠', label: 'Home', active: true, badge: null },
    { icon: '👥', label: 'Friends', active: false, badge: null },
    { icon: '📺', label: 'Watch', active: false, badge: null },
    { icon: '🏪', label: 'Marketplace', active: false, badge: null },
    { icon: '📊', label: 'Memory Lane', active: false, badge: null },
  ];

  const shortcuts = [
    { icon: '📰', label: 'News Feed' },
    { icon: '🔔', label: 'Notifications', badge: 3 },
    { icon: '💬', label: 'Messages', badge: 5 },
    { icon: '📅', label: 'Events' },
    { icon: '👤', label: 'Profile' },
    { icon: '⚙️', label: 'Settings' },
  ];

  return (
    <aside className="sidebar">
      {/* User Quick Profile */}
      <div className="sidebar-card" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px' }}>
        <img 
          src={user?.avatar || 'https://i.pravatar.cc/150?img=1'} 
          alt={user?.name || 'User'}
          style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
        />
        <div style={{ flex: 1 }}>
          <p style={{ fontWeight: 600, color: '#1e293b' }}>{user?.name || 'Guest'}</p>
          <p style={{ fontSize: '12px', color: '#64748b' }}>{user?.username || '@guest'}</p>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="sidebar-card">
        <h3 className="sidebar-title">Menu</h3>
        {menuItems.map((item, index) => (
          <div
            key={index}
            className="sidebar-item"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px',
              borderRadius: '12px',
              cursor: 'pointer',
              background: item.active ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'transparent',
              color: item.active ? 'white' : '#1e293b',
              marginBottom: '4px',
            }}
            role="button"
            tabIndex={0}
          >
            <span style={{ fontSize: '20px' }}>{item.icon}</span>
            <span style={{ flex: 1, fontWeight: 500 }}>{item.label}</span>
            {item.badge && (
              <span className="sidebar-item-badge">{item.badge}</span>
            )}
          </div>
        ))}
      </div>

      {/* Shortcuts */}
      <div className="sidebar-card">
        <h3 className="sidebar-title">Shortcuts</h3>
        {shortcuts.map((item, index) => (
          <div
            key={index}
            className="sidebar-item"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '10px 12px',
              borderRadius: '10px',
              cursor: 'pointer',
              marginBottom: '4px',
            }}
            role="button"
            tabIndex={0}
          >
            <span style={{ fontSize: '18px' }}>{item.icon}</span>
            <span style={{ flex: 1, fontWeight: 500, fontSize: '14px' }}>{item.label}</span>
            {item.badge && (
              <span className="sidebar-item-badge">{item.badge}</span>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{ padding: '16px', fontSize: '12px', color: '#94a3b8' }}>
        <p>Privacy · Terms · Advertising · Ad Choices</p>
        <p style={{ marginTop: '8px' }}>© 2024 SocialHub</p>
      </div>
    </aside>
  );
}
