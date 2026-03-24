import React from 'react'
import contactImg from "../assets/contactImg.png"
function Contact() {
    return (
        <div id='contact'>
            {/* header */}
            <div className='text-center my-4' >
                <h1 className='text-2xl font-bold bg-gradient-to-r from-[#4FCAEB] to-[#2F4FBA] 
                bg-clip-text text-transparent'>
                    My Contact
                </h1>
                <p className='text-gray-500 font-semibold my-2'>
                    “Projects that blend creativity, logic, and real-world impact.”
                </p>
            </div><br /><br />
            <div className='flex justify-center items-center gap-10 my-10 flex-wrap'>
                <img src={contactImg} alt="" className='size-72  animate-bounce ' data-aos="fade-right" />
                <form
                    className="p-4  max-w-3xl "
                    data-aos="fade-up"
                >
                    {/* Name + Email */}
                    <div className="flex flex-col lg:flex-row gap-3">
                        <input
                            type="text"
                            placeholder="Name"
                            className="w-full lg:w-1/2 p-1 px-3 text-sm bg-gradient-to-r from-[#4C139A] to-[#421C71] rounded-3xl text-white outline-none"
                        />
                        <input
                            type="email"
                            placeholder="Email"
                            className="w-full lg:w-1/2 p-1 px-3 text-sm bg-gradient-to-r from-[#4C139A] to-[#421C71] rounded-3xl text-white outline-none"
                        />
                    </div>

                    {/* Message */}
                    <div className="mt-3">
                        <textarea
                            rows={5}
                            placeholder="Message..."
                            className="w-full py-2 px-3 text-sm bg-gradient-to-r from-[#4C139A] to-[#421C71] rounded-3xl text-white outline-none resize-none"
                        ></textarea>
                    </div>

                    {/* Button */}
                    <div className="mt-3 flex justify-start lg:justify-end">
                        <button
                            className="py-2 px-6 text-sm bg-gradient-to-r from-[#4C139A] to-[#421C71] rounded-3xl text-white"
                        >
                            Send Message
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Contact