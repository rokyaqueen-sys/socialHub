export default function Stories({ stories, users }) {
  const getUserById = (userId) => users.find(u => u.id === userId);

  return (
    <div className="stories" role="list" aria-label="Stories">
      {/* Add Story Card */}
      <div 
        className="story"
        role="button"
        tabIndex={0}
        aria-label="Add your story"
      >
        <div style={{ 
          position: 'relative',
          width: '68px',
          height: '68px',
        }}>
          <img
            src="https://i.pravatar.cc/150?img=1"
            alt="Your story"
            style={{ 
              width: '100%', 
              height: '100%', 
              borderRadius: '50%', 
              objectFit: 'cover',
              border: '3px solid white',
            }}
          />
          <div style={{
            position: 'absolute',
            bottom: '0',
            right: '0',
            width: '24px',
            height: '24px',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px solid white',
          }}>
            <span style={{ color: 'white', fontSize: '16px', fontWeight: 'bold' }}>+</span>
          </div>
        </div>
        <span className="story-name">Your story</span>
      </div>

      {/* Story Items */}
      {stories?.map((story) => {
        const user = getUserById(story.userId);
        return (
          <div 
            key={story.id} 
            className="story"
            role="button"
            tabIndex={0}
            aria-label={`View ${user?.name || 'user'}'s story`}
          >
            <div className="story-avatar">
              <img
                src={user?.avatar || 'https://i.pravatar.cc/150?img=1'}
                alt={user?.name || 'User'}
              />
            </div>
            <span className="story-name">
              {user?.name?.split(' ')[0] || 'User'}
            </span>
          </div>
        );
      })}
    </div>
  );
}
