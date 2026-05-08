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
        <div className="relative container mx-auto h-[700px]  ">
            {/* box light effect  */}
            <div className='md:size-30 bg-linear-to-b from-[#c0392b] to-[#8e44ad] rounded-full blur-3xl absolute top-30 left-15 animate-pulse'></div>
            <div className='md:size-20 bg-linear-to-b from-[#d4fc79] to-[#96e6a1] rounded-full blur-3xl absolute top-30 right-15 animate-pulse'></div>
            <div className='md:size-20 bg-linear-to-b from-[#12c2e9] to-[#c471ed] rounded-full blur-3xl absolute bottom-10 left-15 animate-pulse'></div>
            <div className='md:size-20 bg-[#0f9b0f] rounded-full blur-3xl absolute bottom-10 right-15 animate-pulse'></div>


            <Particles
                className="absolute top-0 left-0 w-full h-full"
                options={ParticalConfig}
                init={particlesInit}
                loaded={particlesLoaded} />

            <div className=" relative z-10  mx-5 flex flex-col items-center justify-center  h-full text-white text-xl">
                    {/* profile image  */}
                <div className='flex items-center justify-center mt-6 '>
                    <img src={profileImg} alt="Profile picture" className='drop-shadow-2xl max-sm:w-42 lg:w-64 md:w-56
                     drop-shadow-cyan-600 ' data-aos="zoom-in" data-aos-duration="1000" loading='lazy' />
                </div>
                    {/* heading content */}
                <div className='text-center' data-aos="zoom-in" data-aos-duration="1000">
                    <h3 className='mt-4'>Hi , I'm Rajesh Satpathi</h3>
                    <h1 className='xl:text-6xl  lg:text-5xl text-3xl font-bold bg-linear-to-r 
                     from-[#4FCAEB] to-[#2F4FBA] hover:from-blue-700
                    bg-clip-text text-transparent'>Frontend Developer</h1>
                    <p className='lg:text-md  my-1.5 text-gray-400'>
                        Passionate about building high-quality digital products with clean code, seamless UI, <br />
                        and continuous learning in modern web development.
                    </p>
                    <a href={ResumeNew} download>
                        <button className='py-1.5 px-6 rounded-3xl shadow-2xl
                         shadow-cyan-500 bg-linear-to-r from-[#3868C0] to-[#B3A3D2]
                            text-sm cursor-pointer my-1'>
                            Download CV
                        </button>
                    </a><br />
                    {/* social media links */}
                    <div className='flex justify-center gap-4 my-3'>
                        <a href="https://www.linkedin.com/in/rajesh-satpathi-074558218" target="_blank" rel="noopener noreferrer">
                            <img src={linkndin} alt="LinkedIn" />
                        </a>

                        <img src={insta} alt="" />
                        <img src={facebook} alt="" />
                        <img src={whatsapp} alt="" />

                    </div>
                </div>


            </div>
        </div>
    )
}

export default Hero 