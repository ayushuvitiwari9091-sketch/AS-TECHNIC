import React from 'react'

const BookCard = ({image , span, Price, offer, MRP,}) => {

  return (
    <>
   <div className='h-100 w-75 pb-2 rounded-2xl border border-gray-300 hover:shadow-[0_0_20px_rgba(0,0,0,0.1)] flex flex-col items-center justify-center px-2 hover:translate-y-[-10px] hover:bg-[#FFFFFF] transition-all duration-300'>
    <img src={image} alt="" className='h-45' />

    <h1 className='font-semibold mt-5'>{span}</h1>
    <div className='w-full'>
        <p className='text-red-700 flex justify-between pr-5 mt-2'><span className='text-gray-500 line-through text-[18px]'>{MRP}</span> <span>{offer}</span></p>
    </div>

    <div className='h-8 w-[90%] mt-4 flex border-t border-gray-500 justify-between'>
        <button className='bg-black text-white px-5 h-10 mt-2 rounded-[6px]'>{Price}</button>
        <button className='bg-green-600 text-white px-5 h-10 mt-2 rounded-[6px] font-semibold'>Add</button>
    </div>
   </div>
    </>
  )
}

export default BookCard