import React from 'react'
import TopContactBar from '../Components/TopContactBar'
import Navbar from '../Components/Navbar'
import Carousels from '../Components/Carousels'
import A from '../Images/a.png'
import B from '../Images/b.png'
import C from '../Images/c.png'
import D from '../Images/d.png'

const Home = () => {
  return (
    <>
      <TopContactBar />
      <Navbar />

      <div className='relative'>

        <Carousels />

        <div className='h-30 w-[70%] flex items-center justify-center rounded-[4px] px-4 gap-15 shadow-[0_0_20px_rgba(0,0,0,0.2)] absolute top-140 left-57 z-5 bg-white'>

          <div className='relative h-25 flex-1 flex bg-[#F3F6F8] rounded-[8px] group'>
            <div className='h-full w-4/12 rounded-l-[8px] flex items-center justify-center'><img src={A} alt="" /></div>
            <div className='h-full w-8/12 rounded-r-[8px] flex flex-col justify-center  pl-3'>
              <span className=' font-semibold'>Trusted by</span>
              <span className='font-bold'>25000+</span>
              <span className='font-bold'>Students</span>
            </div>
            <div className='absolute inset-0  rounded-[8px] bg-blue-500/30 opacity-0 group-hover:opacity-100 transition-all duration-180'></div>
          </div>
          <div className='relative h-25 flex-1 flex bg-[#F3F6F8] rounded-[8px] group'>
            <div className='h-full w-4/12 rounded-l-[8px] flex items-center justify-center'><img src={B} alt="" /></div>
            <div className='h-full w-8/12 rounded-r-[8px] flex flex-col justify-center  pl-3'>
              <span className=' font-semibold'>Session Watched</span>
              <span className='font-bold'>5L+</span>
              <span className='font-bold'>Minutes</span>
            </div>
            <div className='absolute inset-0  rounded-[8px] bg-blue-500/30 opacity-0 group-hover:opacity-100 transition-all duration-180'></div>
          </div>
          <div className='relative h-25 flex-1 flex bg-[#F3F6F8] rounded-[8px] group'>
            <div className='h-full w-4/12 rounded-l-[8px] flex items-center justify-center'><img src={C} alt="" /></div>
            <div className='h-full w-8/12 rounded-r-[8px] flex flex-col justify-center  pl-3'>
              <span className=' font-semibold'>Officer's Guest</span>
              <span className='font-bold'>Attempted</span>
              <span className='font-bold'>10000+</span>
            </div>
            <div className='absolute inset-0  rounded-[8px] bg-blue-500/30 opacity-0 group-hover:opacity-100 transition-all duration-180'></div>
          </div>
          <div className='relative h-25 flex-1 flex bg-[#F3F6F8] rounded-[8px] group'>
            <div className='h-full w-4/12 rounded-l-[8px] flex items-center justify-center'><img src={D} alt="" /></div>
            <div className='h-full w-8/12 rounded-r-[8px] flex flex-col justify-center  pl-3'>
              <span className=' font-semibold'>Officer's Guest</span>
              <span className='font-bold'>Lectures</span>
              <span className='font-bold'>60+</span>
            </div>
            <div className='absolute inset-0  rounded-[8px] bg-blue-500/30 opacity-0 group-hover:opacity-100 transition-all duration-180'></div>
          </div>

        </div>
      </div>


      {/* Popular Courses */}


      <div className='mb-50'></div>
    </>
  )
}

export default Home