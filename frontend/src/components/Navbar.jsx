import React, { useState } from 'react'
import { FaHeart, FaSignOutAlt } from "react-icons/fa";
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
const Navbar = () => {
  let {isLogout,logout}=useAuth()
  let navigater=useNavigate()
  let handleLogout=async()=>{
    await logout(navigater);
  }
  return (
    <div className='w-[90%] mt-4 flex flex-row justify-between items-center h-20 mx-2 bg-white rounded-2xl overflow-hidden'>
      <div className='w-40 h-full flex justify-around items-center'>
        <span><FaHeart className='text-5xl text-red-500'/></span>
        <span>
            <h1 className='text-2xl font-extrabold text-blue-800'>SKR</h1>
            <h6 className='text-sm font-bold font-sans text-blue-800'>Health Care</h6>
        </span>
      </div>
      <button disabled={isLogout} onClick={handleLogout} className='bg-red-600 h-full w-40 flex justify-start items-center'>
        <FaSignOutAlt className='bg-white text-4xl p-1 mr-4 rounded-full'/>
        <span className='text-white font-semibold'>
           {isLogout?"loading...":"Logout"}
        </span>
      </button>
    </div>
  )
}

export default Navbar
