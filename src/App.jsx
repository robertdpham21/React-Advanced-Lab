import React, { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home';
import EmployeeManagement from './pages/EmployeeManagement';
import Footer from './components/Footer'
import { UserProvider } from './UserContext';
import Header from './components/Header' 

function App() {
  const [count, setCount] = useState(0)

  return (
    <UserProvider>
    <BrowserRouter>
      <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/employee-management" element= {<EmployeeManagement/>} />
      </Routes>
      <Footer year={2026}/>
    </BrowserRouter>
    </UserProvider>
  )
}

export default App
