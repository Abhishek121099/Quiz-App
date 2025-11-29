export const saveScore = (name, category, score, totalQuestions) => {
  const scores = getScores();
  const newScore = {
    id: Date.now(),
    name,
    category,
    score,
    totalQuestions,
    percentage: Math.round((score / totalQuestions) * 100),
    date: new Date().toISOString()
  };
  
  scores.push(newScore);
  localStorage.setItem('quizScores', JSON.stringify(scores));
  return newScore;
};

export const getScores = () => {
  const scores = localStorage.getItem('quizScores');
  return scores ? JSON.parse(scores) : [];
};

export const getHighScores = (limit = 10) => {
  const scores = getScores();
  return scores
    .filter(score => score.percentage >= 80)
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, limit);
};

