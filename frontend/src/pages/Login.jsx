import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
const Login = () => {
  let {isLogin,login}=useAuth();
  let [email,setEmail]=useState('');
  let [password,setPassword]=useState('');
  let navigater=useNavigate()
  let handleLogin=async()=>{
   await login(email,password,navigater)
   setEmail('')
   setPassword('')
  }
  return (
    <div className='w-full min-h-screen grid place-content-center bg-blue-50'>
      <div className='w-100 h-100 shadow-lg shadow-blue-500 rounded-2xl flex flex-col justify-center items-center bg-white'>
        <header className='text-3xl font-bold text-blue-500 w-full h-1/5 flex flex-col justify-center items-center'>
          <h1>SKR</h1>
          <h6 className="text-base font-medium">Enter into the website</h6>
        </header>
        <section className='w-full p-4 h-3/5 flex flex-col justify-around items-center'>
          <div className='w-full h-1/3 flex flex-col justify-around items-start'>
            <label className='text-lg font-semibold font-sans text-blue-500'>Email</label>
            <input 
              type="text" 
              placeholder='Enter email...' 
              onChange={e=>setEmail(e?.target?.value)}
              value={email}
              className='text-blue-500 outline-blue-500 w-full py-2 px-0.5 rounded-lg border border-blue-400 focus:ring-2 focus:ring-blue-500'
            />
          </div>
          <div className='w-full h-1/3 flex flex-col justify-around items-start'>
            <label className='text-lg font-semibold font-sans text-blue-500'>Password</label>
            <input 
              type="password" 
              placeholder='Enter password...' 
              onChange={e=>setPassword(e?.target?.value)}
              value={password}
              className='text-blue-500 outline-blue-500 w-full py-2 px-0.5 rounded-lg border border-blue-400 focus:ring-2 focus:ring-blue-500'
            />
          </div>
          <div className='w-full h-1/3 flex flex-col justify-between items-center'>
            <button disabled={isLogin} onClick={handleLogin} className='bg-blue-600 w-24 h-8 rounded-2xl text-white font-bold hover:text-blue-500 hover:bg-white hover:scale-105 transition-all duration-200'>
              {isLogin?"loading...":"Login"}
            </button>
          </div>
        </section>
        <footer className='w-full h-1/5 transition-all duration-100 text-center text-sm text-blue-500'>
          <Link to={"/register"} className='hover:underline'>Don't have an Account? Please Join</Link>
        </footer>
      </div>
    </div>
  )
}

export default Login
