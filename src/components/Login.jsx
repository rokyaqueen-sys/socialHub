import { useState } from 'react';

const API_URL = '/api';

export default function Login({ onLogin, onNavigate }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (data.success) {
        // Login successful - redirect to home
        onLogin(data.user);
      } else {
        // Login failed - redirect to register
        setError(data.error || 'Invalid credentials');
        onNavigate('register');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Failed to connect to server. Please try again.');
      onNavigate('register');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        </div>
        
        <h1 className="auth-title">Welcome Back</h1>
        <p className="auth-subtitle">Sign in to continue to SocialHub</p>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              autoComplete="username"
              aria-label="Username"
            />
          </div>
          
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
              aria-label="Password"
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
            {isLoading ? 'Signing in...' : 'Login'}
          </button>
          
          <p style={{ color: '#64748b', fontSize: '14px' }}>
            Don't have an account?{' '}
            <span 
              className="auth-link"
              onClick={() => onNavigate('register')}
              role="button"
              tabIndex={0}
              aria-label="Go to registration page"
            >
              Register here
            </span>
          </p>
        </form>
        
        <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid #e2e8f0' }}>
          <p style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '8px' }}>Demo Accounts:</p>
          <div style={{ fontSize: '12px', color: '#64748b' }}>
            <p>Username: johndoe | Password: password123</p>
          </div>
        </div>
      </div>
    </div>
  );
}
