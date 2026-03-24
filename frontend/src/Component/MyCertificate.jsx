import React from 'react'
import circleEffect from "../assets/circleEffect.png"
import projectImg1 from "../assets/projectImg1.png"
import projectImg2 from "../assets/projectImg2.png"
import c1 from "../assets/c1.png"
import c2 from "../assets/c2.png"

import c3 from "../assets/c3.png"

import "./comon.style.css"
import { projectsData } from '../ProjectData'
function MyCertificate() {
    const data = [
        {
            id:1,
            image:c1,
            name:"Frontend Developer (React js)",
            organization:"HackerRank",
            timeline:"sep 2025",
            viewLink:"https://www.hackerrank.com/certificates/cb0d7c5df275"
        },
         {
            id:2,
            image:c2,
            name:"React js Developer",
            organization:"SimplilearnSkillUp",
            timeline:"march 2025",
            viewLink:"https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIxNzI1IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvNzk5OTY3MV84MzQ0MDAxMTc0MTE3NzA4MTcxMi5wbmciLCJ1c2VybmFtZSI6IlJhamVzaCBzYXRwYXRoaSJ9&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion&referrer=https%3A%2F%2Flms.simplilearn.com%2Fdashboard%2Fcertificate&%24web_only=true&_branch_match_id=1534248671068847167&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXL87MLcjJ1EssKNDLyczL1k%2FVN%2FA2KjVzMSv2iUqyrytKTUstKsrMS49PKsovL04tsvUBqkpN8cwDANQ0u%2BZBAAAA"
        }
        ,
         {
            id:3,
                image:c3,
            name:"Javascript Developer",
            organization:"HackerRank",
            timeline:"sep 2025",
            viewLink:"https://www.hackerrank.com/certificates/6c6bdef87361"
        }
    ]
    return (
        <div id='certificate'>
            {/* header */}
            <div className='text-center my-4 ' >
                <h1 className='text-2xl font-bold bg-gradient-to-r from-[#4FCAEB] to-[#2F4FBA] bg-clip-text text-transparent'>
                    My Certificates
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
                        data?.map((data, index) => (

                            <div key={index} className='GlassNav w-76 '>
                                <img src={data?.image} alt="" className='mx-auto my-2' />
                                <div className='p-3'>
                                    <h2 className='text-white text-xl'>{data?.name}</h2>
                                    <h4 className='text-gray-500'>{data.organization} </h4>
                                    <span className='text-blue-600'>{data.timeline}</span><br />
                                    <div className='flex justify-between'>
                                        <a href={data.viewLink} className='text-purple-400 font-semibold'>Live Demo</a>
                                        <a href={data.viewLink} className='text-green-400 font-semibold'>GitHub</a>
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

export default MyCertificate