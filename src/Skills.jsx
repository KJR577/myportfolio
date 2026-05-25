import React from 'react'
import Navbar from './Navbar'
import html from './assets/html.png'
import css from './assets/css.png'
import js from './assets/js.png'
import react from './assets/react.png'
import nodejs from './assets/nodejs.png'
import php from './assets/php.png'
import mongodb from './assets/mongodb.png'
import mysql from './assets/mysql.png'
import github from './assets/github.png'
function Skills() {
  let butstyle={
    width:'2.5cm',
    height:'1cm',
    marginLeft:'1cm',
    borderRadius:'0.2cm',
    backgroundColor:'rgba(25,25,25,0.3)'
    
  }
 
  return (
    <>
    <Navbar />
    <div style={{paddingTop:'2cm',backgroundColor:'#F1EFE8',height:'19.7cm',width:'100%'}}>
      <div>
      <h1 style={{position:'absolute',left:'7cm',top:'0cm',color:'gold',fontSize:'1.2cm'}}>Skills</h1>
      <h3 style={{color:'#1748a5',fontSize:'0.8cm',position:'absolute',left:'6.5cm',top:'1cm'}}>Proficiency</h3>
      <div style={{position:'absolute',left:'-1.3cm',top:'-0.4cm'}}><p style={{color:'black',fontSize:'0.6cm',position:'absolute',left:'8.5cm',top:'3cm',width:'20cm'}}>HTML<input type='range' min='0' max='100' value='90'  style={{width:'8cm',position:'absolute',top:'0.1cm',left:'3.5cm',accentColor:'#ec1a1a'}}></input></p><p style={{position:'absolute',left:'21.5cm',top:'2.8cm',fontSize:'0.7cm',color:'black'}}>90%</p></div>
       <div style={{position:'absolute',left:'-1.3cm',top:'-0.4cm'}}><p style={{color:'black',fontSize:'0.6cm',position:'absolute',left:'8.5cm',top:'4.5cm',width:'20cm'}}>CSS<input type='range' min='0' max='100' value='90'  style={{color:'red',backgroundColor:'black',width:'8cm',position:'absolute',top:'0.1cm',left:'3.5cm',accentColor:'#36921f'}}></input></p><p style={{position:'absolute',left:'21.5cm',top:'4.5cm',fontSize:'0.6cm',color:'black'}}>90%</p> </div>
       <div style={{position:'absolute',left:'-1.3cm',top:'-0.4cm'}}><p style={{color:'black',fontSize:'0.6cm',position:'absolute',left:'8.5cm',top:'6cm',width:'20cm'}}>JS<input type='range' min='0' max='100' value='80'  style={{color:'red',backgroundColor:'black',width:'8cm',position:'absolute',top:'0.1cm',left:'3.5cm',accentColor:'#18718b'}}></input></p><p style={{position:'absolute',left:'21.5cm',top:'6cm',fontSize:'0.6cm',color:'black'}}>80%</p></div>
        <div style={{position:'absolute',left:'-1.3cm',top:'-0.4cm'}}><p style={{color:'black',fontSize:'0.6cm',position:'absolute',left:'8.5cm',top:'7.6cm',width:'20cm'}}>React.js<input type='range' min='0' max='100' value='75'  style={{color:'red',backgroundColor:'black',width:'8cm',position:'absolute',top:'0.1cm',left:'3.5cm',accentColor:'#12377c'}}></input></p><p style={{position:'absolute',left:'21.5cm',top:'7.6cm',fontSize:'0.6cm',color:'black'}}>75%</p></div>
        <div style={{position:'absolute',left:'-1.3cm',top:'-0.4cm'}}><p style={{color:'black',fontSize:'0.6cm',position:'absolute',left:'8.5cm',top:'9.4cm',width:'20cm'}}>MongoDB<input type='range' min='0' max='100' value='90'  style={{color:'red',backgroundColor:'black',width:'8cm',position:'absolute',top:'0.1cm',left:'3.5cm',accentColor:'#27107a'}}></input></p><p style={{position:'absolute',left:'21.5cm',top:'9.4cm',fontSize:'0.6cm',color:'black'}}>90%</p></div>
        <div style={{position:'absolute',left:'-1.3cm',top:'-0.4cm'}}><p style={{color:'black',fontSize:'0.6cm',position:'absolute',left:'8.5cm',top:'11.2cm',width:'20cm'}}>PHP<input type='range' min='0' max='100' value='60'  style={{color:'red',backgroundColor:'black',width:'8cm',position:'absolute',top:'0.1cm',left:'3.5cm',accentColor:'#5e116d'}}></input></p><p style={{position:'absolute',left:'21.5cm',top:'11.2cm',fontSize:'0.6cm',color:'black'}}>60%</p></div>     
        <div style={{position:'absolute',left:'-1.3cm',top:'-0.4cm'}}><p style={{color:'black',fontSize:'0.6cm',position:'absolute',left:'8.5cm',top:'12.9cm',width:'20cm'}}>MySQL<input type='range' min='0' max='100' value='75'  style={{color:'red',backgroundColor:'black',width:'8cm',position:'absolute',top:'0.1cm',left:'3.5cm',accentColor:'#811973'}}></input></p><p style={{position:'absolute',left:'21.5cm',top:'12.9cm',fontSize:'0.6cm',color:'black'}}>75%</p></div>         
        <div style={{position:'absolute',left:'-1.3cm',top:'-0.4cm'}}><p style={{color:'black',fontSize:'0.6cm',position:'absolute',left:'8.5cm',top:'14.5cm',width:'20cm'}}>GitHub<input type='range' min='0' max='100' value='90'  style={{color:'red',backgroundColor:'black',width:'8cm',position:'absolute',top:'0.1cm',left:'3.5cm',accentColor:'#69101f'}}></input></p><p style={{position:'absolute',left:'21.5cm',top:'14.5cm',fontSize:'0.6cm',color:'black'}}>90%</p></div> 
        <div style={{position:'absolute',left:'-1.3cm',top:'-0.4cm'}}><p style={{color:'black',fontSize:'0.6cm',position:'absolute',left:'8.5cm',top:'16.3cm',width:'20cm'}}>Node.js<input type='range' min='0' max='100' value='40'  style={{color:'red',backgroundColor:'black',width:'8cm',position:'absolute',top:'0.1cm',left:'3.5cm',accentColor:'#1a1a1a'}}></input></p><p style={{position:'absolute',left:'21.5cm',top:'16.3cm',fontSize:'0.6cm',color:'black'}}>40%</p></div> 
        </div>
        <div style={{position:'absolute',left:'22cm',width:'13cm',height:'19cm',top:'-0.1cm'}}>
          <p style={{fontSize:'0.9cm',position:'absolute',left:'1cm',color:'black',top:'0.2cm'}}>Frontend</p>
          <hr style={{position:'relative',top:'2cm',width:'12cm'}}></hr>
          <div id="frontendbut" style={{position:'relative',top:'2cm',left:'1cm',display:'inline'}}>
          <div style={{width:'3cm',height:'1.3cm',border:'black,2px,solid',textAlign:'center',position:'relative',left:'0cm', top:'0.4cm',borderRadius:'0.2cm'}}><img src={html} style={{width:'0.8cm',height:'0.8cm',position:'absolute',left:'0.1cm',top:'0.30cm'}}></img><p style={{position:'absolute',left:'1cm'}}>HTML</p></div>
          <div style={{width:'3cm',height:'1.3cm',border:'black,2px,solid',textAlign:'center',position:'relative',left:'4cm',bottom:'1cm',borderRadius:'0.2cm'}}><img src={css} style={{width:'0.8cm',height:'0.8cm',position:'absolute',left:'0.1cm',top:'0.30cm'}}></img><p style={{position:'absolute',left:'1cm'}}>CSS</p></div>
          <div style={{width:'3cm',height:'1.3cm',border:'black,2px,solid',textAlign:'center',position:'relative',left:'8cm',bottom:'2.4cm',borderRadius:'0.2cm'}}><img src={js} style={{width:'0.8cm',height:'0.8cm',position:'absolute',left:'0.1cm',top:'0.30cm'}}></img><p style={{position:'absolute',left:'1.5cm'}}>JS</p></div>
          <div style={{width:'3cm',height:'1.3cm',border:'black,2px,solid',textAlign:'center',position:'relative',left:'0cm',bottom:'1cm',borderRadius:'0.2cm'}}><img src={react} style={{width:'0.8cm',height:'0.8cm',position:'absolute',left:'0.1cm',top:'0.30cm'}}></img><p style={{position:'absolute',left:'1cm'}}>React.js</p></div>
          <p style={{color:'black',fontSize:'0.9cm',position:'absolute',left:'0cm',top:'4.8cm'}}>Backend</p>
           <hr style={{position:'relative',top:'1.1cm',right:'1cm'}}></hr>
           <div style={{position:'relative',top:'2cm',left:'0cm',display:'inline'}}>
            <div style={{width:'3cm',height:'1.3cm',border:'black,2px,solid',textAlign:'center',position:'relative',bottom:'0.5cm',borderRadius:'0.2cm'}}><img src={nodejs} style={{width:'0.8cm',height:'0.8cm',position:'absolute',left:'0.1cm',top:'0.30cm'}}></img><p style={{position:'absolute',left:'1cm'}}>Node.js</p></div>
          <div style={{width:'3cm',height:'1.3cm',border:'black,2px,solid',textAlign:'center',position:'relative',left:'4cm',bottom:'1.9cm',borderRadius:'0.2cm'}}><img src={php} style={{width:'0.8cm',height:'0.8cm',position:'absolute',left:'0.1cm',top:'0.30cm'}}></img><p style={{position:'absolute',left:'1cm'}}>PHP</p></div>
          </div>
          <p style={{color:'black',fontSize:'0.9cm',position:'absolute',left:'0cm',top:'9.5cm'}}>Database</p>
          <hr style={{position:'relative',top:'1.8cm',right:'1cm',top:'2.6cm'}}></hr>
          <div style={{position:'relative',top:'2cm',left:'0cm',display:'inline',top:'3cm'}}>
            <div style={{width:'3cm',height:'1.3cm',border:'black,2px,solid',textAlign:'center',position:'relative',borderRadius:'0.2cm'}}><img src={mongodb} style={{width:'0.8cm',height:'0.8cm',position:'absolute',left:'0cm',top:'0.30cm'}}></img><p style={{position:'absolute',left:'1cm'}}>MongoDB</p></div>
          <div style={{width:'3cm',height:'1.3cm',border:'black,2px,solid',textAlign:'center',position:'relative',left:'4cm',bottom:'1.4cm',borderRadius:'0.2cm'}}><img src={mysql} style={{width:'0.8cm',height:'0.8cm',position:'absolute',left:'0.1cm',top:'0.30cm'}}></img><p style={{position:'absolute',left:'1cm'}}>MySQL</p></div>
          <div style={{width:'3cm',height:'1.3cm',border:'black,2px,solid',textAlign:'center',position:'relative',borderRadius:'0.2cm'}}><img src={github} style={{width:'0.8cm',height:'0.8cm',position:'absolute',left:'0.1cm',top:'0.30cm'}}></img><p style={{position:'absolute',left:'1cm'}}>GitHub</p></div>
          </div>
          </div>
        </div>
    </div>
    </>
  )
}
export default Skills