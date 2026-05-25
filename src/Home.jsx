import React, { use } from 'react'
import Navbar from './Navbar'
import profimg from './assets/profimg.png'
import contactbut from './assets/contactbut.png'
import githubimg from './assets/github.png'
import  { useNavigate } from 'react-router-dom'
import About from './About';
function Home() {
  const navigate=useNavigate();
  return (
    <>
    <Navbar />
    <div id='divhome' style={{paddingTop:'2cm',backgroundColor:'#F1EFE8',height:'19.7cm',width:'100vw'}}>
        <div id='homediv'>
        <h1 id='greate'>Hi, I'm </h1>
        <h1 id='name'>J. Kenvin Jose Roys</h1>
        <div id='profdiv'>
        <p id='prof'>MERN Stack Developer & BSc Computer Science Student passionate about building real-world web applications with modern technologies.</p>
        </div>
        <button id='btn1' onClick={() => navigate("/Contact")}>Contact Me<img id='contactbut' src={contactbut}></img></button>
        <button id='btn2' onClick={() => window.open("https://github.com/KJR577", "_blank")}>Github<img id='contactbut' src={githubimg}></img></button>
        <img src={profimg} id='profimg'></img>
        </div>
    </div>
    
    </>
  )
}

export default Home