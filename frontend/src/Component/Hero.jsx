import React, { useEffect } from 'react'
import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import profileImg from "../assets/profileImg.png"
import linkndin from "../assets/linkndin.png"
import insta from "../assets/insta.png"
import facebook from "../assets/facebook.png"
import whatsapp from "../assets/whatsapp.png"
import { ParticalConfig } from './ParticalJs/ParticalConfig';
import ResumeNew from "../assets/ResumeNew.pdf"

function Hero() {

    const particlesInit = useCallback(async engine => {

        await loadSlim(engine);
    }, []);

    const particlesLoaded = useCallback(async container => {
        await console.log(container);
    }, []);
    return (
        <div className="relative container mx-auto h-[600px]  ">

            <Particles
                className="absolute top-0 left-0 w-full h-full"
                options={ParticalConfig}
                init={particlesInit}
                loaded={particlesLoaded} />

            <div className="relative z-10 mx-5   flex  justify-between items-center max-sm:flex-wrap-reverse h-full text-white text-xl">
                <div className='' data-aos="fade-right">
                    <h3>Hi , I'm Rajesh Satpathi</h3>
                    <h1 className='xl:text-5xl  lg:text-4xl text-3xl font-bold bg-linear-to-r 
                     from-[#4FCAEB] to-[#2F4FBA] hover:from-blue-700
                    bg-clip-text text-transparent'>Frontend Developer</h1>
                    <p className='lg:text-md  my-1.5 text-gray-400'>
                        I Design and develop Responsive websites <br /> that deliver smooth and engaging user
                        expreiences
                    </p>
                    <a href={ResumeNew} download>
                        <button className='py-1.5 px-6 rounded-3xl shadow-2xl
                         shadow-cyan-500 bg-linear-to-r from-[#3868C0] to-[#B3A3D2]
                            text-sm cursor-pointer my-1'>
                            Download CV
                        </button>
                    </a><br />
                    <div className='flex gap-4 my-3'>
                        <a href="https://www.linkedin.com/in/rajesh-satpathi-074558218" target="_blank" rel="noopener noreferrer">
                            <img src={linkndin} alt="LinkedIn" />
                        </a>

                        <img src={insta} alt="" />
                        <img src={facebook} alt="" />
                        <img src={whatsapp} alt="" />

                    </div>
                </div>
                {/* //image section  */}
                <div className='flex items-center justify-center  w-100 '>
                    <img src={profileImg} alt="" className='drop-shadow-2xl max-sm:w-42 lg:w-64 md:w-56
                     drop-shadow-cyan-600 ' data-aos="fade-left" />
                </div>
            </div>
        </div>
    )
}

export default Hero 