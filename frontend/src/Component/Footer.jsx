import React from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#4C139A] to-[#2F4FBA] text-white mt-10">
      
      {/* Top Section */}
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* Brand */}
        <div>
          <h2 className="text-xl font-bold">MyPortfolio</h2>
          <p className="text-sm text-gray-200 mt-2">
            Building modern, responsive, and user-friendly web experiences.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-1 text-sm text-gray-200">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">Projects</a></li>
            <li><a href="#" className="hover:text-white">Education</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Connect</h3>
          <div className="flex gap-4 mt-2 text-xl">
            <a href="https://github.com/RajeshSatpathi" className="hover:scale-110 transition">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/rajesh-satpathi-074558218" className="hover:scale-110 transition">
              <FaLinkedin />
            </a>
            <a href="#" className="hover:scale-110 transition">
              <FaTwitter />
            </a>
          </div>
        <span> Email Address : rajeshsatpathi000@gmail.com</span> 
        </div>

      </div>

      {/* Divider */}
      <div className="border-t border-white/20"></div>

      {/* Bottom Section */}
      <div className="text-center py-4 text-sm text-gray-200">
        © {new Date().getFullYear()} MyPortfolio. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;