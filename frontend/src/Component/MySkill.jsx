import React, { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import { getSkillParticlesConfig } from "./ParticalJs/SkillParticalConfig";
import frontend from "../assets/frontend.png"
import backend from "../assets/backend.png"
import others from "../assets/others.png"

function MySkill() {

    const particlesInit = useCallback(async (engine) => {
        await loadSlim(engine);
    }, []);

    return (
        <div className="my-10" id="skill">
            {/* header */}
            <div className='text-center my-4' >
                <h1 className='text-2xl font-bold bg-gradient-to-r from-[#4FCAEB] to-[#2F4FBA] bg-clip-text text-transparent'>
                    My Technical Skills
                </h1>
                <p className='text-gray-500 font-semibold my-2'>
                    Technologies I use to build modern web applications
                </p>
            </div>

            {/* particles section */}
            <div className='relative w-full  bg-gray-900 overflow-hidden rounded-xl'>

                <Particles
                    id="skillParticles"
                    init={particlesInit}
                    options={getSkillParticlesConfig()}
                    className="absolute inset-0"
                />

                {/* content */}
                <div className="relative z-10  grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 place-items-center  my-10 gap-5 text-white" data-aos="fade-up">
                   <img src={frontend} alt="frontend stack" className="h-100" />
                   <img src={backend} alt="backend stack" className="h-100" />
                   <img src={others} alt=" others stack" className="h-100" />


                </div>

            </div>
        </div>
    );
}

export default MySkill;