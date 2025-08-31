import { useState } from "react";
import { createEmptyBoard, checkWinner, checkDraw, getRandomMove } from "./utils/gameLogic";
import Board from "./components/Board";
import StartScreen from "./components/StartScreen";
import Header from "./components/Header";
import Footer from "./components/Footer";

const BOARD_SIZE = 3;
const PLAYERS = { X: "X", O: "O" };

export default function App() {
  const [board, setBoard] = useState([]);
  const [current, setCurrent] = useState(null);
  const [winner, setWinner] = useState(null);
  const [playerSymbol, setPlayerSymbol] = useState(null);

  function startGame(symbol) {
    const newBoard = createEmptyBoard(BOARD_SIZE);
    setBoard(newBoard);
    setPlayerSymbol(symbol);
    setWinner(null);
    setCurrent(PLAYERS.X);

    if (symbol === PLAYERS.O) setTimeout(() => playBotMove(newBoard, symbol), 300);
  }

  function handleCellClick(index) {
    if (board[index] !== null || winner || current !== playerSymbol) return;

    const next = [...board];
    next[index] = playerSymbol;
    setBoard(next);

    const botSymbol = playerSymbol === PLAYERS.X ? PLAYERS.O : PLAYERS.X;
    if (checkGameEnd(next, botSymbol)) return;
    setTimeout(() => playBotMove(next, playerSymbol), 300);
  }

  function playBotMove(currentBoard, userSymbol) {
    const botSymbol = userSymbol === PLAYERS.X ? PLAYERS.O : PLAYERS.X;
    const choice = getRandomMove(currentBoard);
    if (choice === null) return; 

    const newBoard = [...currentBoard];
    newBoard[choice] = botSymbol;
    setBoard(newBoard);
    checkGameEnd(newBoard, userSymbol);
  }

  function checkGameEnd(board, nextPlayerSymbol) {
    const win = checkWinner(board, BOARD_SIZE);
    if (win) {
      setWinner(win);
      setCurrent(null);
      return true;
    }
    
    if (checkDraw(board)) {
      setWinner("draw");
      setCurrent(null);
      return true;
    }
    
    setCurrent(nextPlayerSymbol);
    return false;
  }

  function reset() {
    setBoard(createEmptyBoard(BOARD_SIZE));
    setWinner(null);
    setCurrent(null);
    setPlayerSymbol(null);
  }

  if (!playerSymbol) {
    return (
      <div className="app-background">
        <StartScreen onStart={startGame} />
      </div>
    );
  }

  return (
    <div className="app-background">
      <div className="w-full max-w-sm">
        <Header onReset={reset} winner={winner} />
        <Board
          board={board}
          size={BOARD_SIZE}
          onCellClick={handleCellClick}
          winningLine={winner?.line}
          current={current}
          playerSymbol={playerSymbol}
          winner={winner}
        />
        <Footer winner={winner} current={current} />
      </div>
    </div>
  );
}
