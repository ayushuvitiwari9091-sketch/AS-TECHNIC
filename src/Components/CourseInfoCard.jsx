import React from 'react'
import Img1 from '../Images/c1.png'

const CourseInfoCard = ({image, coursename , price}) => {
  return (
    <>
    <div className='h-78 w-70 rounded-[8px] shadow-[0_0_20px_rgba(0,0,0,0.10)] overflow-hidden group hover:translate-y-[-10px] transition-all duration-300'>

        <div className='h-[48%] w-full  rounded-t-[8px]'>
            <img src={image} alt="" className='h-full group-hover:scale-105 transition-all duration-300' />
        </div>
        <div className='h-[52%] w-full rounded-b-[8px] flex flex-col justify-end px-3'>
            <div className=' font-semibold text-[18px] mb-2'>{coursename}</div>
            <div className='h-15 w-full border-t-2 border-[#CCCCCC] mt-2 flex justify-between items-center pb-2' >

                <button className='text-[18px] h-10 bg-black text-white px-4  border-none rounded-[6px]'>{price}</button>
                <button className='text-[18px] h-10 bg-black text-white px-4  border-none rounded-[6px]'>View Details</button>
            </div>
        </div>
    </div>
    </>
  )
}

export default CourseInfoCard