import React from 'react'
import homeimg from './assets/home.png'
import aboutimg from './assets/about.png'
import skillsimg from './assets/skills.png'
import projectsimg from './assets/project.png'
import educationimg from './assets/education.png'
import certificationsimg from './assets/certificate.png'
import contactimg from './assets/contect.png'
import filename from './assets/filename.png'
import { useNavigate } from 'react-router-dom';
function Navbar() {
  const navigate = useNavigate();
  return (
    <div id='divnav'>
      <div id='modules'>
        <img id='filename' src={filename} alt="Profile" />
        <p id='pname'>J.Kenvin Jose Roys</p>
        <p id='pprof'>MERN Stack Developer</p>
        <hr></hr>
        <div id='hover'><div id='homedivn' ><img id="homeimgn" src={homeimg} alt="Home" /></div><h3 onClick={() => navigate('/Home')}>Home</h3></div>
       <div id='hover'><div id='aboutdivn'><img id="aboutimgn" src={aboutimg} alt="Home" /></div><h3 onClick={() => navigate('/About')}>About me</h3></div> 
        <div id='hover'><div id='skillsdivn'><img id="skillsimgn" src={skillsimg} alt="Home" /></div><h3 onClick={() => navigate('/Skills')}>Skills</h3></div>
       <div id='hover'><div id='projectsdivn'><img id="projectsimgn" src={projectsimg} alt="Home" /></div> <h3 onClick={() => navigate('/Projects')}>Projects</h3></div>
       <div id='hover'><div id='educationdivn'><img id="educationimgn" src={educationimg} alt="Home" /></div> <h3 onClick={() => navigate('/Education')}>Education</h3></div>
        <div id='hover'><div id='contactdivn'><img id="contactimgn" src={contactimg} alt="Home" /></div><h3 onClick={() => navigate('/Contact')}>Contact Info</h3></div>
    </div>
    </div>
  )
}

export default Navbar