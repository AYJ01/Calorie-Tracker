import { useState } from 'react'
import './App.css'
import { Routes } from 'react-router'
import { Route } from 'react-router'
import { BrowserRouter } from 'react-router'
import Homepage from './common/Homepage'
import Register from './common/Register'
import Login from './common/Login'
import UserDashboard from './user/UserDashboard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Homepage/>} />
      <Route path='/register' element={<Register/>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/user' element={<UserDashboard/>} />
    </Routes>
    </BrowserRouter>
  )
}

export default App
