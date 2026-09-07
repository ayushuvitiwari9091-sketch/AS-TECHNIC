import React from 'react'
import { IoIosCall } from "react-icons/io";
import { IoMail } from "react-icons/io5";

const TopContactBar = () => {
  return (
    <>
    <div className='h-10 max-[640px]:h-6 w-full flex items-center justify-around font-semibold text-white bg-black max-[640px]:text-[12px] fixed top-0 left-0 z-100'>

        <span className='flex items-center justify-center gap-2'> <IoIosCall /> +91 - 7860111134</span>
        <span className='flex items-center justify-center gap-2'> <IoMail />ayushuvitiwari9091@gmail.com</span>
    </div>
    </>
  )
}

export default TopContactBar