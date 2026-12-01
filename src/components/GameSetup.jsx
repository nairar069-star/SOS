import {useState} from 'react'
import Rules from "./Rules";


export default function GameSetup({onGameSetup, user}) {

  const [showRules, setShowRules] = useState(false);
  const [selectedSymbol, setSelectedSymbol] = useState("S");

  const handleStart = (mode) => {
    onGameSetup(mode, selectedSymbol);
  }

  const kontol = () => {}
  return (

    <div className='min-h-screen bg-primary-light flex items-center justify-center px-4'>
      <div className='w-full max-w-md animate-fade-in'>
        <div className='flex justify-center mb-8'>
          <div className='flex items-center space-x-2'>
            <div className='size-8 cell-x symbol-bounce'></div>
            <div className='size-8 cell-o symbol-bounce'></div>
            <div className='size-8 cell-x symbol-bounce'></div>
            <div className='size-8 cell-o symbol-bounce'></div>
            <div className='size-8 cell-x symbol-bounce'></div>
            <div className='size-8 cell-o symbol-bounce'></div>
            <div className='size-8 cell-x symbol-bounce'></div>
            <div className='size-8 cell-o symbol-bounce'></div>
            <div className='size-8 cell-x symbol-bounce'></div>
          </div>
        </div>

        <div className='bg-primary-silver rounded-2xl p-6 mb-6 shadow-lg'>
          <h1 className='text-primary-light text-base font-bold mb-4 text-center tracking-wide'>
            Homwdy! {user.username} 
          </h1>

          <div className='bg-primary-dark rounded-xl p-2 mb-4'>
            <div className='grid grid-cols-2 gap-2'>
              <button onClick={() => setSelectedSymbol("S")} className={`h-16 rounded-lg transition-all duration-200 ${selectedSymbol === "S" ? "bg-primary-light" : "bg-transparent hover:bg-primary-light"}`}>

                <div className={`size-8 mx-auto ${selectedSymbol === "S" ? "cell-x" : "cell-x-outline"}`}></div>
              </button>


              <button onClick={() => setSelectedSymbol("O")} className={`h-16 rounded-lg transition-all duration-200 ${selectedSymbol === "O" ? "bg-primary-light" : "bg-transparent hover:bg-primary-light"}`}>

                <div className={`size-8 mx-auto ${selectedSymbol === "O" ? "cell-o" : "cell-o-outline"}`}></div>
              </button>
            </div>
          </div>
          <p className='text-primary-light text-sm text-center opacity-75 font-bold'>
            Dunno how to play this game? Hit the {""} <button onClick={() => setShowRules (true)} className='text-primary-light underline hover:opacity-100 cursor-pointer'>
            rules!
            </button>
          </p>
        </div>
        
        <div className='space-y-4'>
          <button onClick={() => handleStart("solo")} className='w-full bg-primary-orange text-primary-silver font-bold py-4 px-6 rounded-2xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg text-lg tracking-wide'>NEW GAME (VS CPU)</button>

          <button onClick={() => handleStart("multiplayer")} disabled className='w-full bg-primary-teal text-primary-orange font-bold py-4 px-6 rounded-2xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg text-lg tracking-wide disabled:cursor-not-allowed'>NEW GAME (VS PLAYER)</button>

          <button onClick={() => handleStart("multiplayer")} disabled className='w-full bg-primary-white text-primary-teal font-bold py-4 px-6 rounded-2xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg disabled:cursor-not-allowed text-lg tracking-wide'>NEW GAME (ONLINE)</button>
        </div>
      </div>

      {showRules && (
        <Rules onClose={() => setShowRules(false)} />
      )}
    </div>
  )
}
