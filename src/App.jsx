import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import React from 'react'
import Home from './components/home'
import Footer from './components/footer'
import Header from './components/header'
import Contact from './components/ContacUs'
import About from './components/AboutUs'
import { Outlet } from 'react-router-dom'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <Header/>
       <Outlet/>
       <Footer/>

    </>
  )
}

export default App
