import React, { useEffect, useState } from 'react'
import { RxCross1 } from "react-icons/rx";
import ASTEC from '../Images/logo_header.png'
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";

const Login = () => {
    const cut =()=>{
        let cut = document.querySelector('.loginpage')
        cut.classList.remove('block')
        cut.classList.add('hidden')
    };

    return (
        <>
            <div className='fixed inset-0 backdrop-blur-[5px] bg-black/40 z-[199] flex flex-col items-center justify-center hidden loginpage'>
                <div className='h-135 w-105 bg-gradient-to-br from-[#F8FAFC] to-[#E8F1FA] rounded-2xl flex flex-col items-center transition-transform duration-200  ease-in-out translate-y-full loginform'>

                    <div className='h-auto w-full text-3xl flex items-center justify-end px-5 py-5' onClick={cut}><RxCross1 /></div>

                    <div className='mt-2'><img src={ASTEC} alt="" className='h-16 pr-4' /></div>

                    <div  className='flex items-center rounded-[6px] border border-gray-400 h-12 w-[70%] mt-12 gap-5'><div className='bg-black h-full w-15 text-white flex items-center justify-center rounded-l-[6px]'><MdEmail className='text-2xl' /></div><input type="email" placeholder='Enter your Email' className='h-full w-full outline-none' /></div>
                    <div className='flex items-center rounded-[6px] border border-gray-400 h-12 w-[70%] mt-8 gap-5'><div className='bg-black h-full w-15 text-white flex items-center justify-center rounded-l-[6px]'><RiLockPasswordFill className='text-2xl' /></div><input type="password" placeholder='Enter your Password' className='h-full w-full outline-none' /></div>

                    <p className='w-[70%] flex items-center justify-end underline text-blue-500 mt-5'><a href="#">forgot password</a></p>

                    <button className='h-12 w-[70%] bg-black text-white font-bold mt-10 text-[20px] rounded-[10px]'>Login</button>
                </div>
            </div>
        </>
    )
}

export default Login