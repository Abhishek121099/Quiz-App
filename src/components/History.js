import React, { useState, useEffect, useCallback } from 'react';
import { getScores, getHighScores } from '../utils/storage';
import { categories } from '../data/quizData';
import './History.css';

const History = ({ onClose, onBackToHome }) => {
  const [scores, setScores] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all', 'high', or category id
  const [sortBy, setSortBy] = useState('date'); // 'date', 'score', 'category'

  const loadScores = useCallback(() => {
    try {
      let allScores = [...getScores()]; // Create a copy to avoid mutation
      
      // Apply filter
      if (filter === 'high') {
        allScores = getHighScores(50);
      } else if (filter !== 'all') {
        allScores = allScores.filter(score => score.category === filter);
      }
      
      // Apply sort (create new array to avoid mutation)
      const sortedScores = [...allScores].sort((a, b) => {
        try {
          if (sortBy === 'date') {
            return new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime();
          } else if (sortBy === 'score') {
            return (b.percentage || 0) - (a.percentage || 0);
          } else if (sortBy === 'category') {
            return (a.category || '').localeCompare(b.category || '');
          }
          return 0;
        } catch (error) {
          return 0;
        }
      });
      
      setScores(sortedScores);
    } catch (error) {
      console.error('Error loading scores:', error);
      setScores([]);
    }
  }, [filter, sortBy]);

  useEffect(() => {
    loadScores();
  }, [loadScores]);

  const getCategoryInfo = (categoryId) => {
    return categories.find(cat => cat.id === categoryId) || { name: categoryId, icon: '📚', color: '#666' };
  };

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        return 'Invalid Date';
      }
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      return 'Invalid Date';
    }
  };

  const getScoreColor = (percentage) => {
    if (percentage >= 80) return '#2ecc71';
    if (percentage >= 60) return '#f39c12';
    return '#e74c3c';
  };

  const clearHistory = () => {
    if (window.confirm('Are you sure you want to clear all history? This action cannot be undone.')) {
      localStorage.removeItem('quizScores');
      setScores([]);
    }
  };

  return (
    <div className="history-container">
      <div className="history-card">
        <div className="history-header">
          <h1 className="history-title">📊 Quiz History</h1>
          <button className="close-button" onClick={onClose}>
            ✕
          </button>
        </div>

        {scores.length === 0 ? (
          <div className="no-history">
            <div className="no-history-icon">📝</div>
            <h2>No Quiz History Yet</h2>
            <p>Complete some quizzes to see your scores here!</p>
            <button className="start-quiz-button" onClick={onBackToHome}>
              Start a Quiz
            </button>
          </div>
        ) : (
          <>
            <div className="history-controls">
              <div className="filter-group">
                <label>Filter:</label>
                <select 
                  value={filter} 
                  onChange={(e) => setFilter(e.target.value)}
                  className="filter-select"
                >
                  <option value="all">All Quizzes</option>
                  <option value="high">High Scores (80%+)</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>
                      {cat.icon} {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="sort-group">
                <label>Sort by:</label>
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-select"
                >
                  <option value="date">Date (Newest)</option>
                  <option value="score">Score (Highest)</option>
                  <option value="category">Category</option>
                </select>
              </div>
            </div>

            <div className="history-stats">
              <div className="stat-item">
                <span className="stat-label">Total Quizzes:</span>
                <span className="stat-value">{scores.length}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Average Score:</span>
                <span className="stat-value">
                  {scores.length > 0 
                    ? Math.round(scores.reduce((sum, s) => sum + s.percentage, 0) / scores.length)
                    : 0}%
                </span>
              </div>
            </div>

            <div className="history-list">
              {scores.map((score) => {
                const categoryInfo = getCategoryInfo(score.category);
                return (
                  <div key={score.id} className="history-item">
                    <div className="history-item-header">
                      <div className="history-category" style={{ color: categoryInfo.color }}>
                        <span className="category-icon">{categoryInfo.icon}</span>
                        <span className="category-name">{categoryInfo.name}</span>
                      </div>
                      <div 
                        className="history-percentage" 
                        style={{ color: getScoreColor(score.percentage) }}
                      >
                        {score.percentage}%
                      </div>
                    </div>
                    <div className="history-item-details">
                      <div className="history-player">👤 {score.name}</div>
                      <div className="history-score">
                        {score.score} / {score.totalQuestions} correct
                      </div>
                      <div className="history-date">{formatDate(score.date)}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="history-footer">
              <button className="clear-history-button" onClick={clearHistory}>
                🗑️ Clear History
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default History;

