import React from 'react'
import Img from './assets/filename.png'
import arrow from './assets/arrow.png'
import {useNavigate} from 'react-router-dom'; 
function Dash() {
 const navigate=useNavigate();
  return (
    <>
    <div id='divmaind' >
    <div  id='divheader'></div>
    <h1 id='welcome'>Welcome to MY portfolio</h1>
   <div id='divname'><h1 id='name'>Kenvin Jose Roys.J</h1>
   <h1 id='profe'>-Web Developer</h1></div> 
   <img id='arrow' src={arrow} onClick={() => navigate("/Home")}></img>
    <img src={Img} id='imgpro'></img>
    <div id='divfooter'></div>
  </div>
  </>
  )
}
export default Dash