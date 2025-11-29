# EduQuiz - Educational Quiz Application

A beautiful and interactive educational quiz application built with React. Test your knowledge across various categories including IT, Automobiles, Sports, Culture, History, Geography, and Mathematics.

## Features

- 🎯 **Multiple Categories**: Choose from 7 different quiz categories
- 🎲 **Random Question Selection**: Each quiz randomly selects 10 questions from a pool of 30+ questions per category
- 👤 **Personalized Experience**: Enter your name for a customized quiz experience
- ⏱️ **Timer**: Each question has a 30-second timer
- 📊 **Score Tracking**: Your scores are automatically saved to localStorage
- 📜 **Quiz History**: View all your past quiz scores with filtering and sorting options
- 🍔 **Hamburger Menu**: Easy access to history and user switching
- 🎉 **Celebration Animation**: Special celebration animation for scores above 80%
- 📱 **Responsive Design**: Works beautifully on all devices
- 🎨 **Modern UI**: Beautiful purple gradient backgrounds with hexagonal question design

## Categories

1. **Information Technology** 💻 - Test your tech knowledge
2. **Automobiles** 🚗 - Cars and bikes trivia
3. **Sports** ⚽ - Sports questions from various games
4. **Culture** 🎭 - Cultural festivals, traditions, and arts
5. **History** 📜 - Historical events and figures
6. **Geography** 🌍 - World geography and landmarks
7. **Mathematics** 🔢 - Math problems and concepts

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## How to Play

1. Enter your name on the welcome screen
2. Select a category that interests you
3. Answer 10 questions within the time limit
4. View your results and see if you qualify for the celebration animation (80%+)
5. Retry the quiz or choose a new category

## Score System

- Scores are automatically saved to your browser's localStorage
- Each quiz randomly selects 10 questions from 30+ questions per category
- Celebration animation appears for scores of 80% or higher
- View your complete quiz history with filtering and sorting
- You can retry any quiz or explore new categories

## Technologies Used

- React 18
- CSS3 (with animations and gradients)
- LocalStorage API for score persistence
- Google Fonts (Poppins)

## Project Structure

```
src/
├── components/
│   ├── NameInput.js
│   ├── CategorySelection.js
│   ├── Quiz.js
│   ├── Results.js
│   ├── Celebration.js
│   ├── HamburgerMenu.js
│   └── History.js
├── data/
│   └── quizData.js (210+ questions across 7 categories)
├── utils/
│   └── storage.js
├── App.js
└── index.js
```

Enjoy quizzing! 🎓✨

