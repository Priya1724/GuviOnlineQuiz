import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    if (user) {
      if (user.role === role) {
        navigate(role === 'admin' ? '/admin' : '/quiz');
      } else {
        // If logged in as different role, maybe logout or show error?
        // For simplicity, let's just go to their dashboard
        navigate(user.role === 'admin' ? '/admin' : '/quiz');
      }
    } else {
      // Not logged in, go to signup/login
      navigate('/login');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', paddingTop: '10vh' }}>
      <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '1rem', textAlign: 'center' }}>Welcome to OnlineQuiz</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.2rem' }}>
        {user ? `Welcome back, ${user.username}!` : 'Select your role to continue'}
      </p>
      
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <div className="glass-panel" style={{ padding: '2rem', width: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.5rem' }}>Admin</h2>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>Manage questions and settings</p>
          <Button onClick={() => handleRoleSelect('admin')} style={{ width: '100%' }}>
            {user && user.role === 'admin' ? 'Go to Dashboard' : 'Enter as Admin'}
          </Button>
        </div>

        <div className="glass-panel" style={{ padding: '2rem', width: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.5rem' }}>Participant</h2>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>Take the quiz and test your knowledge</p>
          <Button onClick={() => handleRoleSelect('participant')} variant="secondary" style={{ width: '100%' }}>
            {user && user.role === 'participant' ? 'Resume Quiz' : 'Start Quiz'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Home;
