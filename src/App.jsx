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
import AppLayout from "./components/AppLayout"

import { useTheme } from "./hooks/useTheme"



function Game({ user, onLogout}) {
  const [gameMode, setGameMode] = useState(null);
  const [playerSymbol, setPlayerSymbol] = useState("S");
  const [gameStarted, setGameStarted] = useState(false);

  const [view, setView] = useState("play");

  const [scores, setScores] = useLocalStorage(`mttt-scores-${user.email}`, {
    X: 0,
    O: 0,
    ties: 0,
  });

  const {board, claims, points, currentPlayer, winner, winningLine, gameStatus, makeMove, resetGame, restartGame, selectedSymbol, setSelectedSymbol} = useGameLogic(gameMode, playerSymbol);

  
  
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

  const handleQuit = () => {
    if (window.confirm("Quit to lobby? this game will bereset."))
    setGameStarted(false);
    setGameMode(null);
    resetGame();
  }
  
  const content = !gameStarted 
    ? <GameSetup onGameSetup={handleGameSetup} user={user} />
    : (
      <div className="min-h-screen bg-primary-light font-outfit flex items-center justify-center">
    <div className='container mx-auto px-4 py-8 max-w-md'>
      <GameBoard board={board} currentPlayer={currentPlayer} onCellClick={makeMove} onRestart={handleRestart} gameMode={gameMode} playerSymbol={playerSymbol} scores ={scores} winningLine={winningLine}
      selectedSymbol={selectedSymbol}
      onSelectSymbol={setSelectedSymbol}
      claims={claims} points={points}
      onQuit={handleQuit} ></GameBoard>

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
  );

  return (
    <AppLayout user={user} activeKey={view} onNavigate={setView} onLogout={onLogout}>

      {view === 'play' && content}
      {view === 'scores' && (
        <div className='p-6'>
          <p>S: {scores.X} | O: {scores.O}</p>
        </div>
      )}
    </AppLayout>
  )


  
}

export default function App() {
  const { session, signup, login, setUsername, logout } = useAuth();
  const [authView, setAuthView] = useState("login");
  

  if (!session) {
    return (
      <AppLayout locked>
        {authView === "login"
          ? <Login onLogin={login} onGoSignup={() => setAuthView("signup")} />
          : <AuthForm onSignup={signup} onGoLogin={() => setAuthView("login")} />}
      </AppLayout>
    );
  }

  
  if (!session.username) {
    return (
      <AppLayout locked>
        <Intro onReady={setUsername} />
      </AppLayout>
    );
  }

  return <Game user={session} onLogout={logout} />;
}

