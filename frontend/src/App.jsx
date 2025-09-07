import React from 'react'
import Login from './pages/Login'
import Register from './pages/Register'
import { BrowserRouter, Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import PrivateRoutes from './components/PrivateRoutes'
import PublicRoutes from './components/PublicRoutes'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<PrivateRoutes><Home/></PrivateRoutes>}/>
        <Route path='/login' element={<PublicRoutes><Login/></PublicRoutes>}/>
        <Route path='/register' element={<PublicRoutes><Register/></PublicRoutes>}/>
      </Routes>
      
    </div>
  )
}

export default App
