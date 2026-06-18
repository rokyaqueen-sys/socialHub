import { useState, useEffect } from 'react';
import Header from './Header';
import LeftBar from './LeftBar';
import RightBar from './RightBar';
import Stories from './Stories';
import CreatePost from './CreatePost';
import Post from './Post';
import Profile from './Profile';

const API_URL = '/api';

export default function HomePage({ user, onLogout }) {
  const [posts, setPosts] = useState([]);
  const [stories, setStories] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [activeTab, setActiveTab] = useState('feed');

  useEffect(() => {
    // Fetch data from backend
    const fetchAllData = async () => {
      try {
        const [postsRes, storiesRes, suggestionsRes, usersRes] = await Promise.all([
          fetch(`${API_URL}/posts`),
          fetch(`${API_URL}/stories`),
          fetch(`${API_URL}/suggestions`),
          fetch(`${API_URL}/users`),
        ]);

        const postsData = await postsRes.json();
        const storiesData = await storiesRes.json();
        const suggestionsData = await suggestionsRes.json();
        const usersData = await usersRes.json();

        setPosts(postsData.posts || []);
        setStories(storiesData.stories || []);
        setSuggestions(suggestionsData.suggestions || []);
        setAllUsers(usersData.users || []);
      } catch (err) {
        console.error('Failed to fetch data:', err);
      }
    };

    fetchAllData();
  }, []);

  const handleCreatePost = async (newPost) => {
    try {
      const response = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newPost),
      });

      const data = await response.json();
      if (data.success) {
        setPosts([data.post, ...posts]);
      }
    } catch (err) {
      console.error('Failed to create post:', err);
    }
  };

  const getUserById = (userId) => allUsers.find(u => u.id === userId);

  return (
    <div className="app-container">
      <Header user={user} onLogout={onLogout} onNavigate={() => {}} />
      
      <main className="main-layout">
        {/* Left Sidebar - Hidden on mobile */}
        <LeftBar user={user} />

        {/* Main Content Area */}
        <div className="main-content">
          {/* Stories */}
          <Stories stories={stories} users={allUsers} />

          {/* Create Post */}
          <CreatePost user={user} onPost={handleCreatePost} />

          {/* Tab Navigation */}
          <div className="tab-nav">
            <button
              onClick={() => setActiveTab('feed')}
              style={{
                background: activeTab === 'feed' 
                  ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' 
                  : 'transparent',
                color: activeTab === 'feed' ? 'white' : '#64748b',
              }}
              aria-pressed={activeTab === 'feed'}
            >
              📰 Feed
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              style={{
                background: activeTab === 'profile' 
                  ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' 
                  : 'transparent',
                color: activeTab === 'profile' ? 'white' : '#64748b',
              }}
              aria-pressed={activeTab === 'profile'}
            >
              👤 Profile
            </button>
          </div>

          {/* Content based on active tab */}
          {activeTab === 'feed' ? (
            <div className="feed-content fade-in">
              {posts.map((post) => (
                <Post
                  key={post.id}
                  post={post}
                  author={getUserById(post.userId)}
                />
              ))}
            </div>
          ) : (
            <div className="profile-content slide-up">
              <Profile user={user} />
            </div>
          )}
        </div>

        {/* Right Sidebar - Hidden on mobile */}
        <RightBar suggestions={suggestions} />
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="bottom-nav" role="navigation" aria-label="Main navigation">
        <button
          onClick={() => setActiveTab('feed')}
          className={`bottom-nav-item ${activeTab === 'feed' ? 'active' : ''}`}
          aria-label="Home"
          aria-pressed={activeTab === 'feed'}
        >
          <span className="bottom-nav-item-icon">🏠</span>
          <span className="bottom-nav-item-label">Home</span>
        </button>
        <button
          className="bottom-nav-item"
          aria-label="Explore"
        >
          <span className="bottom-nav-item-icon">🔍</span>
          <span className="bottom-nav-item-label">Explore</span>
        </button>
        <button
          className="bottom-nav-item"
          aria-label="Create"
        >
          <span className="bottom-nav-item-icon">➕</span>
          <span className="bottom-nav-item-label">Create</span>
        </button>
        <button
          className="bottom-nav-item"
          aria-label="Messages"
        >
          <span className="bottom-nav-item-icon">💬</span>
          <span className="bottom-nav-item-label">Chat</span>
        </button>
        <button
          onClick={() => setActiveTab('profile')}
          className={`bottom-nav-item ${activeTab === 'profile' ? 'active' : ''}`}
          aria-label="Profile"
          aria-pressed={activeTab === 'profile'}
        >
          <img
            src={user?.avatar || 'https://i.pravatar.cc/150?img=1'}
            alt="Profile"
            style={{ 
              width: '24px', 
              height: '24px', 
              borderRadius: '50%',
              marginBottom: '2px',
            }}
          />
          <span className="bottom-nav-item-label">You</span>
        </button>
      </nav>

      {/* Spacer for mobile nav */}
      <div className="bottom-nav-spacer" />
    </div>
  );
}
