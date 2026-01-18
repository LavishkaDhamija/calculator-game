import { useState, useEffect } from 'react';
import './Game.css';

export default function Game({ onNavigateToCalculator }) {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [question, setQuestion] = useState(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [message, setMessage] = useState('');
  const [gameOver, setGameOver] = useState(false);

  // Generate random math question
  const generateQuestion = () => {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    const operators = ['+', '-', '*'];
    const operator = operators[Math.floor(Math.random() * operators.length)];
    
    let answer;
    if (operator === '+') answer = num1 + num2;
    else if (operator === '-') answer = num1 - num2;
    else answer = num1 * num2;

    setQuestion({ num1, num2, operator, answer });
    setUserAnswer('');
    setMessage('');
  };

  // Timer
  useEffect(() => {
    if (timeLeft > 0 && !gameOver) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setGameOver(true);
      setMessage(`Game Over! Your final score: ${score}`);
    }
  }, [timeLeft, gameOver, score]);

  // Generate first question
  useEffect(() => {
    generateQuestion();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (parseInt(userAnswer) === question.answer) {
      setScore(score + 1);
      setMessage('🎉 Correct!');
      setTimeout(() => generateQuestion(), 500);
    } else {
      setMessage('❌ Wrong! Try again.');
    }
  };

  const handleRestart = () => {
    setScore(0);
    setTimeLeft(30);
    setGameOver(false);
    setMessage('');
    generateQuestion();
  };

  return (
    <div className="game-container">
      <div className="game-box">
        <h1 className="game-title">🧮 Math Challenge for Kids!</h1>
        
        <div className="game-stats">
          <div className="stat">
            <span className="stat-label">Score:</span>
            <span className="stat-value">{score}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Time:</span>
            <span className="stat-value">{timeLeft}s</span>
          </div>
        </div>

        {!gameOver && question && (
          <div className="question-area">
            <div className="question">
              {question.num1} {question.operator} {question.num2} = ?
            </div>
            
            <form onSubmit={handleSubmit}>
              <input
                type="number"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Your answer"
                className="answer-input"
                autoFocus
              />
              <button type="submit" className="submit-button">
                Submit Answer
              </button>
            </form>
          </div>
        )}

        {message && <div className="message">{message}</div>}

        {gameOver && (
          <div className="game-over">
            <h2>🏆 Game Over!</h2>
            <p className="final-score">Final Score: {score}</p>
            <button className="restart-button" onClick={handleRestart}>
              Play Again
            </button>
          </div>
        )}

        <button className="back-button" onClick={onNavigateToCalculator}>
          🔙 Back to Calculator
        </button>
      </div>
    </div>
  );
}