import React from 'react'
import Navbar from './Navbar'
import profimg from './assets/filename.png'
function About() {
  return (
    <>
    <div style={{ backgroundColor: '#F1EFE8', height: '21.7cm',width:'100%',color:'black'}}>
        <Navbar />
        <div>
        <p style={{ fontSize: '0.7cm',color:'rgb(129, 201, 207)',position:'absolute',left:'8cm'}}>Who I am</p>   
        <h2 style={{ fontSize: '1cm',color:'gold',position:'absolute',left:'8cm',top:'0.7cm'}}>About Me</h2>
        <img src={profimg} style={{width:'9cm',height:'8.5cm',borderRadius:'4.5cm',position:'absolute',left:'9cm',top:'2.8cm'}}></img>
        <p style={{ fontSize: '0.6cm',color:'black',position:'absolute',left:'11cm',top:'10.9cm'}}>J.Kenvin Jose Roys</p>
        <p style={{ fontSize: '0.6cm',color:'black',position:'absolute',left:'10.3cm',top:'11.6cm'}}>MERN Stack Developer</p>
        <p style={{ fontSize: '0.6cm',color:'#1748a5',position:'absolute',left:'8cm',top:'12.4cm'}}>📍LOCATION</p>
        <p style={{ fontSize: '0.6cm',color:'black',position:'absolute',left:'10cm',top:'13.3cm'}}>Vadukarpat, Tamil Nadu - 621651</p>
        <p style={{ fontSize: '0.6cm',color:'#1748a5',position:'absolute',left:'8cm',top:'14cm'}}>📧 EMAIL</p>
        <p style={{ fontSize: '0.6cm',color:'black',position:'absolute',left:'10cm',top:'14.9cm'}}>kenvin577@gmail.com</p>
        <p style={{ fontSize: '0.6cm',color:'#1748a5',position:'absolute',left:'8cm',top:'15.7cm'}}>📞 PHONE</p>
        <p style={{ fontSize: '0.6cm',color:'black',position:'absolute',left:'10cm',top:'16.7cm'}}>8344797051</p>
        <p style={{ fontSize: '0.6cm',color:'#1748a5',position:'absolute',left:'8cm',top:'17.7cm'}}>🎓 EDUCATION</p>
        <p style={{ fontSize: '0.6cm',color:'black',position:'absolute',left:'10cm',top:'19cm',width:'12cm'}}>BSc Computer Science, St. Joseph's College - Trichy (2024-2027)</p> 
        </div>
        <div style={{ fontSize: '0.6cm',color:'black',position:'absolute',left:'25cm',top:'4cm',width:'15cm'}}>
          <h2 style={{ fontSize: '0.9cm',color:'#1748a5' }}>Summary</h2>
          <p>▶ A motivated second-year BSc Computer Science student with a solid and growing foundation in MERN stack development.</p>
          
          <p>▶Currently enhancing skills in React.js, Node.js, Express.js, and MongoDB. Passionate about applying theoretical knowledge to real-world projects.</p>
          
          <p>▶Seeking an internship opportunity to gain practical experience and further develop technical expertise in full-stack web development.</p>
          <h2 style={{width:'2cm',height:'1cm',fontSize:'1cm',color:'#1748a5'}}>Qualities</h2>
          <ul style={{fontSize:'0.7cm',marginTop:'1cm'}}>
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