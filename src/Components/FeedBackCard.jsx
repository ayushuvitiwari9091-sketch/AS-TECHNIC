import React from 'react'

const FeedBackCard = ({ image, name, feedback }) => {
    return (
        <>
            <div className='h-105 w-90 mb-10 bg-[#F3EFEF] rounded-2xl flex flex-col items-center justify-center px-5'>
                <img src={image} alt="" className='h-30 mb-10' />

                <span className='font-bold text-2xl mb-4'>{name}</span>
                <span className='text-center mb-10'>{feedback}</span>
            </div>
        </>
    )
}

export default FeedBackCard