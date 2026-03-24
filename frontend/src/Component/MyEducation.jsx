import React from 'react'
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
// import "./comon.style.css"
function MyEducation() {
    const educationData = [
        {
            id: 1,
            shortText: "MCA",
            degreeName: "Master Of Computer Application",
            under: "University Of Kalyani",
            desc: "Master of Computer Applications (MCA), University of Kalyani — CGPA: 7.77.Gained hands-on experience in coding, project development, and computational problem solving.",
            time: "2022 - 2024"
        },
        {
            id: 2,
            shortText: "BCA",
            degreeName: "Bachelor Of Computer Application",
            under: "Bengal Institute of Science & Technology (BIST) ",
            desc: "Bachelor of Computer Applications (BCA), Sidhu Kanhu Birsha University — CGPA: 8.7 .Gained hands-on experience in coding, project development, and computational problem solving.",
            time: "2018 - 2021"
        },
        {
            id: 3,
            shortText: "HS",
            degreeName: "Higher Secondary Education (H.S)",
            under: "West Bengal Council Of Higher Secondary Education (WBCHSE) ",
            desc: "Bachelor of Computer Applications (BCA), Sidhu Kanhu Birsha University — CGPA: 8.7 .Gained hands-on experience in coding, project development, and computational problem solving.",
            time: "2016 - 2018"
        },


    ]
    return (
        <div id='Education'>
            {/* header */}
            <div className='text-center my-4' >
                <h1 className='text-2xl font-bold bg-gradient-to-r from-[#4FCAEB] to-[#2F4FBA] 
                bg-clip-text text-transparent'>
                    My Educational Journey
                </h1>
                <p className='text-gray-500 font-semibold my-2'>
                    “Projects that blend creativity, logic, and real-world impact.”
                </p>
            </div><br /><br />
            {/* timeline section  */}
            <VerticalTimeline >
                {
                    educationData.map((data) => (
                        <VerticalTimelineElement
                            className="vertical-timeline-element--work "
                            contentStyle={{ background: '#3D3358', color: '#fff', boxShadow: "0px 0px 5px #3D3358" }}
                            contentArrowStyle={{ borderRight: '7px solid  rgb(33, 150, 243)' }}
                            date={data.time}
                            iconStyle={{
                                background: 'rgb(33, 150, 243)',
                                color: '#fff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '12px',
                                fontWeight: 'bold'
                            }}
                            icon={<span>{data.shortText}</span>}
                        >
                            <h3 className="vertical-timeline-element-title">{data.degreeName}</h3>
                            <h4 className="vertical-timeline-element-subtitle">{data.under}</h4>
                            <p className='text-xs text-gray-500'>
                                {data.desc}
                            </p>
                        </VerticalTimelineElement>
                    ))
                }

            </VerticalTimeline>
        </div>
    )
}

export default MyEducation