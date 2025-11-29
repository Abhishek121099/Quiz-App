import React from 'react';
import { categories } from '../data/quizData';
import './CategorySelection.css';

const CategorySelection = ({ onCategorySelect, userName }) => {
  return (
    <div className="category-selection-container">
      <div className="category-header">
        <h1>Hello, {userName}! 👋</h1>
        <p>Choose a category to begin your quiz</p>
      </div>
      <div className="categories-grid">
        {categories.map((category) => (
          <div
            key={category.id}
            className="category-card"
            onClick={() => onCategorySelect(category.id)}
            style={{ '--category-color': category.color }}
          >
            <div className="category-icon">{category.icon}</div>
            <h3 className="category-name">{category.name}</h3>
            <div className="category-hover-effect"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategorySelection;

