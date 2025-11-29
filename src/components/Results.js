import React, { useState, useEffect } from 'react';
import { categories } from '../data/quizData';
import { saveScore } from '../utils/storage';
import Celebration from './Celebration';
import './Results.css';

const Results = ({ score, totalQuestions, category, userName, onRestart, onNewCategory }) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  const [showCelebration, setShowCelebration] = useState(false);
  const categoryInfo = categories.find(cat => cat.id === category);

  useEffect(() => {
    const savedScore = saveScore(userName, category, score, totalQuestions);
    if (percentage >= 80) {
      setShowCelebration(true);
    }
  }, []);

  const getScoreMessage = () => {
    if (percentage >= 90) return "Outstanding! 🌟";
    if (percentage >= 80) return "Excellent Work! 🎉";
    if (percentage >= 70) return "Great Job! 👍";
    if (percentage >= 60) return "Good Effort! 💪";
    if (percentage >= 50) return "Not Bad! 📚";
    return "Keep Practicing! 📖";
  };

  const getScoreColor = () => {
    if (percentage >= 80) return "#2ecc71";
    if (percentage >= 60) return "#f39c12";
    return "#e74c3c";
  };

  return (
    <div className="results-container">
      {showCelebration && <Celebration onClose={() => setShowCelebration(false)} />}
      
      <div className="results-card">
        <div className="results-header">
          <div className="results-icon" style={{ color: getScoreColor() }}>
            {percentage >= 80 ? "🎉" : percentage >= 60 ? "👍" : "📚"}
          </div>
          <h1 className="results-title">Quiz Complete!</h1>
          <p className="results-subtitle">{getScoreMessage()}</p>
        </div>

        <div className="score-section">
          <div className="score-circle" style={{ borderColor: getScoreColor() }}>
            <div className="score-percentage" style={{ color: getScoreColor() }}>
              {percentage}%
            </div>
            <div className="score-fraction">
              {score} / {totalQuestions}
            </div>
          </div>
        </div>

        <div className="results-details">
          <div className="detail-item">
            <span className="detail-label">Category:</span>
            <span className="detail-value" style={{ color: categoryInfo.color }}>
              {categoryInfo.icon} {categoryInfo.name}
            </span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Player:</span>
            <span className="detail-value">{userName}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Correct Answers:</span>
            <span className="detail-value" style={{ color: "#2ecc71" }}>
              {score} out of {totalQuestions}
            </span>
          </div>
        </div>

        <div className="results-actions">
          <button 
            className="action-button retry-button"
            onClick={() => onRestart(category)}
          >
            🔄 Retry Quiz
          </button>
          <button 
            className="action-button new-category-button"
            onClick={onNewCategory}
          >
            🎯 New Category
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;

