import { useEffect, useState, useRef } from 'react'

const CLAIM_COLOR = {
  X: "var(--color-primary-dark)",
  O: "var(--color-primary-teal)",
};

const KEY_MAP = { s: "S", a: "O", o: "O" };

export default function GameBoard({board, claims, points, currentPlayer, onCellClick, onRestart, gameMode, playerSymbol, scores, winningLine, selectedSymbol, onSelectSymbol, onQuit}) {
  const [hoveredCell, setHoveredCell] = useState(null);
  const SIZE = Math.round(Math.sqrt(board.length)) || 1;

  const [cursor, setCursor] = useState(0);

  const [alertMsg, setAlertMsg] = useState("");
  const alertTimer = useRef(null);

  const showAlert = (msg) => {
    setAlertMsg(msg);
    clearTimeout(alertTimer.current);
    alertTimer.current = setTimeout(() => setAlertMsg(""), 2000);
  };

  const placeSymbol = (index, symbol) => {
    if (gameMode === "solo" && currentPlayer === "O") return;
    if (board[index] === null) {
      onSelectSymbol?.(symbol);
      onCellClick(index, symbol);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key;

      if (key.startsWith("Arrow")) {
        e.preventDefault();
        setCursor((prev) => {
          const row = Math.floor(prev / SIZE);
          const col = prev % SIZE;
          if (key === "ArrowUp" && row > 0) return prev - SIZE;
          if (key === "ArrowDown" && row < SIZE - 1) return prev + SIZE;
          if (key === "ArrowLeft" && col > 0) return prev - 1;
          if (key === "ArrowRight" && col < SIZE - 1) return prev + 1;
          return prev;
        });
        return;
      }

      const letter = KEY_MAP[key.toLowerCase()];
      if (letter) {
        placeSymbol(cursor, letter);
      } else if (key.length === 1) {
        showAlert("Press S for S, or A for O");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [cursor, board, SIZE, currentPlayer, gameMode, onCellClick, onSelectSymbol]);

  const handleCellClick = (index) => {
    setCursor(index);
    placeSymbol(index, selectedSymbol);
  };

  const handleCellHover = (index) => {
    if (board[index] === null) setHoveredCell(index);
  };

  const handleCellLeave = () => setHoveredCell(null);

  const getCellClass = (index) => {
    let baseClass = "aspect-square w-full min-w-0 bg-primary-orange rounded-md transition-all duration-200 flex items-center justify-center";

    if (board[index]) {
      baseClass += board[index] === "S" ? " cell-x" : " cell-o";
    } else if (hoveredCell === index) {
      baseClass += selectedSymbol === "S" ? " cell-x-outline" : " cell-o-outline";
    }

    if (board[index] !== null) {
      baseClass += " cursor-default";
    } else {
      baseClass += " cursor-pointer hover:shadow-lg hover:scale-105";
    }

    if (cursor === index) {
      baseClass += " ring-4 ring-white z-10";
    }

    return baseClass;
  };

  const getCellStyle = (index) =>
    claims?.[index] ? { backgroundColor: CLAIM_COLOR[claims[index]] } : undefined;

  const getPlayerLabel = (player) => {
    if (gameMode === "solo") return player === "X" ? "YOU" : "CPU";
    return player === "X" ? "P1" : "P2";
  };

  return (
    <div className="animate-fade-in w-full max-w-[560px] mx-auto">
      {alertMsg && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-primary-dark text-primary-light font-bold px-4 py-2 rounded-lg shadow-lg z-50">
          {alertMsg}
        </div>
      )}

      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-2">
          <button type="button" onClick={() => onSelectSymbol?.("S")} className={`size-8 cell-x flex items-center justify-center rounded-md cursor-pointer ${selectedSymbol === "S" ? "ring-2 ring-white scale-105" : "opacity-60"}`}></button>
          <button type="button" onClick={() => onSelectSymbol?.("O")} className={`size-8 cell-o flex items-center justify-center rounded-md cursor-pointer ${selectedSymbol === "O" ? "ring-2 ring-white scale-105" : "opacity-60"}`}></button>
        </div>

        <div className="bg-primary-dark px-4 py-2 rounded-xl text-center">
          <div className="text-primary-silver text-sm font-bold">
            Turn: {getPlayerLabel(currentPlayer)}
          </div>
          <div className="text-primary-silver text-sm font-bold">
            {points.X} - {points.O}
          </div>
        </div>

        <button className='bg-primary-teal py-2 px-4 rounded-xl flex items-center justify-center transition-all duration-200 transform hover:scale-105' onClick={onQuit}>Quit</button>

        <button className="bg-primary-white py-2 px-4 rounded-xl flex items-center justify-center transition-all duration-200 transform hover:scale-105" onClick={onRestart}>Restart</button>
      </div>

      <div className="w-full mb-6">
        <div
          className="grid gap-1.5 w-full"
          style={{ gridTemplateColumns: `repeat(${SIZE}, minmax(0, 1fr))` }}
        >
          {(Array.isArray(board) ? board : []).map((cell, index) => (
            <div
              key={index}
              className={getCellClass(index)}
              style={getCellStyle(index)}
              onClick={() => handleCellClick(index)}
              onMouseEnter={() => handleCellHover(index)}
              onMouseLeave={handleCellLeave}
            ></div>
          ))}
        </div>
      </div>
    </div>
  )}