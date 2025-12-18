import { useState } from 'react';
import confetti from 'canvas-confetti';
import { Square } from './components/Square';
import { TURNS, INITIAL_BOARD } from './constantes';
import { updateBoardLogic } from './logic/board';
import { WinnerModal } from './components/WinnerModal';
import { Board } from './components/Board';
import { SaveGameToStorage, ResetGameStorage } from './logic/storage';

function App() {
  const [board, setBoard] = useState(() => {
    const boardFromStorage = window.localStorage.getItem('board');
    return boardFromStorage ? JSON.parse(boardFromStorage) : INITIAL_BOARD;
  });
  const [turn, setTurn] = useState(() => {
    const TurnFromStorage = window.localStorage.getItem('turn');
    return TurnFromStorage ? TurnFromStorage : TURNS.X;
  });
  const [winner, setWinner] = useState(null);

  const resetGame = () => {
    setBoard(INITIAL_BOARD);
    setTurn(TURNS.X);
    setWinner(null);
    ResetGameStorage();
  };

  const updateBoard = (index) => {
    const {
      board: newBoard,
      turn: newTurn,
      winner: newWinner,
    } = updateBoardLogic(index, board, turn, winner);
    setBoard(newBoard);
    setTurn(newTurn);
    SaveGameToStorage(newBoard, newTurn);

    if (newWinner) {
      setWinner(newWinner);
      confetti();
    }
  };

  return (
    <main className="board">
      <h1>Tic Tac Toe</h1>
      <button onClick={resetGame}>Empezar de nuevo</button>
      <section className="game">
        <Board board={board} updateBoard={updateBoard} />
      </section>

      <section className="turn">
        <Square isSelected={turn == TURNS.X}>{TURNS.X}</Square>
        <Square isSelected={turn == TURNS.O}>{TURNS.O}</Square>
      </section>

      <WinnerModal winner={winner} resetGame={resetGame} />
    </main>
  );
}

export default App;
