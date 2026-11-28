import { useState, useEffect, useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";

const WINNING_COMBINATIONS = [
  // Rows
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],

  // Columns
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],

  // Diagonals
  [0, 4, 8],
  [2, 4, 6],
];

const checkWinner = (board) => {
  for (let combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination;

    if (
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      return board[a];
    }
  }

  return null;
};

const minimax = (
  board,
  depth,
  isMaximizing,
  aiSymbol,
  humanSymbol,
  alpha,
  beta
) => {
  const winner = checkWinner(board);

  if (winner === aiSymbol) return 10 - depth;
  if (winner === humanSymbol) return depth - 10;

  const availableMoves = board
    .map((cell, index) => cell === null ? index : null)
    .filter(index => index !== null);

  if (availableMoves.length === 0) return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;

    for (let move of availableMoves) {
      const newBoard = [...board];
      newBoard[move] = aiSymbol;

      const score = minimax(
        newBoard, depth + 1, false,
        aiSymbol, humanSymbol, alpha, beta
      );

      bestScore = Math.max(bestScore, score);
      alpha = Math.max(alpha, bestScore);

      if (beta <= alpha) break;
    }

    return bestScore;
  } else {
    let bestScore = Infinity;

    for (let move of availableMoves) {
      const newBoard = [...board];
      newBoard[move] = humanSymbol;

      const score = minimax(
        newBoard, depth + 1, true,
        aiSymbol, humanSymbol, alpha, beta
      );

      bestScore = Math.min(bestScore, score);
      beta = Math.min(beta, bestScore);

      if (beta <= alpha) break;
    }

    return bestScore;
  }
};


export const useGameLogic = (gameMode, playerSymbol) => {
  const [board, setBoard] = useLocalStorage("SOS-board", Array(8 * 8).fill(null));
  const [currentPlayer, setCurrentPlayer] = useLocalStorage("SOS-player", "S")
  const [selectedSymbol, setSelectedSymbol] = useState("S");
  const [winner,setWinner] = useState(null);
  const [winningLine,setWinningLine] = useState(null);
  const [gameStatus,setGameStatus] = useState("playing");

  const cpuSymbol = playerSymbol == "S" ? "O" : "S";

  useEffect(() => {
    const checkWinner = () => {
      for (let combination of WINNING_COMBINATIONS) {
        const [a,b,c] = combination;

        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
          setWinner(board[a]);
          setWinningLine(combination);
          setGameStatus("won");
          return; 
        }
      }

      // Tie
      if (board.every((cell) => cell !== null)){
        setGameStatus("tie");
        return;
      }

      setWinner(null);
      setWinningLine(null);
      setGameStatus("playing");
    }
    
    checkWinner();
  }, [board]);


  const makeMove = useCallback((index, overrideSymbol) => {
    if (board[index] !== null || gameStatus !== "playing") return;

    const symbolToPlace = overrideSymbol ?? selectedSymbol;
    const newBoard = [...board];
    newBoard[index] = symbolToPlace;
    setBoard(newBoard);
    setCurrentPlayer(currentPlayer == "S" ? "O" : "S");
  }, [board,gameStatus, currentPlayer, setBoard,setCurrentPlayer, selectedSymbol]);

  //AI moves
  useEffect(() => {
  if (  
    gameMode === "solo" &&
    currentPlayer === cpuSymbol &&
    gameStatus === "playing"
  ) {
    const timer = setTimeout(() => {
      const bestMove = getBestMove(
        board,
        cpuSymbol,
        playerSymbol
      );

      if (bestMove !== -1) {
        const aiSymbol = Math.random() <0.5 ? "S" : "O";
        makeMove(bestMove, aiSymbol);
      }
    }, 600);

    return () => clearTimeout(timer);
  }
}, [
  currentPlayer,
  gameMode,
  gameStatus,
  board,
  cpuSymbol,
  playerSymbol,
  makeMove
]);

  const resetGame = () => {
    const newBoard = Array(8 * 8).fill(null);
    setBoard(newBoard);
    setCurrentPlayer("S");
    setWinner(null); 
    setWinningLine(null);
    setGameStatus("playing");
  };

  const restartGame = () => {
    if (window.confirm("Are you sure you want to restart the game??")) {
      resetGame()
    }
  };

  return {board, currentPlayer, winner, winningLine, gameStatus, makeMove, resetGame, restartGame, setSelectedSymbol, selectedSymbol}
}

const getBestMove = (board, aiSymbol, humanSymbol) => {
  const availableMoves = board
    .map((cell, index) => (cell === null ? index : null))
    .filter((index) => index !== null);

  if (availableMoves.length === 0) return -1;

  // First move optimization - take center or corner
  if (availableMoves.length === 9) {
    return Math.random() < 0.8
      ? 4
      : [0, 2, 6, 8][Math.floor(Math.random() * 4)];
  }

   // Check for immediate win
  for (let move of availableMoves) {
    const testBoard = [...board];
    testBoard[move] = aiSymbol;
    if (checkWinner(testBoard) === aiSymbol) {
      return move;
    }
  }

  // Check for blocking human win
  for (let move of availableMoves) {
    const testBoard = [...board];
    testBoard[move] = humanSymbol;
    if (checkWinner(testBoard) === humanSymbol) {
      return move;
    }
  }

  // Use minimax for optimal move
  let bestScore = -Infinity;
  let bestMove = availableMoves[0];

  for (let move of availableMoves) {
    const testBoard = [...board];
    testBoard[move] = aiSymbol;
    const score = minimax(
      testBoard,
      0,
      false,
      aiSymbol,
      humanSymbol,
      -Infinity,
      Infinity
    );

    if (score > bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }

  return bestMove;
};