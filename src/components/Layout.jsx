import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="glass-panel" style={{ margin: '1rem', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: 'bold', textDecoration: 'none' }}>OnlineQuiz</Link>
        <nav style={{ display: 'flex', gap: '1rem' }}>
          {user && user.role === 'admin' && (
            <Link to="/admin" style={{ color: location.pathname === '/admin' ? 'var(--accent-primary)' : 'white', textDecoration: 'none' }}>Dashboard</Link>
          )}
          {user ? (
            <button onClick={handleLogout} style={{ background: 'none', color: 'var(--text-secondary)', fontSize: '0.9rem', border: 'none', cursor: 'pointer' }}>
              Exit {user.role === 'admin' ? 'Admin' : 'Quiz'}
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
              <Link to="/signup" style={{ color: 'var(--accent-primary)', textDecoration: 'none' }}>Sign Up</Link>
            </div>
          )}
        </nav>
      </header>
      <main className="container" style={{ flex: 1, position: 'relative' }}>
        {children}
      </main>
    </div>
  );
};

export default Layout;
