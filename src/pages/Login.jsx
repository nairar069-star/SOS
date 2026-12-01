import {useState} from 'react'
import {motion} from 'framer-motion'
import './AuthForm.css'


const Login = ({ onLogin, onGoSignup}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    const res = onLogin(email, password);
    if (!res.ok) setError(res.error);
  };

  return (
    <div className='login'>
      <motion.div className='login-card'
      initial={{opacity: 0, y: -30}}
      animate={{opacity: 1, y:0}}
      transition={{duration: 0.6, ease: 'easeOut'}}
      >

        <h1 className='login-title'>
        Login</h1>

        <input 
        type='email'
        className='login-inset'
        placeholder='Dont use real @email'
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        />

        <input
        type='password'
        className='login-inset'
        placeholder='just type random password'
        value={password} onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className='text-red-500 text-sm text-center'>{error}</p>}

        <p className='text-primary-silver text-sm text-center opacity-85 font-extrabold'>
          Ain't got an account yet? {""}
          <button type='button' onClick={onGoSignup}
          style={{ textDecoration: "underline"}}
          >
            Sign Up
          </button>
        </p>

        <button className="login-button"
        onClick={handleSubmit}
        >
          Log in!
        </button>

      </motion.div>
    </div>
    
  )
} 


export default Login
