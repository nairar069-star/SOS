import { useState } from 'react'
import GameBoard from "./components/GameBoard";
import GameSetup from "./components/GameSetup";
import WinModal from "./components/WinModal";
import './App.css'
import { useLocalStorage } from './hooks/useLocalStorage';
import { useGameLogic } from './hooks/useGameLogic';
import Login from "./pages/Login"
import AuthForm from "./pages/AuthForm"
import Intro from "./pages/Intro"

import { useAuth } from "./hooks/useAuth"




function Game({ user, onLogout}) {
  const [gameMode, setGameMode] = useState(null);
  const [playerSymbol, setPlayerSymbol] = useState("S");
  const [gameStarted, setGameStarted] = useState(false);

  const [scores, setScores] = useLocalStorage(`mttt-scores-${user.email}`, {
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
    return <GameSetup onGameSetup={handleGameSetup} user={user} />
  }


  return <div className="min-h-screen bg-primary-light font-outfit flex items-center justify-center">
    <div className='container mx-auto px-4 py-8 max-w-md'>

      <p className='text-center mb-2 text-bold'>Go go!, {user.username}! {''}

        <button onClick={onLogout}> Logout</button>
      </p>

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

export default function App() {
  const { session, signup, login, setUsername, logout } = useAuth();
  const [authView, setAuthView] = useState("login");
  
  if (!session) {
    return authView === "login"
    ? <Login onLogin={login} onGoSignup={() => setAuthView("signup")} />
    : <AuthForm onSignup={signup} onGoLogin={() => setAuthView("login")}/>
  }

  if (!session.username) return <Intro onReady={setUsername} />;

  return <Game user={session} onLogout={logout} />;
}


