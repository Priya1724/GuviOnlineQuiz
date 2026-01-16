import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../context/QuizContext';
import Button from '../components/Button';

const ResultPage = () => {
  const { quizResults } = useQuiz();
  const navigate = useNavigate();

  const lastResult = quizResults[quizResults.length - 1];

  if (!lastResult) {
    return (
      <div style={{ textAlign: 'center', paddingTop: '10vh' }}>
        <p>No results found.</p>
        <Button onClick={() => navigate('/')}>Go Home</Button>
      </div>
    );
  }

  const percentage = Math.round((lastResult.score / lastResult.total) * 100);
  let message = "Good effort!";
  if (percentage >= 80) message = "Excellent!";
  else if (percentage >= 50) message = "Well done!";

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', paddingTop: '10vh' }}>
      <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '1rem' }}>Quiz Completed!</h1>
      
      <div className="glass-panel" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', minWidth: '300px' }}>
        <div style={{ fontSize: '1.5rem', color: 'var(--text-secondary)' }}>Your Score</div>
        <div style={{ fontSize: '4rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>
          {lastResult.score} <span style={{ fontSize: '2rem', color: 'var(--text-secondary)' }}>/ {lastResult.total}</span>
        </div>
        
        <div style={{ fontSize: '1.2rem', color: '#fff' }}>{message}</div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <Button onClick={() => navigate('/quiz')}>Play Again</Button>
          <Button variant="secondary" onClick={() => navigate('/')}>Home</Button>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;
