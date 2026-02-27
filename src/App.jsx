import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import './App.css'
import Login from './components/Login/Login'
import Dashboard from './components/Dashboard/Dashboard'

function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path = "/" element = {<div className = "login-theme"><Login/></div>}/>
      <Route path = "/dashboard" element = {<div className = "dashboard-theme"><Dashboard/></div>}/>
      <Route path = "*" element = {<Navigate to = "/" />}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
