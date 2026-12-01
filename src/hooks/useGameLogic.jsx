import { useState, useEffect, useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage"

const SIZE = 8;

const DIRS = [[0,1], [1,0], [1,1], [1,-1], [0, -1], [-1, 0], [-1, -1], [-1,1]];

const findSOS = (board, index) => {
  const r = Math.floor(index / SIZE);
  const c = index % SIZE;
  const at = (rr, cc) =>
    rr >= 0 && rr < SIZE && cc >= 0 && cc < SIZE ? board[rr * SIZE + cc] : null;

  const idx = (rr, cc) => rr * SIZE + cc;
  const found = [];

  if (board[index] === "S") {
    for (const [dr, dc] of DIRS) {
      if (at(r + dr, c + dc) === "O" && at(r + 2 * dr, c + 2 * dc) === "S") {
        found.push([index, idx(r + dr, c + dc), idx(r + 2 * dr, c + 2 * dc)]);
      }
    }
  } else if (board[index] === "O") {
    for (const [dr, dc] of DIRS.slice(0, 4)) {
      if (at(r - dr, c - dc) === "S" && at(r + dr, c + dc) === "S") {
        found.push([idx(r - dr, c - dc), index, idx(r + dr, c + dc)]);
      }
    }
  }
  return found;
};

//CPU
const getCpuMove = (board) => {
  const empty = board.map((c, i) => (c === null ? i : null)).filter((i) => i !== null)
  let best = []
  let bestScore = 0;

  for (const i of empty) {
    for (const letter of ["S", "O"]) {
      const test = [...board];
      test[i] = letter;
      const score = findSOS(test, i).length;

      if (score > bestScore) {
        bestScore = score;
        best = [{ i, letter}];
      } else if (score === bestScore && score > 0) {
        best.push({ i, letter})
      }
    }
  }

  const pool = best.length
    ? best
    : empty.map((i) => ({ i, letter: Math.random() <0.5 ? "S" : "O"}));
  return pool[Math.floor(Math.random() * pool.length)]
  };

  export const useGameLogic = (gameMode) => {
    const [board, setBoard] = useLocalStorage("SOS-board", Array(SIZE * SIZE).fill(null));

    const [claims, setClaims] = useLocalStorage("SOS-claims", Array(SIZE * SIZE).fill(null))

    const [points, setPoints] = useLocalStorage("SOS-points", { X: 0, O: 0});

    const [currentPlayer, setCurrentPlayer] = useLocalStorage("SOS-turn", "X");

    const [selectedSymbol, setSelectedSymbol] = useState("S");

    const isFull = board.every(cell => cell !== null);
    const gameStatus = isFull ? (points.X === points.O ? "tie" : "won") : "playing";
    const winner = gameStatus === "won" ? (points.X > points.O ? "X": "O") : null;

    const makeMove = useCallback(
      (index, overrideSymbol) => {
        if (board[index] !== null || gameStatus !== "playing")
        return;

        const letter = overrideSymbol ?? selectedSymbol;
        const newBoard = [...board];
        newBoard[index] = letter;
        setBoard(newBoard);

        const lines = findSOS(newBoard, index);

        if (lines.length > 0) {
          const newClaims = [...claims];
          lines.flat().forEach((i) => {
          newClaims[i] = currentPlayer; });

          setClaims(newClaims);
          setPoints({ ...points, [currentPlayer]: points[currentPlayer] + lines.length })
          } else {
            setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
          }
        },
        [board, claims, points, currentPlayer, gameStatus, selectedSymbol, setBoard, setClaims, setPoints, setCurrentPlayer]
    )

    useEffect(() => {
      if (gameMode === "solo" && currentPlayer == "O" && gameStatus === "playing") {
        const timer = setTimeout(() => {
          const move = getCpuMove(board);
          if (move) makeMove(move.i, move.letter);
        }, 600);
        return () => clearTimeout(timer);
      }
    }, [currentPlayer, gameMode, gameStatus, board, makeMove]);

    const resetGame = () => {
      setBoard(Array(SIZE * SIZE).fill(null));
      setClaims(Array(SIZE * SIZE).fill(null));
      setPoints({ X: 0, O: 0});
      setCurrentPlayer("X");
    };

    const restartGame = () => {
      if (window.confirm("Are you sure you want to restart the game??")) resetGame();
    };

  
   return {
      board, claims, points, currentPlayer, winner, winningLine: null, gameStatus, makeMove, resetGame, selectedSymbol, setSelectedSymbol, restartGame
    }
  }
  