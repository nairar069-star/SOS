import {useEffect, useState} from 'react'


export default function GameBoard({board, currentPlayer, onCellClick, onRestart, gameMode, playerSymbol, scores, winningLine, selectedSymbol, onSelectSymbol}) {
  const [hoveredCell, setHoveredCell] = useState(null);
  const SIZE = Math.round(Math.sqrt(board.length)) || 1

  const [cursor,setCursor] = useState(0);

  const placeSymbol = (index, symbol) => {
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

      const lower = key.toLowerCase();
      if (lower === "s" || lower === "a") {
        placeSymbol(cursor, lower.toUpperCase());
      } else {
        showAlert("Tekan S untuk S, atau A untuk O");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [cursor, board, SIZE, onCellClick, onSelectSymbol]);

  const handleCellClick = (index) => {
    setCursor(index);
    placeSymbol(index, selectedSymbol);
  }

  const handleCellHover = (index) => {
    if (board[index] === null) {
      setHoveredCell(index);
    }
  }

  const handleCellLeave = () => {
    setHoveredCell(null);
  }

  const getCellClass = (index) => {
  let baseClass =  "aspect-square w-full min-w-0 bg-primary-orange rounded-md transition-all duration-200 flex items-center justify-center";

  if (board[index]) {
    baseClass += board[index] === "S" ? " cell-x" : " cell-o";
  } else if (hoveredCell === index) {
    baseClass += selectedSymbol === "S"
      ? " cell-x-outline"
      : " cell-o-outline";
  }

  if (board[index] !== null) {
    baseClass += " cursor-default";
  } else {
    baseClass += " cursor-pointer hover:shadow-lg hover:scale-105"
  }


  if (cursor === index) {
    baseClass += " ring-4 ring-white z-10"
  }

  return baseClass;
};

  const getPlayerLabel = (player) => {
    if (gameMode === "solo") {
      if (player === playerSymbol) {
        return "YOU";
      } else {
        return "CPU";
      }

       }
      return "PLAYER"
  }
  return ( 
    <div className="animate-fade-in w-full max-w-[560px] mx-auto">
      <div className='flex justify-between items-center mb-6'>
        <div className='flex items-center space-x-2'>
        <button type="button" onClick={() => onSelectSymbol?.("S")} className={`size-8 cell-x flex items-center justify-center rounded-md cursor-pointer ${selectedSymbol === "S" ? "ring-2 ring-white scale-105" : "opacity-60"}`}>
        </button>   

        <button type="button" onClick={() => onSelectSymbol?.("O")} className={`size-8 cell-o flex items-center justify-center rounded-md cursor-pointer ${selectedSymbol === "O" ? "ring-2 ring-white scale-105" : "opacity-60"}`}>
        </button>
        </div>

        <div className='bg-primary-dark px-4 py-2 rounded-xl flex items-center space-x-2'>

          <span className='text-primary-silver text-sm font-bold tracking-wide'>
            Last Move
          </span>

          <div className={`size-6 shrink-0 ${currentPlayer === "S" ? "cell-x" : "cell-o"}`}>
          </div> 
        </div>

        <button className='bg-primary-white py-2 px-4 rounded-xl flex items-center justify-center transition-all duration-200 transform hover:scale-105' onClick={onRestart}>Restart</button>
      </div>

      <div className="w-full mb-6">
        <div
          className="grid gap-1.5 w-full"
          style={{
            gridTemplateColumns: `repeat(${SIZE}, minmax(0, 1fr))`,
          }}
        >
          {(Array.isArray(board) ? board : []).map((cell, index) => (
            <div
              key={index}
              className={getCellClass(index)}
              onClick={() => handleCellClick(index)}
              onMouseEnter={() => handleCellHover(index)}
              onMouseLeave={handleCellLeave}
            >
            </div>
          ))}
        </div>
      </div>

      
      <div className='grid grid-cols-3 gap-4'>

        <div className='bg-primary-teal rounded-2xl p-4 text-center'>
          <div className='text-primary-dark text-sm font-bold mb-1'>
            X ({getPlayerLabel("S")})
          </div>

          <div className='text-primary-dark text-2xl font-bold'>
            {scores.X}
          </div>
        </div>

        <div className='bg-primary-silver rounded-2xl p-4 text-center'>
          <div className='text-primary-dark text-sm font-bold mb-1'>
            TIES
          </div>

          <div className='text-primary-dark text-2xl font-bold'>
            {scores.ties}
          </div>
        </div>

        <div className='bg-primary-orange rounded-2xl p-4 text-center'>
          <div className='text-primary-dark text-sm font-bold mb-1'>
            O ({getPlayerLabel("O")})
          </div>

          <div className='text-primary-dark text-2xl font-bold'>
            {scores.O}
          </div>
        </div>

      </div>

    </div>
  );
}