import React from 'react'
import ASLogo from '../Images/logo_header.png'
import { IoIosCall } from "react-icons/io";
import Google from '../Images/google.png'
import Appstore from '../Images/Appstore.png'

const Footer = () => {
    return (
        <>
            <div className='h-auto pt-10 pb-8 w-full bg-[#F6FCFF] flex items-center justify-around max-[1000px]:flex-col'>

                <div className='h-auto w-[22%] flex flex-col items-center justify-between gap-10 max-[1000px]:w-[100%] max-[1000px]:pl-10 '>
                    <div className='h-50 w-full  overflow-hidden'>
                        <img src={ASLogo} alt="" className='h-12 ml-[-5px]' />
                        <p className='mt-2 text-[14px] text-[#4d4f50]'>AS Technic is democratising education, making it accessible to all. Join the revolution, learn on India's largest learning platform.</p>

                        <div className='h-auto w-full flex items-center gap-6 mt-[-10px]'>
                            <img src={Google} alt="" className='h-26' />
                            <img src={Appstore} alt="" className='h-8' />
                        </div>
                    </div>
                    <div className='h-30 w-full'>
                        <p className='font-semibold'>Reach out to us</p>
                        <p className='text-[14px] text-[#4d4f50]'>Get your questions answered about learning with Unacademy.</p>
                        <p className='font-semibold flex items-center gap-2'><IoIosCall /> Call +91 8585858585</p>
                    </div>
                </div>


                <div className='h-auto w-[40%]  max-[1000px]:w-[100%]'>
                    <div className='h-80 w-full flex gap-6'>
                        <div className='h-full flex-1 pl-4'>
                            <h1 className='font-semibold text-[20px]'>Company</h1>

                            <ul className='text-[#4d4f50] mt-2 leading-10'>
                                <li>About Us</li>
                                <li>Shikshodaya</li>
                                <li>Careers</li>
                                <li>Blogs</li>
                                <li>Privacy policy</li>
                                <li>Terms and conditions</li>
                            </ul>
                        </div>
                        <div className='h-full flex-1 pl-4'>
                            <h1 className='font-semibold text-[20px]'>Help & support</h1>

                            <ul className='text-[#4d4f50] mt-2 leading-10'>
                                <li>User Guidelines</li>
                                <li>Site Map</li>
                                <li>Refund Policy</li>
                                <li>Takedown Policy</li>
                                <li>Grievance Redressal</li>
                            </ul>
                        </div>
                        <div className='h-full flex-1 pl-4 max-[1000px]:hidden'>
                            <h1 className='font-semibold text-[20px]'>Company</h1>

                            <ul className='text-[#4d4f50] mt-2 leading-10'>
                                <li>Learner app</li>
                                <li>Educator app</li>
                                <li>Parent app</li>
                            </ul>
                        </div>
                    </div>
                    <div className='h-60 w-full flex gap-6 max-[1000px]:mt-10'>

                        <div className='h-full flex-1 pl-4 max-[1000px]:hidden'>
                            <h1 className='font-semibold text-[20px]'></h1>

                            <ul className='text-[#4d4f50] mt-2 leading-10'>
                                <li></li>
                                <li></li>
                                <li></li>
                                <li></li>
                                <li></li>
                            </ul>
                        </div>

                        <div className='h-full flex-1 pl-4'>
                            <h1 className='font-semibold text-[20px]'>Help & support</h1>

                            <ul className='text-[#4d4f50] mt-2 leading-10'>
                                <li>User Guidelines</li>
                                <li>Site Map</li>
                                <li>Refund Policy</li>
                                <li>Takedown Policy</li>
                                <li>Grievance Redressal</li>
                            </ul>
                        </div>

                        <div className='h-full flex-1 pl-4'>
                            <h1 className='font-semibold text-[20px]'>Help & support</h1>

                            <ul className='text-[#4d4f50] mt-2 leading-10'>
                                <li>User Guidelines</li>
                                <li>Site Map</li>
                                <li>Refund Policy</li>
                                <li>Takedown Policy</li>
                                <li>Grievance Redressal</li>
                            </ul>
                        </div>
                    </div>

                </div>
            </div>
            <div className='h-auto w-full bg-[#F6FCFF]'>
                <div className='border-t border-gray-300 h-20 w-[80%] mx-auto flex items-center justify-between bg-[#F6FCFF]'>
                    <span>© 2026 AS Technic Pvt Ltd</span>
                    <span>Design & Development by <a href="https://bejewelled-choux-f15bc3.netlify.app/">Ayush Tiwari</a></span>
                </div>
            </div>
        </>
    )
}

export default Footer