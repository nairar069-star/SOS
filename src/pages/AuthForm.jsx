import { useState } from 'react'
import {motion} from 'framer-motion'
import './AuthForm.css'
import Intro from './Intro'


const AuthForm = ({ onSignup, onGoLogin}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = () => {
    const res = onSignup(email, password)
    if (!res.ok) setError(res.error);
  };

  return (
    <div className='signup'>

      <motion.div className='signup-card'
      initial={{opacity: 0, y: -30}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.6, ease:'easeOut'}}
      >

        <div className='hello-gif'>
          <img src='Lizard Hello GIF.gif' alt='hello!'></img>
        </div>
        <input 
        type='email'
        placeholder='dont use real email'
        className='signup-inset'
        value={email} onChange={(e) => setEmail(e.target.value)}
        ></input>

        <input
        type='password'
        placeholder='dont use real password'
        className='signup-inset'
        value={password} onChange={(e) => setPassword(e.target.value)}
        ></input>
        
        {error && <p className="text-red-500 text sm: text-center">
          {error}
          </p>}

        <button className='signup-button' onClick={handleSubmit}>
          After press go to Login
        </button>

        <button type='button' onClick={onGoLogin} style=
        {{ textDecoration: "underline"}}>
          Have an account? Login
        </button>
      </motion.div>
    </div>
  )
} 


export default AuthForm

