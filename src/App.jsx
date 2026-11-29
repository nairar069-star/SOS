import { useState } from 'react'
import GameBoard from "./components/GameBoard";
import GameSetup from "./components/GameSetup";
import WinModal from "./components/WinModal";
import './App.css'
import { useLocalStorage } from './hooks/useLocalStorage';
import { useGameLogic } from './hooks/useGameLogic';

export default function App() {
  const [gameMode, setGameMode] = useState(null);
  const [playerSymbol, setPlayerSymbol] = useState("S");
  const [gameStarted, setGameStarted] = useState(true);

  const [scores, setScores] = useLocalStorage("mttt-scores", {
    X: 0,
    O: 0,
    ties: 0,
  });

  const {board, currentPlayer, winner, winningLine, gameStatus, makeMove, resetGame, restartGame, selectedSymbol,setSelectedSymbol} = useGameLogic(gameMode,playerSymbol);

  
  
  const handleGameSetup = (mode, symbol) => {
    setGameMode(mode);
    setPlayerSymbol(symbol);
    setGameStarted(true);
  }

  const handleWinModalAction = (action) => {
    if (action === "next") {
      if (winner) {
        setScores((prev) => ({...prev, [winner]: prev[winner] +1 }))
      } else if (gameStatus == "tie") {
        setScores((prev) => ({...prev, ties: prev.ties + 1}))
      }

      resetGame();

    } else if (action === "quit") {
      setGameStarted(false);
      setGameMode(null);
      resetGame();
    }
  }

  const handleRestart = () => {
    restartGame()
  }

  if (!gameStarted) {
    return <GameSetup onGameSetup={handleGameSetup} />
  }


  return <div className="min-h-screen bg-primary-light font-outfit flex items-center justify-center">
    <div className='container mx-auto px-4 py-8 max-w-md'>
      <GameBoard board={board} currentPlayer={currentPlayer} onCellClick={makeMove} onRestart={handleRestart} gameMode={gameMode} playerSymbol={playerSymbol} scores ={scores} winningLine={winningLine}
      selectedSymbol={selectedSymbol}
      onSelectSymbol={setSelectedSymbol}
      />

      {(winner || gameStatus == "tie") && (
        <WinModal
        winner={winner}
        gameStatus={gameStatus}
        gameMode={gameMode}
        playerSymbol = {playerSymbol}
        onAction = {handleWinModalAction}
        />
      )}
    </div>
  </div>
}


