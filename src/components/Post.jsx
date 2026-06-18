import { useState } from 'react';

export default function Post({ post, author }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [saved, setSaved] = useState(false);

  const handleLike = () => {
    if (liked) {
      setLikeCount(likeCount - 1);
    } else {
      setLikeCount(likeCount + 1);
    }
    setLiked(!liked);
  };

  return (
    <article className="post">
      {/* Post Header */}
      <div className="post-header">
        <img
          src={author?.avatar || 'https://i.pravatar.cc/150?img=1'}
          alt={author?.name || 'User'}
          className="post-avatar"
        />
        <div className="post-info">
          <p className="post-author">{author?.name || 'Unknown User'}</p>
          <p className="post-time">{post.timestamp} · 🌍</p>
        </div>
        <button
          style={{
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
            color: '#64748b',
          }}
          aria-label="More options"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="12" r="2" />
            <circle cx="19" cy="12" r="2" />
            <circle cx="5" cy="12" r="2" />
          </svg>
        </button>
      </div>

      {/* Post Content */}
      <p className="post-content">{post.content}</p>

      {/* Post Image */}
      {post.image && (
        <img
          src={post.image}
          alt="Post content"
          className="post-image"
          loading="lazy"
        />
      )}

      {/* Post Stats */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        padding: '12px 0',
        borderBottom: '1px solid #e2e8f0',
        marginBottom: '12px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ 
            display: 'flex', 
            background: 'linear-gradient(135deg, #6366f1, #ec4899)',
            borderRadius: '50%',
            padding: '2px',
          }}>
            <div style={{ 
              background: 'white', 
              borderRadius: '50%', 
              padding: '2px',
            }}>
              <span style={{ fontSize: '10px' }}>👍</span>
            </div>
          </div>
          <span style={{ fontSize: '14px', color: '#64748b', fontWeight: 500 }}>
            {likeCount}
          </span>
        </div>
        <div style={{ display: 'flex', gap: '16px', fontSize: '14px', color: '#64748b' }}>
          <span>{post.comments} comments</span>
          <span>{post.shares} shares</span>
        </div>
      </div>

      {/* Post Actions */}
      <div className="post-actions">
        <button
          onClick={handleLike}
          className={`post-action ${liked ? 'liked' : ''}`}
          aria-label={liked ? 'Unlike' : 'Like'}
          aria-pressed={liked}
        >
          <span style={{ fontSize: '20px' }}>{liked ? '❤️' : '🤍'}</span>
          Like
        </button>
        
        <button
          className="post-action"
          aria-label="Comment"
        >
          <span style={{ fontSize: '20px' }}>💬</span>
          Comment
        </button>
        
        <button
          className="post-action"
          aria-label="Share"
        >
          <span style={{ fontSize: '20px' }}>📤</span>
          Share
        </button>
        
        <button
          onClick={() => setSaved(!saved)}
          className="post-action"
          style={{ color: saved ? '#6366f1' : '#64748b' }}
          aria-label={saved ? 'Unsave' : 'Save'}
          aria-pressed={saved}
        >
          <span style={{ fontSize: '20px' }}>{saved ? '⭐' : '☆'}</span>
          Save
        </button>
      </div>
    </article>
  );
}
