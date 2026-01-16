import React from 'react';
import Button from './Button';

const QuestionCard = ({ 
  question, 
  onAnswer, 
  selectedOption, 
  onEdit, 
  onDelete, 
  isAdmin = false,
  showCorrectAnswer = false
}) => {
  return (
    <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
      <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>{question.text}</h3>
      
      <div style={{ display: 'grid', gap: '0.5rem' }}>
        {question.options.map((option, index) => {
          let backgroundColor = 'rgba(255, 255, 255, 0.05)';
          if (showCorrectAnswer) {
            if (index === question.correctOptionIndex) backgroundColor = 'rgba(0, 255, 0, 0.2)';
            else if (selectedOption === index) backgroundColor = 'rgba(255, 0, 0, 0.2)';
          } else if (selectedOption === index) {
            backgroundColor = 'rgba(0, 210, 255, 0.2)';
          }

          return (
            <div 
              key={index}
              onClick={() => !isAdmin && onAnswer && onAnswer(index)}
              style={{
                padding: '10px 15px',
                borderRadius: '8px',
                background: backgroundColor,
                border: selectedOption === index ? '1px solid var(--accent-primary)' : '1px solid transparent',
                cursor: isAdmin ? 'default' : 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {option}
            </div>
          );
        })}
      </div>

      {isAdmin && (
        <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
          <Button variant="secondary" onClick={() => onEdit(question)} style={{ fontSize: '0.8rem', padding: '8px 16px' }}>Edit</Button>
          <Button variant="danger" onClick={() => onDelete(question.id)} style={{ fontSize: '0.8rem', padding: '8px 16px' }}>Delete</Button>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;
