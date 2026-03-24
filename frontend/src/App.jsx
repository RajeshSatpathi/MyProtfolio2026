import React, { useEffect } from 'react'
import Navbar from './Component/Navbar'
import Hero from './Component/Hero'
import aos from "aos"
import 'aos/dist/aos.css';
import AboutMe from './Component/AboutMe';
import MySkill from './Component/MySkill';
import Myproject from './Component/Myproject';
import MyEducation from './Component/MyEducation';
import Contact from './Component/Contact';
import MyCertificate from './Component/MyCertificate';
import Footer from './Component/Footer';


function App() {
      useEffect(() => {
          aos.init({
              offset: 200,
              duration: 500,
              easing: 'ease-in-sine',
              delay: 200,
          });
  
      }, [])
  return (
    <>
      <Navbar />
      <Hero/>
      <AboutMe/> <br /><br /> <br />
      <MySkill/><br /><br />
      <Myproject/>
      <br /><br /><br />
      <MyEducation/><br /><br />
      <MyCertificate/><br /><br />
      <Contact/><br /><br /><br />
      <Footer/>
    </>
  )
}

export default App