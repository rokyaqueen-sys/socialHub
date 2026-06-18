import { useState } from 'react';

export default function CreatePost({ user, onPost }) {
  const [content, setContent] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = () => {
    if (content.trim()) {
      onPost({
        content: content.trim(),
        userId: user?.id,
        likes: 0,
        comments: 0,
        shares: 0,
        timestamp: 'Just now',
        image: null,
      });
      setContent('');
      setIsExpanded(false);
    }
  };

  return (
    <div className="create-post">
      <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
        <img
          src={user?.avatar || 'https://i.pravatar.cc/150?img=1'}
          alt={user?.name || 'User'}
          style={{ 
            width: '48px', 
            height: '48px', 
            borderRadius: '50%', 
            objectFit: 'cover',
            border: '2px solid #6366f1',
          }}
        />
        <div style={{ flex: 1 }}>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            placeholder={`What's on your mind, ${user?.name?.split(' ')[0] || 'Friend'}?`}
            style={{
              width: '100%',
              border: 'none',
              resize: 'none',
              fontSize: '15px',
              fontFamily: 'inherit',
              outline: 'none',
              minHeight: isExpanded ? '80px' : '40px',
              color: '#1e293b',
            }}
            aria-label="Create a post"
          />
        </div>
      </div>

      {isExpanded && (
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          paddingTop: '12px',
          borderTop: '1px solid #e2e8f0',
          flexWrap: 'wrap',
          gap: '8px',
        }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: '#f1f5f9',
                border: 'none',
                padding: '8px 12px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 500,
                color: '#64748b',
              }}
              aria-label="Add photo"
            >
              <span>📷</span> Photo
            </button>
            <button
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: '#f1f5f9',
                border: 'none',
                padding: '8px 12px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 500,
                color: '#64748b',
              }}
              aria-label="Add video"
            >
              <span>🎥</span> Video
            </button>
            <button
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: '#f1f5f9',
                border: 'none',
                padding: '8px 12px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 500,
                color: '#64748b',
              }}
              aria-label="Add feeling"
            >
              <span>😊</span> Feeling
            </button>
          </div>
          <button
            onClick={handleSubmit}
            disabled={!content.trim()}
            style={{
              background: content.trim() 
                ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' 
                : '#e2e8f0',
              color: 'white',
              border: 'none',
              padding: '10px 24px',
              borderRadius: '8px',
              cursor: content.trim() ? 'pointer' : 'not-allowed',
              fontWeight: 600,
              fontSize: '14px',
            }}
            aria-label="Post"
          >
            Post
          </button>
        </div>
      )}

      {!isExpanded && (
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-around',
          paddingTop: '12px',
          borderTop: '1px solid #e2e8f0',
          flexWrap: 'wrap',
          gap: '8px',
        }}>
          <button
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'transparent',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              color: '#64748b',
              fontWeight: 500,
              fontSize: '14px',
            }}
            aria-label="Add photo or video"
          >
            <span>📷</span> Photo/Video
          </button>
          <button
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'transparent',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              color: '#64748b',
              fontWeight: 500,
              fontSize: '14px',
            }}
            aria-label="Add feeling or activity"
          >
            <span>😊</span> Feeling/Activity
          </button>
        </div>
      )}
    </div>
  );
}
