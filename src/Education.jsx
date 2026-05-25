import React from 'react'
import Navbar from './Navbar'
import eduimg from './assets/educationne.png'
function Education() {
  return (
    <>
     <Navbar/>
   <div style={{paddingTop:'2cm',backgroundColor:'#F1EFE8',height:'19.7cm',width:'100%'}}>
     <h1 style={{fontSize:'1.2cm',position:'absolute',top:'0cm',bottom:'0.5cm',position:'absolute',left:'7cm',color:'gold'}}>Education</h1>
     <div id="" style={{backgroundColor:'#fcfbfb',position:'absolute',left:'7cm',top:'3cm',width:'11cm',height:'13cm',borderRadius:'0.5cm',border:'2px solid #e4d1d104'}}>
      <p style={{fontSize:'0.7cm',position:'absolute',top:'0cm',bottom:'0.5cm',left:'0.4cm',color:'#202de4f6',bottom:'1cm'}}>TIMELINE</p>
      <p style={{fontSize:'0.6cm',position:'absolute',top:'1cm',left:'0.2cm',color:'#188b8f'}}>🗓️2024 - present</p>
      <p style={{fontSize:'0.6cm',position:'absolute',top:'2.2cm',left:'0.4cm',color:'#382020'}}>BSc Computer Science</p>
      <p style={{fontSize:'0.5cm',position:'absolute',top:'3.2cm',left:'0.4cm',color:'black'}}>St. Joseph's College (Autonomous), Tiruchirappalli</p>
      <p style={{fontSize:'0.5cm',position:'absolute',top:'4.3cm',left:'0.4cm',color:'black'}}>▶Currently in second year, building expertise in MERN stack development and core computer science fundamentals.</p>
       <p style={{fontSize:'0.6cm',position:'absolute',top:'6.5cm',left:'0.2cm',color:'#188b8f'}}>🗓️2021 - 2024</p>
       <p style={{fontSize:'0.6cm',position:'absolute',top:'7.3cm',left:'0.4cm',color:'#462828'}}>Dalmia Higher Secondary School - Dalmiapuram</p>
       <p style={{fontSize:'0.5cm',position:'absolute',top:'8.8cm',left:'0.4cm',color:'black'}}>Tamil Nadu State Board</p>
       <p style={{fontSize:'0.5cm',position:'absolute',top:'9.5cm',left:'0.4cm',color:'black'}}>▶Completed 10 and +2 with Computer Science as a core subject, developing early interest in programming.</p>
     </div>
     <div id="" style={{backgroundColor:'#fcfbfb',position:'absolute',left:'20.5cm',top:'3cm',width:'11cm',height:'13cm',borderRadius:'0.5cm',border:'2px solid #e4d1d104'}}>
      <div style={{width:'2cm',height:'2cm',position:'absolute',left:'4.5cm',top:'0.4cm',backgroundColor:'rgba(25,25,25,0.4)',borderRadius:'0.5cm'}}><img src={eduimg} alt="Education" style={{width:'100%',height:'100%',borderRadius:'0.5cm'}}></img></div>
      <p style={{fontSize:'0.6cm',position:'absolute',top:'2.5cm',left:'0.3cm',color:'#382020',fontWeight:'bold'}}>Bachelor of Science — Computer Science</p>
      <p style={{fontSize:'0.5cm',position:'absolute',top:'3.5cm',left:'0.3cm',color:'black'}}>St. Joseph's College (Autonomous), Tiruchirappalli</p>
      <p style={{fontSize:'0.5cm',position:'absolute',top:'4.5cm',left:'0.4cm',color:'black'}}>🗓️Duration : 2024 - 2027</p>
      <p style={{fontSize:'0.5cm',position:'absolute',top:'5.5cm',left:'0.4cm',color:'black'}}>📍Tiruchirappalli, Tamil Nadu</p>
      <p style={{fontSize:'0.5cm',position:'absolute',top:'6.5cm',left:'0.4cm',color:'black'}}>📚Year 2 of 3 — In Progress</p>
      <p style={{fontSize:'0.6cm',position:'absolute',top:'7.9cm',left:'0.4cm',color:'black'}}>Subjects:</p>
      <ul style={{position:'absolute',top:'8.9cm',left:'0.6cm',color:'black',fontSize:'0.5cm',marginTop:'0.5cm'}}>
        <li>Data Structures and Algorithms</li>
        <li>Database Management Systems</li>
        <li>Problem Solving Techniques</li>
        <li>Discrete Mathematics</li>
        <li>Digital computer fundamentals and Microprocessor</li>
      </ul>
     </div>
    </div>
    </>
  )
}

export default Education