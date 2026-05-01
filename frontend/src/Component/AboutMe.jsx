import React from 'react'
import contactImg from "../assets/contactImg.png"
import mern from "../assets/mern.png"

function AboutMe() {
  const skillData = [
    {
      id: 1,
      name: "javascript"
    },
    {
      id: 2,
      name: "react.js"
    },
    {
      id: 3,
      name: "redux toolkit"
    },
    {
      id: 4,
      name: "node js"
    },
    {
      id: 5,
      name: "express js"
    },
    {
      id: 6,
      name: "mongoDb"
    },
    {
      id: 7,
      name: "mongoose"
    },
    {
      id: 8,
      name: "cloudinary"
    },
    {
      id: 9,
      name: "html"
    },
    {
      id: 10,
      name: "css"
    },
    {
      id: 11,
      name: "bootstrap"
    },

    {
      id: 12,
      name: "tailwind"
    },
    {
      id: 13,
      name: "figma"
    },
    {
      id: 14,
      name: "github"
    },
       {
      id: 15,
      name: "typescript"
    },
       {
      id: 16,
      name: "Next Js"
    },
       {
      id: 17,
      name: "partical js "
    },
       {
      id: 18,
      name: "animation"
    },
  ]

  return (
    <div className=' container mx-auto my-5 p-5 '>

      {/* content section  */}
      <div data-aos="zoom-in" className='grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-2 p-3 
       rounded-3xl bg-linear-to-r  from-[#4C139A] to-[#421C71]'>

        <div className='flex items-center justify-center' >
          <img src={contactImg} alt="about image" className='max-sm:w-48 lg:w-76 ' loading='lazy'/>
        </div>


        <div className='' >
          <h3 className='text-white font-semibold text-xl uppercase'>About Me</h3>
          <p className='text-gray-500 text-sm my-2  '>
            Frontend Developer specializing in React.js and MERN stack, experienced in building scalable, responsive web ap plications with REST API integration, Stripe payments, state management, and role-based dashboards..
            Started with JavaScript, and gradually mastered MongoDB, Express, React, and Node.js to become a full-stack developer. I enjoy solving real-world problems through code.
          </p> 
          <div >
            {
              skillData.map((data)=>(
            <button key={data.id} className='border border-gray-600 text-gray-300 text-sm py-1 m-1 rounded-3xl px-3'>#{data.name}</button>

              ))
            }
          </div>
          <div className='w-62 h-30 '>
            <h2 className='text-blue-400 my-2 font-semibold'>MERN STACK</h2> 
          <img src={mern} alt="" className='' />

          </div>
        </div>


      </div>
    </div>
  )
}

export default AboutMe