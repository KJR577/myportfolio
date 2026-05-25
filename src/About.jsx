import React from 'react'
import Navbar from './Navbar'
import profimg from './assets/filename.png'
function About() {
  return (
    <>
    <div style={{ backgroundColor: '#F1EFE8', height: '21.7cm',width:'100%',color:'black'}}>
        <Navbar />
        <div>  
        <h2 style={{ fontSize: '1cm',color:'gold',position:'absolute',left:'7cm',top:'0cm'}}>About Me</h2>
        <img src={profimg} style={{width:'6cm',height:'6cm',borderRadius:'4.5cm',position:'absolute',left:'7.5cm',top:'2.5cm'}}></img>
        <p style={{ fontSize: '0.5cm',color:'black',position:'absolute',left:'8.4cm',top:'9cm'}}>J.Kenvin Jose Roys</p>
        <p style={{ fontSize: '0.5cm',color:'black',position:'absolute',left:'7.8cm',top:'9.7cm'}}>MERN Stack Developer</p>
        <p style={{ fontSize: '0.5cm',color:'#1748a5',position:'absolute',left:'7cm',top:'10.6cm'}}>📍LOCATION</p>
        <p style={{ fontSize: '0.5cm',color:'black',position:'absolute',left:'8.5cm',top:'11.4cm'}}>Vadukarpat, Tamil Nadu - 621651</p>
        <p style={{ fontSize: '0.5cm',color:'#1748a5',position:'absolute',left:'7cm',top:'12cm'}}>📧 EMAIL</p>
        <p style={{ fontSize: '0.5cm',color:'black',position:'absolute',left:'8.5cm',top:'12.7cm'}}>kenvin577@gmail.com</p>
        <p style={{ fontSize: '0.5cm',color:'#1748a5',position:'absolute',left:'7cm',top:'13.4cm'}}>📞 PHONE</p>
        <p style={{ fontSize: '0.5cm',color:'black',position:'absolute',left:'8.5cm',top:'14.1cm'}}>8344797051</p>
        <p style={{ fontSize: '0.5cm',color:'#1748a5',position:'absolute',left:'7cm',top:'14.5cm'}}>🎓 Education</p>
        <p style={{ fontSize: '0.5cm',color:'black',position:'absolute',left:'8.5cm',top:'15.2cm',width:'12cm'}}>BSc Computer Science, St. Joseph's College - Trichy (2024-2027)</p> 
        </div>
        <div style={{ fontSize: '0.5cm',color:'black',position:'absolute',left:'20cm',top:'2cm',width:'15cm'}}>
          <h2 style={{ fontSize: '0.8cm',color:'#1748a5' }}>Summary</h2>
          <p>▶ A motivated second-year BSc Computer Science student with a solid and growing foundation in MERN stack development.</p>
          
          <p>▶Currently enhancing skills in React.js, Node.js, Express.js, and MongoDB. Passionate about applying theoretical knowledge to real-world projects.</p>
          
          <p>▶Seeking an internship opportunity to gain practical experience and further develop technical expertise in full-stack web development.</p>
          <h2 style={{width:'2cm',height:'1cm',fontSize:'0.8cm',color:'#1748a5'}}>Qualities</h2>
          <ul style={{fontSize:'0.5cm',marginTop:'0.3cm'}}>
            <li>Quick Learner</li>
            <li>Self-Motivated</li>
            <li>Problem Solver</li>
          </ul>
        </div>
    </div>
    </>
  )
}

export default About