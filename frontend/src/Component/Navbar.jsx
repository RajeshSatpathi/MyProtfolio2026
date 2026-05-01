import React, { useState } from 'react'
import "./comon.style.css"
   import {Link} from "react-scroll";
function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <nav className='GlassNav container mx-auto p-2.5  flex justify-between items-center pt-4 relative lg:w-[97%] md:w-[95%]'>

            {/* Logo */}
            <div>
                <h2 className='text-cyan-600  text-xl font-semibold bg-cyan-300 rounded-full px-2 py-1.5'>
                 RS  
                </h2>
            </div>

            {/* Desktop Menu */}
         

            <ul className="hidden lg:flex text-white text-lg space-x-5">
                <li>
                    <Link to="home" smooth={true} duration={500} className="cursor-pointer hover:text-cyan-400">
                        Home
                    </Link>
                </li>
                <li>
                    <Link to="about" smooth={true} duration={500} className="cursor-pointer hover:text-cyan-400">
                        About
                    </Link>
                </li>
                <li>
                    <Link to="project" smooth={true} duration={500} className="cursor-pointer hover:text-cyan-400">
                        Project
                    </Link>
                </li>
                   <li>
                    <Link to="skill" smooth={true} duration={500} className="cursor-pointer hover:text-cyan-400">
                        Skill
                    </Link>
                </li>
                    <li>
                    <Link to="certificate" smooth={true} duration={500} className="cursor-pointer hover:text-cyan-400">
                        Certificate
                    </Link>
                </li>
                <li>
                    <Link to="contact" smooth={true} duration={500} className="cursor-pointer hover:text-cyan-400">
                        Contact
                    </Link>
                </li>
            </ul>

            {/* Desktop Button */}
            <div className='hidden lg:block'>
                <a href='https://github.com/RajeshSatpathi' className='cursor-pointer px-6 py-2
                 rounded-3xl text-white bg-linear-to-r  from-cyan-600 to-blue-700 hover:from-blue-700
                  hover:to-cyan-600 transition-all duration-300 shadow-2xl'>
                    GitHub
                </a>
            </div>

            {/* Hamburger Icon */}
            <div className='lg:hidden text-white text-2xl cursor-pointer' onClick={() => setMenuOpen(!menuOpen)}>
                ☰
            </div>

            {/* Mobile Menu */}
            <div
                className={`absolute top-16 right-0 w-[50%] border z-20  bg-linear-to-r  from-[#4C139A] to-[#421C71] text-white 
                flex flex-col items-center space-y-4 py-4 lg:hidden border-none h-screen
                transform transition-all duration-300 ease-in-out list-none
                ${menuOpen ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0 pointer-events-none'}`}
            >
              <li>
                    <Link to="home"  onClick={() => setMenuOpen(!menuOpen)} smooth={true}  duration={500} className="cursor-pointer hover:text-cyan-400">
                        Home
                    </Link>
                </li>
                <li>
                    <Link to="about"  onClick={() => setMenuOpen(!menuOpen)} smooth={true} duration={500} className="cursor-pointer hover:text-cyan-400">
                        About
                    </Link>
                </li>
                <li>
                    <Link to="project"  onClick={() => setMenuOpen(!menuOpen)} smooth={true} duration={500} className="cursor-pointer hover:text-cyan-400">
                        Project
                    </Link>
                </li>
                   <li>
                    <Link to="skill"  onClick={() => setMenuOpen(!menuOpen)} smooth={true} duration={500} className="cursor-pointer hover:text-cyan-400">
                        Skill
                    </Link>
                </li>
                    <li>
                    <Link to="certificate"  onClick={() => setMenuOpen(!menuOpen)} smooth={true} duration={500} className="cursor-pointer hover:text-cyan-400">
                        Certificate
                    </Link>
                </li>
                <li>
                    <Link to="contact"  onClick={() => setMenuOpen(!menuOpen)} smooth={true} duration={500} className="cursor-pointer hover:text-cyan-400">
                        Contact
                    </Link>
                </li>

                <a href='https://github.com/RajeshSatpathi' className='cursor-pointer px-6 py-2
                 rounded-3xl text-white bg-linear-to-r  from-cyan-600 to-blue-700 hover:from-blue-700
                  hover:to-cyan-600 transition-all duration-300 shadow-2xl'>
                    GitHub
                </a>
            </div>
        </nav>
    )
}

export default Navbar