import React from 'react'
const AshishSahuCard = ({icons, heading, text , iconbg, cardbg}) => {
  return (
    <>
    <div className='h-auto w-78 rounded-[10px] flex flex-col justify-center px-5 shadow-[0_8px_12px_-1px_#E2D4E5]' style={{backgroundColor: cardbg}}>
        <div className='h-18 w-18 rounded-[15px] mb-2 text-4xl text-white flex items-center justify-center mt-8' style={{backgroundColor: iconbg}}>{icons}</div>

        <div className=' mt-5'>
            <h1 className='font-semibold text-[22px] mb-3'>{heading}</h1>
            <p className='pb-8'>{text}</p>
        </div>
    </div>
    </>
  )
}

export default AshishSahuCard