import React, { useState } from 'react';
import './NameInput.css';

const NameInput = ({ onNameSubmit }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onNameSubmit(name.trim());
    }
  };

  return (
    <div className="name-input-container">
      <div className="name-input-card">
        <div className="welcome-icon">🎓</div>
        <h1 className="welcome-title">Welcome to EduQuiz!</h1>
        <p className="welcome-subtitle">Test your knowledge across various subjects</p>
        <form onSubmit={handleSubmit} className="name-form">
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="name-input"
            maxLength={30}
            autoFocus
          />
          <button 
            type="submit" 
            className="start-button"
            disabled={!name.trim()}
          >
            Start Quiz
          </button>
        </form>
      </div>
    </div>
  );
};

export default NameInput;

