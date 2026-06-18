export default function Header({ user, onLogout, onNavigate }) {
  return (
    <header className="header">
      {/* Logo */}
      <div 
        className="logo"
        onClick={() => onNavigate('home')}
        role="button"
        tabIndex={0}
        aria-label="Go to home"
      >
        <div className="logo-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="white" strokeWidth="2" fill="none"/>
            <circle cx="9" cy="7" r="4" fill="white"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke="white" strokeWidth="2" fill="none"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75" stroke="white" strokeWidth="2" fill="none"/>
          </svg>
        </div>
        <span className="logo-text">SocialHub</span>
      </div>

      {/* Search Bar */}
      <div className="search-bar">
        <span style={{ color: '#94a3b8', marginRight: '12px' }}>🔍</span>
        <input
          type="text"
          placeholder="Search SocialHub"
          style={{
            flex: 1,
            border: 'none',
            background: 'transparent',
            outline: 'none',
            fontSize: '14px',
            color: '#1e293b',
          }}
          aria-label="Search"
        />
      </div>

      {/* Navigation & User */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
        {/* Navigation Icons - Hidden on mobile */}
        <div className="nav-icons">
          <button
            title="Home"
            aria-label="Home"
          >
            🏠
          </button>
          <button
            title="Friends"
            aria-label="Friends"
          >
            👥
          </button>
          <button
            title="Watch"
            aria-label="Watch"
          >
            📺
          </button>
          <button
            title="Marketplace"
            aria-label="Marketplace"
          >
            🏪
          </button>
        </div>

        {/* Notifications */}
        <button
          className="notification-btn"
          title="Notifications"
          aria-label="Notifications"
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            border: 'none',
            background: '#f1f5f9',
            cursor: 'pointer',
            fontSize: '20px',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          🔔
          <span className="notification-badge">3</span>
        </button>

        {/* Messages */}
        <button
          className="message-btn"
          title="Messages"
          aria-label="Messages"
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            border: 'none',
            background: '#f1f5f9',
            cursor: 'pointer',
            fontSize: '20px',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          💬
          <span className="notification-badge">5</span>
        </button>

        {/* User Menu */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '8px',
          padding: '4px 8px',
          background: '#f1f5f9',
          borderRadius: '24px',
          cursor: 'pointer',
        }}>
          <img
            src={user?.avatar || 'https://i.pravatar.cc/150?img=1'}
            alt={user?.name || 'User'}
            style={{ 
              width: '32px', 
              height: '32px', 
              borderRadius: '50%', 
              objectFit: 'cover',
            }}
          />
          <span style={{ 
            fontWeight: 600, 
            color: '#1e293b',
            fontSize: '14px',
            display: 'none',
          }} className="user-name">
            {user?.name?.split(' ')[0] || 'User'}
          </span>
          <button
            onClick={onLogout}
            style={{
              background: 'linear-gradient(135deg, #ef4444, #dc2626)',
              color: 'white',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '12px',
            }}
            aria-label="Logout"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
