export default function Profile({ user }) {
  if (!user) return null;

  return (
    <div className="profile">
      {/* Cover Photo */}
      <div className="profile-cover">
        <button
          style={{
            position: 'absolute',
            bottom: '12px',
            right: '12px',
            background: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '13px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          }}
          aria-label="Edit cover photo"
        >
          Edit Cover Photo
        </button>
      </div>

      {/* Profile Info */}
      <div style={{ padding: '24px' }}>
        {/* Avatar */}
        <div style={{ 
          position: 'relative',
          marginLeft: '24px',
          marginBottom: '16px',
        }}>
          <img
            src={user.avatar}
            alt={user.name}
            className="profile-avatar"
          />
          <button
            style={{
              position: 'absolute',
              bottom: '8px',
              right: '8px',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              border: '3px solid white',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '18px',
            }}
            aria-label="Change profile picture"
          >
            📷
          </button>
        </div>

        {/* Name and Bio */}
        <div style={{ marginBottom: '16px' }}>
          <h1 className="profile-name">{user.name}</h1>
          <p style={{ 
            fontSize: '14px', 
            color: '#64748b',
            marginBottom: '12px',
          }}>
            @{user.username}
          </p>
          <p style={{ 
            fontSize: '15px', 
            color: '#475569',
            lineHeight: '1.5',
            marginBottom: '16px',
          }}>
            {user.bio}
          </p>
        </div>

        {/* Stats */}
        <div className="profile-stats">
          <div className="profile-stat">
            <p className="profile-stat-value">{user.posts || 0}</p>
            <p className="profile-stat-label">Posts</p>
          </div>
          <div className="profile-stat">
            <p className="profile-stat-value">{user.followers || 0}</p>
            <p className="profile-stat-label">Followers</p>
          </div>
          <div className="profile-stat">
            <p className="profile-stat-value">{user.following || 0}</p>
            <p className="profile-stat-label">Following</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
          <button
            style={{
              flex: 1,
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: 'white',
              border: 'none',
              padding: '12px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '14px',
            }}
            aria-label="Edit profile"
          >
            Edit Profile
          </button>
          <button
            style={{
              flex: 1,
              background: 'white',
              color: '#6366f1',
              border: '2px solid #6366f1',
              padding: '12px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '14px',
            }}
            aria-label="Share profile"
          >
            Share Profile
          </button>
        </div>

        {/* Intro Section */}
        <div style={{ marginTop: '24px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', marginBottom: '16px' }}>
            Intro
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '18px' }}>📍</span>
              <div>
                <p style={{ fontSize: '14px', color: '#1e293b', fontWeight: 500 }}>
                  Lives in San Francisco, CA
                </p>
                <p style={{ fontSize: '12px', color: '#64748b' }}>From Seattle, WA</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '18px' }}>🎓</span>
              <div>
                <p style={{ fontSize: '14px', color: '#1e293b', fontWeight: 500 }}>
                  Studied Computer Science
                </p>
                <p style={{ fontSize: '12px', color: '#64748b' }}>University of Washington</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '18px' }}>💼</span>
              <div>
                <p style={{ fontSize: '14px', color: '#1e293b', fontWeight: 500 }}>
                  Works at Tech Company
                </p>
                <p style={{ fontSize: '12px', color: '#64748b' }}>Software Engineer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
