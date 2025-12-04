import { useState } from 'react'
import NavBar from './components/NavBar.jsx'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import LoginSignUp from './pages/LoginSignUp.jsx'
import MundoTech from './pages/MundoTech.jsx'
import Courses from './pages/Couses.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
      <div>
        <NavBar />
        <main className='main-content'>
          <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/login" element={<LoginSignUp />}/>
            <Route path="/mundotech" element={<MundoTech />}/>
            <Route path="/courses" element={<Courses />}/>
          </Routes>
        </main>
      </div>
  )
}

export default App
