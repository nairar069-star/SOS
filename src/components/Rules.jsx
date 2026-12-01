import { useState } from 'react'

export default function Rules({onClose}) {
  return (
    <div className='fixed inset-0 bg-primary-dark/70 flex items-center justify-center p-4 max-w-md w-full animate-scale-in'
    >
      <div className='bg-primary-dark rounded-2xl p-6 max-w-md w-full'>
        <h2 className='text-primary-orange text-2xl font-bold mb-4'>
          HOW TO PLAY
        </h2>

        <div className='text-primary-orange space-y-3'>
          <p>1. Take turns placing your S or O on the board</p>
          <p>2. Make a sequence S-O-S to score a point</p>
          <p>3. Each SOS you create gives you another turn.</p>
          <p>4. if you make double or triple SOS sequence you get double and triple score!</p>
          <p>5. Don't forget the turn timer!</p>
          <p>6. The player with the highest score wins.</p>

          <h2>note: you can play it by ur cursor, or just use ur arrow key instead and PRESS A for O, S for S</h2>
          <p>HAVE FUNN!</p>
        </div>

        <button onClick={onClose} className='w-full mt-6 bg-primary-teal text-primary-dark font-bold py-3 rounded-xl'>GOT IT!</button>
      </div>
    </div>
  )
}