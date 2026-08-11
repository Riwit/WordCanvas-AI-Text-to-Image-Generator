import React, { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from './page/Home'
import Into from './page/Into'
import SignUp from './page/SignUp';
import Login from './page/Login';
import { ToastContainer } from "react-toastify"
import Updatapassword from './page/Updatapassword';
import Voice from './page/voice';
import AnimatedBackground from './page/animation';

function App() {
  const isAuthenticated = localStorage.getItem("auth");

  return (
    <div>
      <AnimatedBackground />
      <Router>
        <Routes>
          <Route path='/' element={<Into />} />
          <Route path='/register' element={<SignUp />} />
          <Route path='/login' element={<Login />} />
          <Route path='/passwordupdate' element={<Updatapassword />} />
          <Route path='/home' element={<Home />} />
          <Route path='/voice' element={<Voice />} />
        </Routes>
        <ToastContainer />

      </Router>
    </div>
  )
}

export default App
