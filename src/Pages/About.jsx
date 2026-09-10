import React from 'react'
import Navbar from '../Components/Navbar'
import TopContactBar from '../Components/TopContactBar'
import Footer from '../Components/Footer'
import Homeimg from '../Images/AboutHome.png'
import About2nd from '../Images/About-2nd-img.png'
import { FaLaptopCode, FaMobileAlt, FaSearch } from "react-icons/fa";
import Login from './Login'

const About = () => {

  const ServiceCardData = [
    {
      logo: <FaLaptopCode />,
      bgColor: "#FFFAE5",
      iconbg: "#25CD71",
      heading: "Web Development",
      text: "We create modern, responsive and user-friendly websites for businesses and brands.",
    },
    {
      logo: <FaMobileAlt />,
      bgColor: "#FCECF0",
      iconbg: "#EE6D8F",
      heading: "App Development",
      text: "We build simple, fast and user-friendly mobile applications with modern technology.",
    },
    {
      logo: <FaSearch />,
      bgColor: "#F3F0FF",
      iconbg: "#9775FA",
      heading: "SEO Optimization",
      text: "We improve website visibility and help businesses reach more people online.",
    },
  ]
  return (
    <>
      <TopContactBar />
      <Navbar />
      <Login/>

      <div className='mt-30'>
        <img src={Homeimg} alt="" />
      </div>

      <div className='h-auto w-[80%] mx-auto mt-12 rounded-2xl flex hover:shadow-[0_0_8px_rgb(0,0,0,0.080)] hover:translate-y-[-8px] transition-all duration-300 gap-10 px-5 py-5 max-[1000px]:flex-col max-[1000px]:w-[100%] max-[1000px]:mt-0'>

        <div className='h-100 w-5/12 object-contain max-[1000px]:w-full max-[1000px]:h-auto'>
          <img src={About2nd} alt="" className='rounded-4xl h-full w-full' />
        </div>

        <div className='h-auto w-6/12 px-4 max-[1000px]:w-full'>

          <h1 className='font-semibold text-3xl mt-5'>Welcome to AS Technic</h1>

          <p className='text-justify mt-5 leading-7'>AS Technic is a technology-focused web development company dedicated to creating modern, responsive, and user-friendly websites.

            We believe that great websites are not just about design — they are about creating a better experience for users and helping businesses grow in the digital world.

            Our team focuses on clean design, modern technologies, and practical solutions to turn ideas into meaningful digital experiences.</p>

          <h1 className='font-semibold text-2xl mt-5'>What We Focus On</h1>

          <div className='flex gap-6 mt-2'>
            <p>Modern & Responsive Websites</p>
            <span>Clean and User-Friendly Design</span>
          </div>
          <div className='flex gap-20 mt-2'>
            <p>Reliable Web Solutions</p>
            <span>Continuous Innovation</span>
          </div>
        </div>
      </div>


      {/* Our services */}

      <div className=' mt-12 mx-auto h-auto w-[75%] flex flex-col items-center'>
        <h1 className='text-3xl font-semibold'>OUR SERVICES</h1>

        {/* services card */}

        <div className='h-auto w-full flex mt-20 gap-10 max-[1000px]:flex-col max-[1000px]:h-250'>

          {
            ServiceCardData.map((item) => (
              <div className='h-80 flex-1 rounded-2xl flex flex-col items-center justify-center' style={{ backgroundColor: item.bgColor }}>
                <div className='text-5xl h-20 w-20 flex items-center justify-center rounded-2xl text-white' style={{ backgroundColor: item.iconbg }}>{item.logo}</div>

                <h1 className='font-bold text-2xl mt-8'>{item.heading}</h1>

                <p className='text-center px-10 mt-3'>{item.text}</p>
              </div>

            ))
          }

        </div>

      </div>


      {/* why chose AS */}
      <div className='h-120 w-[70%] mx-auto mt-20 flex rounded-2xl bg-[#FFFFFF] hover:shadow-[0_0_8px_rgb(0,0,0,0.080)] hover:translate-y-[-8px] transition-all duration-300 max-[1000px]:flex-col max-[1000px]:mt-0 max-[1000px]:h-auto max-[1000px]:w-[90%] max-[1000px]:mb-20'>

        <div className='h-full flex-1 px-6'>
          <h1 className='font-bold mt-10 text-3xl'>WHY CHOOSE US</h1>
          <h1 className='font-bold mt-10 text-3xl'>Why Choose AS Technic?</h1>
          <p className='mt-10 text-[18px]'>At AS Technic, we focus on creating modern, responsive and user-friendly digital solutions. We combine creative design with modern technology to deliver websites that look professional and work smoothly on every device.</p>
        </div>


        <div className='h-full flex-1 px-6'>
          <h1 className='mt-8 font-semibold text-[20px]'>01 — Quality Work</h1>
          <p>We focus on clean design, quality development and reliable digital solutions.</p>

          <h1 className='mt-8 font-semibold text-[20px]'>02 — Modern Technology</h1>
          <p>We use modern technologies to create fast, responsive and professional websites.</p>

          <h1 className='mt-8 font-semibold text-[20px]'>03 — User-Friendly Design</h1>
          <p>Our websites are designed to provide a simple and smooth experience for every user.</p>

          <h1 className='mt-8 font-semibold text-[20px]'>04 — Customer Support</h1>
          <p>We value our clients and provide support to help keep their website running smoothly.</p>
        </div>
      </div>

      <Footer/>
    </>
  )
}

export default About