import React, { useState } from 'react';
import NameInput from './components/NameInput';
import CategorySelection from './components/CategorySelection';
import Quiz from './components/Quiz';
import Results from './components/Results';
import HamburgerMenu from './components/HamburgerMenu';
import History from './components/History';
import './App.css';

function App() {
  const [screen, setScreen] = useState('name'); // 'name', 'category', 'quiz', 'results', 'history'
  const [userName, setUserName] = useState('');
  const [category, setCategory] = useState(null);
  const [quizResult, setQuizResult] = useState(null);

  const handleNameSubmit = (name) => {
    setUserName(name);
    setScreen('category');
  };

  const handleCategorySelect = (selectedCategory) => {
    setCategory(selectedCategory);
    setScreen('quiz');
    setQuizResult(null);
  };

  const handleQuizComplete = (score, totalQuestions) => {
    setQuizResult({ score, totalQuestions });
    setScreen('results');
  };

  const handleRestart = (selectedCategory) => {
    setCategory(selectedCategory);
    setScreen('quiz');
    setQuizResult(null);
  };

  const handleNewCategory = () => {
    setCategory(null);
    setScreen('category');
    setQuizResult(null);
  };

  const handleShowHistory = () => {
    setScreen('history');
  };

  const handleChangeUser = () => {
    setUserName('');
    setCategory(null);
    setQuizResult(null);
    setScreen('name');
  };

  const handleBackToHome = () => {
    if (userName) {
      setScreen('category');
    } else {
      setScreen('name');
    }
  };

  const handleCloseHistory = () => {
    if (userName) {
      setScreen('category');
    } else {
      setScreen('name');
    }
  };

  // Show hamburger menu only on name and category screens (not during quiz)
  const showHamburgerMenu = screen === 'name' || screen === 'category';

  return (
    <div className="App">
      {showHamburgerMenu && (
        <HamburgerMenu
          onShowHistory={handleShowHistory}
          onChangeUser={handleChangeUser}
        />
      )}
      
      {screen === 'name' && <NameInput onNameSubmit={handleNameSubmit} />}
      {screen === 'category' && (
        <CategorySelection
          onCategorySelect={handleCategorySelect}
          userName={userName}
        />
      )}
      {screen === 'quiz' && category && (
        <Quiz
          category={category}
          userName={userName}
          onQuizComplete={handleQuizComplete}
        />
      )}
      {screen === 'results' && quizResult && (
        <Results
          score={quizResult.score}
          totalQuestions={quizResult.totalQuestions}
          category={category}
          userName={userName}
          onRestart={handleRestart}
          onNewCategory={handleNewCategory}
        />
      )}
      {screen === 'history' && (
        <History
          onClose={handleCloseHistory}
          onBackToHome={handleBackToHome}
        />
      )}
    </div>
  );
}

export default App;

