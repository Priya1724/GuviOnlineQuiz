import React, { useState } from 'react';
import { useQuiz } from '../context/QuizContext';
import QuestionCard from '../components/QuestionCard';
import Button from '../components/Button';
import Input from '../components/Input';

const AdminDashboard = () => {
  const { questions, addQuestion, editQuestion, deleteQuestion } = useQuiz();
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const initialFormState = {
    text: '',
    options: ['', '', '', ''],
    correctOptionIndex: 0
  };
  const [formData, setFormData] = useState(initialFormState);
  const [showForm, setShowForm] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData({ ...formData, options: newOptions });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      editQuestion(editingId, formData);
    } else {
      addQuestion(formData);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData(initialFormState);
    setIsEditing(false);
    setEditingId(null);
    setShowForm(false);
  };

  const startEdit = (question) => {
    setFormData(question);
    setIsEditing(true);
    setEditingId(question.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '2rem' }}>Admin Dashboard</h1>
        <Button onClick={() => setShowForm(!showForm)}>{showForm ? 'Cancel' : 'Add Question'}</Button>
      </div>

      {showForm && (
        <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>{isEditing ? 'Edit Question' : 'New Question'}</h2>
          <form onSubmit={handleSubmit}>
            <Input 
              label="Question Text" 
              name="text" 
              value={formData.text} 
              onChange={handleInputChange} 
              required 
            />
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {formData.options.map((option, index) => (
                <Input 
                  key={index}
                  label={`Option ${index + 1}`} 
                  value={option} 
                  onChange={(e) => handleOptionChange(index, e.target.value)} 
                  required 
                />
              ))}
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Correct Answer</label>
              <select 
                value={formData.correctOptionIndex} 
                onChange={(e) => setFormData({ ...formData, correctOptionIndex: parseInt(e.target.value) })}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '1rem',
                  outline: 'none'
                }}
              >
                {formData.options.map((_, index) => (
                  <option key={index} value={index} style={{ background: 'var(--bg-secondary)' }}>Option {index + 1}</option>
                ))}
              </select>
            </div>

            <Button type="submit" style={{ width: '100%' }}>{isEditing ? 'Update Question' : 'Add Question'}</Button>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gap: '1rem' }}>
        {questions.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>No questions added yet.</p>
        ) : (
          questions.map(q => (
            <QuestionCard 
              key={q.id} 
              question={q} 
              isAdmin={true} 
              onEdit={startEdit} 
              onDelete={deleteQuestion} 
              showCorrectAnswer={true}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
