import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/api';
import { useAuth } from './AuthContext';

const QuizContext = createContext();

export function QuizProvider({ children }) {
  const [questions, setQuestions] = useState([]);
  const [quizResults, setQuizResults] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchQuestions();
      if (user.role === 'participant') {
        fetchResults();
      }
    } else {
      setQuestions([]);
      setQuizResults([]);
    }
  }, [user]);

  const fetchQuestions = async () => {
    try {
      const response = await api.get('/questions');
      setQuestions(response.data);
    } catch (error) {
      console.error('Error fetching questions:', error);
    }
  };

  const fetchResults = async () => {
    try {
      const response = await api.get('/questions/results');
      setQuizResults(response.data);
    } catch (error) {
      console.error('Error fetching results:', error);
    }
  };

  const addQuestion = async (question) => {
    try {
      await api.post('/questions', question);
      fetchQuestions();
    } catch (error) {
      console.error('Error adding question:', error);
    }
  };

  const editQuestion = async (id, updatedQuestion) => {
    try {
      await api.put(`/questions/${id}`, updatedQuestion);
      fetchQuestions();
    } catch (error) {
      console.error('Error updating question:', error);
    }
  };

  const deleteQuestion = async (id) => {
    try {
      await api.delete(`/questions/${id}`);
      fetchQuestions();
    } catch (error) {
      console.error('Error deleting question:', error);
    }
  };

  const saveResult = async (score, total) => {
    try {
      await api.post('/questions/results', { score, total });
      fetchResults();
    } catch (error) {
      console.error('Error saving result:', error);
    }
  };

  return (
    <QuizContext.Provider value={{
      questions,
      userRole: user?.role,
      addQuestion,
      editQuestion,
      deleteQuestion,
      quizResults,
      saveResult
    }}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  return useContext(QuizContext);
}
