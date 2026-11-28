import {useState} from 'react'


export default function GameBoard({board, currentPlayer, onCellClick, onRestart, gameMode, playerSymbol, scores, winningLine, selectedSymbol, onSelectSymbol}) {
  const [hoveredCell, setHoveredCell] = useState(null);
  const SIZE = Math.round(Math.sqrt(board.length)) || 1


  const handleCellClick = (index) => {
    if (board[index] === null) {
      onCellClick(index);
    }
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
        S
        </button>

        <button type="button" onClick={() => onSelectSymbol?.("O")} className={`size-8 cell-o flex items-center justify-center rounded-md cursor-pointer ${selectedSymbol === "O" ? "ring-2 ring-white scale-105" : "opacity-60"}`}>
        O
        </button>
        </div>

        <div className='bg-primary-dark px-4 py-2 rounded-xl flex items-center space-x-2'>

          <span className='text-primary-silver text-sm font-bold tracking-wide'>
            To Play
          </span>

          <div className={`size-6 shrink-0 ${currentPlayer === "X" ? "cell-x" : "cell-o"}`}>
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
              <div className="size-full flex items-center justify-center font-bold text-lg sm:text-xl animate-scale-in">
                {cell ?? ""}
              </div>
            </div>
          ))}
        </div>
      </div>

      
      <div className='grid grid-cols-3 gap-4'>

        <div className='bg-primary-teal rounded-2xl p-4 text-center'>
          <div className='text-primary-dark text-sm font-bold mb-1'>
            X ({getPlayerLabel("X")})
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