import React from 'react'
import Navbar from './Navbar'
import email from './assets/email.png'
import phone from './assets/phone.png'
import linkedin from './assets/linkedin.png'
import next from './assets/next.png'
import github from './assets/github.png'
import location from './assets/location.png'
function Contact() {
  return (
    <>
     <Navbar/>
     <div style={{paddingTop:'2cm',backgroundColor:'#F1EFE8',height:'19.7cm',width:'100%'}}>
      <p style={{position:'absolute',left:'7cm',top:'0cm',fontSize:'1.2cm',fontWeight:'bold',color:'gold'}}>Contact</p>
      <div id='conntacts'>
        <div id='hov' style={{position:'absolute',left:'7cm',top:'4cm',borderRadius:'10px',width:'10cm',height:'3cm',backgroundColor:'#fcfbfb',border:'2px solid #ccbebe'}} onClick={() => window.open('mailto:kenvin577@gmail.com')}>
          <div style={{width:'1.5cm',height:'1.5cm',backgroundColor:'#d4d1d1',borderRadius:'10px',position:'absolute',left:'0.5cm',top:'0.75cm'}}>
            <img src={email} alt='email' style={{width:'1cm',height:'1cm',position:'absolute',left:'0.25cm',top:'0.25cm'}}/>
          </div>
          <p style={{position:'absolute',left:'2.5cm',top:'-0.1cm',fontSize:'0.7cm',fontWeight:'bold'}}>Email</p>
          <p style={{position:'absolute',left:'2.5cm',top:'0.9cm',fontSize:'0.6cm'}}>kenvin577@gmail.com</p>
        </div>
        <div id='hov' style={{position:'absolute',left:'7cm',top:'10cm',borderRadius:'10px',width:'10cm',height:'3cm',backgroundColor:'#fcfbfb',border:'2px solid #ccbebe'}}>
          <div style={{width:'1.5cm',height:'1.5cm',backgroundColor:'#d4d1d1',borderRadius:'10px',position:'absolute',left:'0.5cm',top:'0.75cm'}}>
            <img src={phone} alt='phone' style={{width:'1cm',height:'1cm',position:'absolute',left:'0.25cm',top:'0.25cm'}}/>
          </div>
          <p style={{position:'absolute',left:'2.5cm',top:'-0.1cm',fontSize:'0.7cm',fontWeight:'bold'}}>Phone</p>
          <p style={{position:'absolute',left:'2.5cm',top:'0.9cm',fontSize:'0.6cm'}}>8344797051</p>
        </div>
         <div id='hov' style={{position:'absolute',left:'7cm',top:'16cm',borderRadius:'10px',width:'10cm',height:'3cm',backgroundColor:'#fcfbfb',border:'2px solid #ccbebe'}}>
          <div style={{width:'1.5cm',height:'1.5cm',backgroundColor:'#d4d1d1',borderRadius:'10px',position:'absolute',left:'0.5cm',top:'0.75cm'}}>
            <img src={linkedin} alt='linkedin' style={{width:'1cm',height:'1cm',position:'absolute',left:'0.25cm',top:'0.25cm'}}/>
          </div>
          <p style={{position:'absolute',left:'2.5cm',top:'0.4cm',fontSize:'0.7cm',fontWeight:'bold'}}>LinkedIn</p>
          <button style={{position:'absolute',left:'6cm',top:'1cm',fontSize:'0.5cm',backgroundColor:'blue',color:'white',border:'none',padding:'0.2cm',borderRadius:'0.2cm',width:'3.5cm'}} onClick={() => window.open('https://www.linkedin.com/in/kenvin-jose-roys577')}>View Profile</button>
        </div>
        <div id='hov'style={{position:'absolute',left:'20cm',top:'4cm',borderRadius:'10px',width:'10cm',height:'3cm',backgroundColor:'#fcfbfb',border:'2px solid #ccbebe'}} onClick={() => window.open('https://github.com/KJR577')}>
          <div style={{width:'1.5cm',height:'1.5cm',backgroundColor:'#d4d1d1',borderRadius:'10px',position:'absolute',left:'0.5cm',top:'0.75cm'}}>
            <img src={github} alt='github' style={{width:'1cm',height:'1cm',position:'absolute',left:'0.25cm',top:'0.25cm'}}/>
          </div>
          <p style={{position:'absolute',left:'2.5cm',top:'-0.1cm',fontSize:'0.7cm',fontWeight:'bold'}}>GitHub Profile</p>
          <p style={{position:'absolute',left:'2.5cm',top:'1.1cm',fontSize:'0.6cm',borderRadius:'0.2cm'}} onClick={() => window.open('https://github.com/KJR577')}>Explore all Repositories</p>
          <img src={next} alt='next' style={{width:'1cm',height:'1cm',position:'absolute',left:'9cm',top:'1cm'}}/>
        </div>
         </div>
        <div id='hov'  style={{position:'absolute',left:'20cm',top:'10cm',borderRadius:'10px',width:'10cm',height:'3cm',backgroundColor:'#fcfbfb',border:'2px solid #ccbebe'}}>
          <div style={{width:'1.5cm',height:'1.5cm',backgroundColor:'#d4d1d1',borderRadius:'10px',position:'absolute',left:'0.5cm',top:'0.75cm'}}>
            <img src={location} alt='location' style={{width:'1cm',height:'1cm',position:'absolute',left:'0.25cm',top:'0.25cm'}}/>
          </div>
          <p style={{position:'absolute',left:'2.5cm',top:'-0.1cm',fontSize:'0.7cm',fontWeight:'bold'}}>Address</p>
          <p style={{position:'absolute',left:'2.5cm',top:'0.9cm',fontSize:'0.6cm'}}>5/12A, Mallikaipuram-2, Vadukarpet-621651, Trichy</p>
      </div>
    </div>
    
    </>
  )
}

export default Contact