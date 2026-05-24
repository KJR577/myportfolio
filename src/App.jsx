import { useState } from 'react'
import Navbar from './Navbar';
import Dash from './Dash';
import Home from './Home';
import About from './About';
import Skills from './Skills';
import Projects from './Projects';
import Education from './Education';
import Contact from './Contact';
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
 
  return (
    <>
       <BrowserRouter>
       <Routes>
        <Route path='/' element={<Dash/>} />
        <Route path='/Navbar' element={<Navbar/>} />
        <Route path='/Home' element={<Home/>} />
        <Route path='/About' element={<About/>} />
        <Route path='/Skills' element={<Skills/>} />
        <Route path='/Projects' element={<Projects/>} />
        <Route path='/Education' element={<Education/>} />
        <Route path='/Contact' element={<Contact/>} />
       </Routes >
       </BrowserRouter>
    </>
  )
}

export default App
