import React, { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import { getSkillParticlesConfig } from "./ParticalJs/SkillParticalConfig";
import frontend from "../assets/frontend.png"
import backend from "../assets/backend.png"
import others from "../assets/others.png"

function MySkill() {
  const SkillData = [
  {
    "id": 1,
    "name": "HTML5",
    "image": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
  },
  {
    "id": 2,
    "name": "CSS3",
    "image": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
  },
  {
    "id": 3,
    "name": "JavaScript",
    "image": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
  },
  {
    "id": 4,
    "name": "TypeScript",
    "image": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"
  },
  {
    "id": 5,
    "name": "React.js",
    "image": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
  },
  {
    "id": 6,
    "name": "Next.js",
    "image": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg"
  },
  {
    "id": 7,
    "name": "Tailwind CSS",
    "image": "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg"
  },
  {
    "id": 8,
    "name": "Bootstrap 5",
    "image": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg"
  },
  {
    "id": 9,
    "name": "Shadcn/UI",
    "image": "https://ui.shadcn.com/apple-touch-icon.png"
  },
  {
    "id": 10,
    "name": "Redux Toolkit",
    "image": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg"
  },
  {
    "id": 11,
    "name": "RTK Query",
    "image": "https://redux-toolkit.js.org/img/redux.svg"
  },
  {
    "id": 12,
    "name": "Context API",
    "image": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
  },
  {
    "id": 13,
    "name": "Node.js",
    "image": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
  },
  {
    "id": 14,
    "name": "Express.js",
    "image": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg"
  },
  {
    "id": 15,
    "name": "MongoDB",
    "image": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
  },
  {
    "id": 16,
    "name": "Mongoose",
    "image": "https://avatars.githubusercontent.com/u/7552965?s=200&v=4"
  },
  {
    "id": 17,
    "name": "Git",
    "image": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
  },
  {
    "id": 18,
    "name": "GitHub",
    "image": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
  },
  {
    "id": 19,
    "name": "Postman",
    "image": "https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg"
  },
  {
    "id": 20,
    "name": "Firebase",
    "image": "https://www.vectorlogo.zone/logos/firebase/firebase-icon.svg"
  },
  {
    "id": 21,
    "name": "Figma",
    "image": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"
  },
  {
    "id": 22,
    "name": "npm",
    "image": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg"
  },
  {
    "id": 23,
    "name": "Vite",
    "image": "https://vitejs.dev/logo.svg"
  },
  {
    "id": 24,
    "name": "VS Code",
    "image": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg"
  },
  {
    "id": 25,
    "name": "RESTful APIs",
    "image": "https://cdn-icons-png.flaticon.com/512/2165/2165004.png"
  },
  {
    "id": 26,
    "name": "JWT Authentication",
    "image": "https://jwt.io/img/pic_logo.svg"
  },


 
]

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
            <div className='relative w-full  bg-gray-900 overflow-hidden rounded-xl p-5'>

                <Particles
                    id="skillParticles"
                    init={particlesInit}
                    options={getSkillParticlesConfig()}
                    className="absolute inset-0"
                />

                {/* content */}
                <div className="relative flex flex-wrap justify-between gap-5 container mx-auto items-center my-10">
              
                    {
                        SkillData.map((tech)=>(
                            <div className="bg-gray-800 w-30 flex justify-center 
                            p-2 text-center rounded
                            flex-col items-center" data-aos="zoom-in" duration="1000">
                                <img src={tech?.image} alt="" className="size-8" />
                                <br />
                                <h2 className="text-white text-sm">{tech?.name}</h2>
                            </div>
                        ))
                    }

                </div>

            </div>
        </div>
    );
}

export default MySkill;