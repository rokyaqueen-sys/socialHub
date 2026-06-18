import { useState, useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import HomePage from './components/HomePage';
import './styles/main.scss';
import './index.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [user, setUser] = useState(null);

  // Check for existing session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('socialhub_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentPage('home');
    }
  }, []);

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    localStorage.setItem('socialhub_user', JSON.stringify(loggedInUser));
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('socialhub_user');
    setCurrentPage('login');
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  // Render the appropriate page
  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return (
          <Login
            onLogin={handleLogin}
            onNavigate={handleNavigate}
          />
        );
      case 'register':
        return (
          <Register
            onLogin={handleLogin}
            onNavigate={handleNavigate}
          />
        );
      case 'home':
        return user ? (
          <HomePage user={user} onLogout={handleLogout} />
        ) : (
          <Login onLogin={handleLogin} onNavigate={handleNavigate} />
        );
      default:
        return (
          <Login onLogin={handleLogin} onNavigate={handleNavigate} />
        );
    }
  };

  return (
    <div className="app">
      {renderPage()}
    </div>
  );
}
