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
    <div className='container mx-auto my-5 p-5  '>

      {/* content section  */}
      <div data-aos="zoom-in" className='grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2  p-3 
       rounded-3xl bg-linear-to-r  from-[#4C139A] to-[#421C71] '>

        <div className='flex items-center justify-center' >
          <img src={contactImg} alt="about image" className='max-sm:w-48 lg:w-58 drop-shadow-xl  ' loading='lazy' />
        </div>


        <div className='p-3' >
          <h3 className='text-white font-semibold text-xl uppercase'>About Me</h3>
          <p className='text-gray-500 text-sm mt-3 text-justify leading-5'>
            Frontend Developer specializing in React.js and Next.js with hands-on experience in building responsive, scalable,
            and user-focused web applications. Skilled in modern frontend technologies, RESTful API integration, and full
            stack development fundamentals. Seeking an entry-level frontend developer role to contribute to high-quality digital
            products while continuously learning and growing in a collaborative development environment.
          </p>
  
        </div>


      </div>
    </div>
  )
}

export default AboutMe