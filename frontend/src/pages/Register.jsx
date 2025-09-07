import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const Register = () => {
  let {isRegister,register}=useAuth();
  let [name,setName]=useState("");
  let [email,setEmail]=useState("");
  let [password,setPassword]=useState("");
  let handleSubmit=async()=>{
   await register(name,email,password);
   setName('')
   setEmail('')
   setPassword('')
  }
  return (
    <div className='w-full min-h-screen grid place-content-center bg-blue-50'>
      <div className='w-100 h-120 shadow-lg shadow-blue-500 rounded-2xl flex flex-col justify-center items-center bg-white'>
        <header className='text-3xl font-bold text-blue-500 w-full h-1/6 flex flex-col justify-center items-center'>
          <h1>SKR</h1>
          <h6 className="text-base font-medium">Join into the website</h6>
        </header>
        <section className='w-full p-4 h-4/6 flex flex-col justify-around items-center'>
          <div className='w-full h-1/4 flex flex-col justify-around items-start'>
            <label className='text-md font-semibold font-sans text-blue-500'>Name</label>
            <input 
              type="text" 
              placeholder='Enter name...' 
              onChange={e=>setName(e?.target?.value)}
              value={name}
              className='text-blue-500 outline-blue-500 w-full py-1 px-0.5 rounded-lg border border-blue-400 focus:ring-2 focus:ring-blue-500'
            />
          </div>
          <div className='w-full h-1/4 flex flex-col justify-around items-start'>
            <label className='text-md font-semibold font-sans text-blue-500'>Email</label>
            <input 
              type="email" 
              placeholder='Enter email...' 
              onChange={e=>setEmail(e?.target?.value)}
              value={email}
              className='text-blue-500 outline-blue-500 w-full py-1 px-0.5 rounded-lg border border-blue-400 focus:ring-2 focus:ring-blue-500'
            />
          </div>
          <div className='w-full h-1/4 flex flex-col justify-around items-start'>
            <label className='text-md font-semibold font-sans text-blue-500'>Password</label>
            <input 
              type="password" 
              placeholder='Enter password...' 
              onChange={e=>setPassword(e?.target?.value)}
              value={password}
              className='text-blue-500 outline-blue-500 w-full py-1 px-0.5 rounded-lg border border-blue-400 focus:ring-2 focus:ring-blue-500'
            />
          </div>
          <div className='w-full pt-1 h-1/4 flex flex-col justify-between items-center'>
            <button disabled={isRegister} onClick={handleSubmit} className='bg-blue-600 w-24 h-8 rounded-2xl text-white font-bold hover:text-blue-500 hover:bg-white hover:scale-105 transition-all duration-200'>
              {isRegister?"loading...":"Register"}
            </button>
          </div>
        </section>
        <footer className='w-full h-1/6 transition-all duration-100 text-center text-sm text-blue-500'>
          <Link to={"/login"} className='hover:underline'>Already have an Account? Please Enter</Link>
        </footer>
      </div>
    </div>
  )
}

export default Register
