import React from 'react'

function AboutMe() {
  return (
    <div className=' container mx-auto my-5 '>
      {/* main header  */}
      <div className='text-center my-4'>
        <h1 className='text-2xl font-bold bg-linear-to-r  from-[#4FCAEB] to-[#2F4FBA] hover:from-blue-700
          bg-clip-text text-transparent'>About Me</h1>
      </div>
      <br />
      {/* content section  */}
      <div className='grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-4 p-1 '>
     
          <div className=' rounded bg-linear-to-r  from-[#4C139A] to-[#421C71] p-2.5' data-aos="fade-up">
            <h3 className='text-white font-semibold'>Who I am</h3>
            <p className='text-gray-500  my-2'>
              Frontend Developer specializing in React.js and MERN stack, experienced in building scalable, responsive web ap plications with REST API integration, Stripe payments, state management, and role-based dashboards..
            </p>
          </div>
      

          <div className='rounded bg-linear-to-r  from-[#4C139A] to-[#421C71] p-2.5' data-aos="fade-up">
            <h3 className='text-white font-semibold'>My Journey</h3>
            <p className='text-gray-500  my-2'>
              Started with JavaScript, and gradually mastered MongoDB, Express, React, and Node.js to become a full-stack developer. I enjoy solving real-world problems through code.
            </p>
          </div>
      

      </div>
    </div>
  )
}

export default AboutMe