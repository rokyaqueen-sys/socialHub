import { useState } from 'react';

const API_URL = '/api';

export default function Register({ onLogin, onNavigate }) {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    bio: '',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password,
          name: formData.name,
          bio: formData.bio,
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Registration successful - login the user
        onLogin(data.user);
      } else {
        setError(data.error || 'Failed to create account');
      }
    } catch (err) {
      console.error('Register error:', err);
      setError('Failed to connect to server. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="8.5" cy="7" r="4" />
            <line x1="20" y1="8" x2="20" y2="14" />
            <line x1="23" y1="11" x2="17" y2="11" />
          </svg>
        </div>
        
        <h1 className="auth-title">Create Account</h1>
        <p className="auth-subtitle">Join SocialHub today!</p>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              aria-label="Full name"
            />
          </div>
          
          <div className="input-group">
            <label htmlFor="username">Username *</label>
            <input
              type="text"
              id="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Choose a username"
              aria-label="Username"
            />
          </div>
          
          <div className="input-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              aria-label="Email"
            />
          </div>
          
          <div className="input-group">
            <label htmlFor="password">Password *</label>
            <input
              type="password"
              id="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password (min 6 characters)"
              aria-label="Password"
            />
          </div>
          
          <div className="input-group">
            <label htmlFor="confirmPassword">Confirm Password *</label>
            <input
              type="password"
              id="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              aria-label="Confirm password"
            />
          </div>
          
          <div className="input-group">
            <label htmlFor="bio">Bio</label>
            <input
              type="text"
              id="bio"
              value={formData.bio}
              onChange={handleChange}
              placeholder="Tell us about yourself (optional)"
              aria-label="Bio"
            />
          </div>
          
          {error && (
            <div className="error-message" style={{ color: '#ef4444', marginBottom: '16px', fontSize: '14px' }} role="alert">
              {error}
            </div>
          )}
          
          <button 
            type="submit" 
            className="btn btn-primary"
            style={{ width: '100%', marginBottom: '16px' }}
            disabled={isLoading}
            aria-busy={isLoading}
          >
            {isLoading ? 'Creating Account...' : 'Register'}
          </button>
          
          <p style={{ color: '#64748b', fontSize: '14px' }}>
            Already have an account?{' '}
            <span 
              className="auth-link"
              onClick={() => onNavigate('login')}
              role="button"
              tabIndex={0}
              aria-label="Go to login page"
            >
              Login here
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}
