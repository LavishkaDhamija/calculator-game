import { useState } from 'react';
import Calculator from './components/Calculator';
import Game from './components/Game';
import './App.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('calculator');

  return (
    <div className="app">
      {currentPage === 'calculator' ? (
        <Calculator onNavigateToGame={() => setCurrentPage('game')} />
      ) : (
        <Game onNavigateToCalculator={() => setCurrentPage('calculator')} />
      )}
    </div>
  );
}