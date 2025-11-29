import React, { useEffect, useState } from 'react';
import './Celebration.css';

const Celebration = ({ onClose }) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onClose, 500);
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`celebration-overlay ${show ? 'show' : 'hide'}`}>
      <div className="celebration-content">
        <div className="confetti-container">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                backgroundColor: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6c5ce7'][Math.floor(Math.random() * 7)]
              }}
            />
          ))}
        </div>
        
        <div className="celebration-text">
          <h1 className="celebration-title">🎉 Congratulations! 🎉</h1>
          <h2 className="celebration-subtitle">Outstanding Performance!</h2>
          <p className="celebration-message">You scored above 80%! You're a quiz master!</p>
        </div>

        <div className="celebration-emojis">
          <span className="emoji">🌟</span>
          <span className="emoji">🏆</span>
          <span className="emoji">⭐</span>
          <span className="emoji">🎊</span>
          <span className="emoji">👏</span>
        </div>
      </div>
    </div>
  );
};

export default Celebration;

