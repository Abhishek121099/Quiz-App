import React, { useState, useEffect, useRef, useMemo } from 'react';
import { quizData, categories } from '../data/quizData';
import './Quiz.css';

// Function to randomly select questions
const getRandomQuestions = (allQuestions, count = 10) => {
  const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, allQuestions.length));
};

const Quiz = ({ category, userName, onQuizComplete }) => {
  const allQuestions = quizData[category];
  
  // Randomly select 10 questions when category changes
  const questions = useMemo(() => {
    return getRandomQuestions(allQuestions, 10);
  }, [category, allQuestions]);
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isAnswered, setIsAnswered] = useState(false);
  const scoreRef = useRef(0);

  useEffect(() => {
    scoreRef.current = 0;
    setScore(0);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setShowResult(false);
  }, [category]);

  const handleTimeout = () => {
    if (isAnswered) return;
    handleAnswer(null);
  };

  useEffect(() => {
    if (currentQuestion < questions.length && !isAnswered) {
      setTimeLeft(30);
      let timerId;
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            handleTimeout();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      timerId = timer;
      return () => clearInterval(timerId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQuestion, isAnswered, questions.length]);

  const handleAnswer = (answerIndex) => {
    if (isAnswered) return;
    
    setIsAnswered(true);
    setSelectedAnswer(answerIndex);
    
    const isCorrect = answerIndex === questions[currentQuestion].correct;
    
    if (isCorrect) {
      scoreRef.current = scoreRef.current + 1;
      setScore(scoreRef.current);
    }
    
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setIsAnswered(false);
      } else {
        setShowResult(true);
        setTimeout(() => {
          onQuizComplete(scoreRef.current, questions.length);
        }, 2000);
      }
    }, 1500);
  };

  const categoryInfo = categories.find(cat => cat.id === category);
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (showResult) {
    return (
      <div className="quiz-result">
        <div className="result-content">
          <div className="result-icon">✨</div>
          <h2>Calculating your score...</h2>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div className="quiz-info">
          <span className="category-badge" style={{ backgroundColor: categoryInfo.color }}>
            {categoryInfo.icon} {categoryInfo.name}
          </span>
          <span className="question-counter">
            Question {currentQuestion + 1} of {questions.length}
          </span>
        </div>
        <div className="timer" style={{ color: timeLeft <= 10 ? '#e74c3c' : '#333' }}>
          ⏱️ {timeLeft}s
        </div>
      </div>
      
      <div className="progress-bar-container">
        <div 
          className="progress-bar" 
          style={{ width: `${progress}%`, backgroundColor: categoryInfo.color }}
        ></div>
      </div>

      <div className="question-card">
        <div className="question-banner">
          <span className="question-text">{question.question}</span>
        </div>
        
        <div className="options-container">
          {question.options.map((option, index) => {
            let optionClass = 'option';
            if (isAnswered) {
              if (index === question.correct) {
                optionClass += ' correct';
              } else if (index === selectedAnswer && index !== question.correct) {
                optionClass += ' incorrect';
              }
            }
            
            return (
              <button
                key={index}
                className={optionClass}
                onClick={() => handleAnswer(index)}
                disabled={isAnswered}
              >
                <span className="option-label">
                  {String.fromCharCode(65 + index)}:
                </span>
                <span className="option-text">{option}</span>
                {isAnswered && index === question.correct && (
                  <span className="checkmark">✓</span>
                )}
                {isAnswered && index === selectedAnswer && index !== question.correct && (
                  <span className="crossmark">✗</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Quiz;

