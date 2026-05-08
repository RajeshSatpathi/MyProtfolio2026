import React from "react";
import "./comon.style.css";
import { projectsData } from "../ProjectData";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Myproject() {
  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section id="project" className="py-16 px-3">
      {/* Header */}
      <div className="text-center mb-12">
        <h1
          className="
          text-3xl md:text-4xl 
          font-bold 
          bg-gradient-to-r 
          from-[#4FCAEB] 
          to-[#2F4FBA] 
          bg-clip-text 
          text-transparent
        "
        >
          My Projects
        </h1>

        <p className="text-gray-400 mt-3 text-sm md:text-base">
          Projects that blend creativity, logic, and real-world impact.
        </p>
      </div>

      {/* Slider */}
      <div className="container mx-auto px-4">
        <Slider {...settings}>
          {projectsData?.map((project) => (
            <div key={project.id} className="px-3">
              <div
                className="
                GlassNav
                rounded-2xl
                overflow-hidden
                border border-white/10
                hover:scale-[1.02]
                transition-all duration-300
                h-full
                     
              "
              >
                {/* Project Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="
                    w-full 
                    h-45
                    object-cover
                  "
                />

                {/* Content */}
                <div className="p-5">
                  <h2 className="text-white text-xl font-semibold">
                    {project.title}
                  </h2>

                  <h4 className="text-gray-400 text-sm mt-1">
                    {project.subtitle}
                  </h4>

                  <span className="text-blue-400 text-sm block mt-2">
                    {project.timeStamp}
                  </span>

                  <span
                    className="
                    inline-block
                    bg-green-500/20
                    text-green-400
                    text-xs
                    px-3
                    py-1
                    rounded-full
                    mt-3
                  "
                  >
                    {project.category}
                  </span>

                  <p
                    className="
                    text-gray-400
                    text-sm
                    leading-6
                    mt-4
                   h-15
                  "
                  >
                    {project.description}
                  </p>

                  {/* Buttons */}
                  <div className="flex justify-between items-center mt-5">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="
                        text-purple-400
                        font-medium
                        hover:text-purple-300
                      "
                    >
                      Live Demo
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="
                        text-green-400
                        font-medium
                        hover:text-green-300
                      "
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}

export default Myproject;