import React from 'react'
import Navbar from './Navbar'
import pro1 from './assets/pro1.jpeg'
import pro2 from './assets/pro2.jpeg'
function Projects() {
  return (
    <>
    <Navbar/>
    <div style={{paddingTop:'2cm',backgroundColor:'#F1EFE8',height:'19.7cm',width:'100vw'}}>
      <div style={{position:'absolute',left:'8cm',top:'0cm',color:'gold'}}>
      <h1 style={{fontSize:'1cm',position:'absolute',top:'0cm',bottom:'0.5cm',left:'-0.7cm',top:'-0.2cm'}}>Projects</h1>
      <div id="project1" style={{backgroundColor:'#fcfbfb',position:'absolute',left:'0cm',top:'2.5cm',width:'11cm',height:'16.5cm',borderRadius:'0.2cm'}}>
      <img src={pro1} style={{width:'10cm',height:'8cm',borderRadius:'0.2cm',position:'absolute',left:'0.5cm',top:'0.5cm'}}></img>
      <p style={{fontSize:'0.5cm',color:'black',position:'absolute',left:'0.5cm',top:'9cm',width:'10cm'}}><a href=" https://kjr577.github.io/Text-to-voice/" target="_blank" rel="noopener noreferrer">▶ Text-to-Voice</a> Project is a web-based text-to-speech application that converts written text into natural-sounding voice output.</p>
      <p style={{fontSize:'0.5cm',color:'black',position:'absolute',left:'0.5cm',top:'11cm',width:'10cm'}}>▶ Built with modern web technologies, the project provides a simple and interactive interface where users can enter text and instantly listen to generated speech, improving accessibility and user experience.</p>
      <button onClick={() => {window.open("https://kjr577.github.io/Text-to-voice/")}} style={{position:'absolute',left:'0.7cm',top:'15cm',width:'4cm',height:'1.2cm',borderRadius:'0.2cm',backgroundColor:'rgb(22, 59, 223)',color:'white', fontSize:'0.5cm'}}>View Project</button>
      <button onClick={() => {window.open("https://github.com/KJR577/Text-to-voice.git")}} style={{position:'absolute',left:'6.4cm',top:'15cm',width:'4cm',height:'1.2cm',borderRadius:'0.2cm',backgroundColor:'rgb(22, 59, 223)',color:'white', fontSize:'0.5cm'}}>View Code</button>
      </div>
      <div id="project2" style={{backgroundColor:'#fcfbfb',position:'absolute',left:'13.5cm',top:'2.5cm',width:'11cm',height:'16.5cm',borderRadius:'0.2cm'}}>
      <img src={pro2} style={{width:'10cm',height:'8cm',borderRadius:'0.2cm',position:'absolute',left:'0.5cm',top:'0.5cm'}}></img>
      <p style={{fontSize:'0.5cm',color:'black',position:'absolute',left:'0.5cm',top:'9cm',width:'10cm'}}><a href=" https://kjr577.github.io/Cgpasem4/" >▶ CGPA </a>Semester 4 Calculator is a simple and user-friendly web application designed to help students quickly calculate their Semester 4 CGPA</p>
      <p style={{fontSize:'0.5cm',color:'black',position:'absolute',left:'0.5cm',top:'11cm',width:'10cm'}}>▶ The project automates grade and credit calculations, providing accurate results instantly through an easy-to-use interface, making academic performance tracking more convenient for students.</p>
      <button onClick={() => {window.open(" https://kjr577.github.io/Cgpasem4/")}} style={{position:'absolute',left:'0.7cm',top:'15cm',width:'4cm',height:'1.2cm',borderRadius:'0.2cm',backgroundColor:'rgb(113, 43, 160)',color:'white', fontSize:'0.5cm'}}>View Project</button>
      <button onClick={() => {window.open("https://github.com/KJR577/Cgpasem4.git")}} style={{position:'absolute',left:'6.4cm',top:'15cm',width:'4cm',height:'1.2cm',borderRadius:'0.2cm',backgroundColor:'rgb(113, 43, 160)',color:'white', fontSize:'0.5cm'}}>View Code</button>
      </div>
      
      </div>
            <button id='butall' onClick={() => {window.open("https://github.com/KJR577?tab=repositories")}} style={{position:'absolute',left:'16cm',top:'20cm',width:'7cm',height:'1.2cm',borderRadius:'0.2cm',backgroundColor:'gold',color:'white', fontSize:'0.5cm',border:'2px solid black'}}>View All Projects</button>
      </div>

      
    </>
  )
}

export default Projects