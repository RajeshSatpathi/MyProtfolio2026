import React from 'react'
import circleEffect from "../assets/circleEffect.png"
import projectImg1 from "../assets/projectImg1.png"
import projectImg2 from "../assets/projectImg2.png"
import "./comon.style.css"
import { projectsData } from '../ProjectData'
function Myproject() {
    return (
        <div id='project'>
            {/* header */}
            <div className='text-center my-4 ' >
                <h1 className='text-2xl font-bold bg-gradient-to-r from-[#4FCAEB] to-[#2F4FBA] bg-clip-text text-transparent'>
                    My Project
                </h1>
                <p className='text-gray-500 font-semibold my-2'>
                    “Projects that blend creativity, logic, and real-world impact.”
                </p>
            </div><br /><br />
            {/* content section  */}

            <div className='relative '>
                {/* circle light effect  */}
                {/* <img src={circleEffect} alt="" className='absolute lg:left-30  opacity-40' /> */}
                {/* project section  */}
                <div className='w-full flex justify-center items-center gap-10 flex-wrap' data-aos="fade-down">
                    {
                        projectsData?.map((project, index) => (

                            <div key={index} className='GlassNav w-76 '>
                                <img src={project?.image} alt="" className='mx-auto my-2' />
                                <div className='p-3'>
                                    <h2 className='text-white text-xl'>{project?.title}</h2>
                                    <h4 className='text-gray-500'>{project.subtitle} </h4>
                                    <span className='text-blue-600 '>{project.timeStamp}</span><br />
                                    <span className='bg-green-500 text-white text-xs 
                                     p-1.5 rounded-full '>{project.category}</span>
                                    <p className='text-gray-400 my-3 text-sm'>{project.description}</p>
                                    <div className='flex justify-between'>
                                        <a href={project.github} className='text-purple-400 font-semibold'>Live Demo</a>
                                        <a href={project.github} className='text-green-400 font-semibold'>GitHub</a>
                                    </div>

                                </div>

                            </div>
                        ))
                    }

                </div>
            </div>
        </div>
    )
}

export default Myproject