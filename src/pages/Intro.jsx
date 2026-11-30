import { useState } from 'react'
import { motion } from 'framer-motion'
import "./AuthForm.css"


const Intro = ({ onReady }) => {
  const [username, setUsername] = useState("");

  return(
    <div className='intro'>
      <motion.div 
      className="intro-card"
      initial={{opacity: 0, y: -30}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.6, ease: 'easeOut'}}>

        <img className='intro-meme' src="sos.jpg" alt='meme'></img>
  
        <input 
        type='text'
        placeholder='Username'
        className='intro-inset'
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        ></input>

        <button className='intro-button'
        onClick={() => username.trim() && onReady(username.trim())}
        >
          Ready
        </button>
      </motion.div>
    </div>
  )
}

export default Intro