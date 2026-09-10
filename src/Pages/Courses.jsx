import React from 'react'
import TopContactBar from '../Components/TopContactBar'
import Homeimg from '../Images/coursehome.png'
import Navbar from '../Components/Navbar'
import Courseimg1 from '../Images/c2.jpg'
import Login from './Login'
import Footer from '../Components/Footer'

const Courses = () => {
  const CourseCardData = [
  {
    image: Courseimg1,
    Heading: "ELECTRICAL ENGG. (MSBTE) 2ND SEM FULL COURSE 2023",
    price: "Rs. 3000/-",
    Validity: "183 Days",
  },
  {
    image: Courseimg1,
    Heading: "ELECTRICAL ENGG. (MSBTE) 3RD SEM FULL COURSE",
    price: "Rs. 3500/-",
    Validity: "180 Days",
  },
  {
    image: Courseimg1,
    Heading: "ELECTRICAL ENGG. (MSBTE) 4TH SEM FULL COURSE",
    price: "Rs. 3800/-",
    Validity: "180 Days",
  },
  {
    image: Courseimg1,
    Heading: "CIVIL ENGG. (MSBTE) 2ND SEM FULL COURSE",
    price: "Rs. 3200/-",
    Validity: "183 Days",
  },
  {
    image: Courseimg1,
    Heading: "CIVIL ENGG. (MSBTE) 3RD SEM FULL COURSE",
    price: "Rs. 3500/-",
    Validity: "180 Days",
  },
  {
    image: Courseimg1,
    Heading: "CIVIL ENGG. (MSBTE) 4TH SEM FULL COURSE",
    price: "Rs. 4000/-",
    Validity: "180 Days",
  },
  {
    image: Courseimg1,
    Heading: "MECHANICAL ENGG. 2ND SEM COMPLETE COURSE",
    price: "Rs. 3000/-",
    Validity: "183 Days",
  },
  {
    image: Courseimg1,
    Heading: "MECHANICAL ENGG. 3RD SEM COMPLETE COURSE",
    price: "Rs. 3500/-",
    Validity: "180 Days",
  },
  {
    image: Courseimg1,
    Heading: "MECHANICAL ENGG. 4TH SEM COMPLETE COURSE",
    price: "Rs. 3800/-",
    Validity: "180 Days",
  },
  {
    image: Courseimg1,
    Heading: "COMPUTER ENGG. 2ND SEM FULL COURSE",
    price: "Rs. 3000/-",
    Validity: "183 Days",
  },
  {
    image: Courseimg1,
    Heading: "COMPUTER ENGG. 3RD SEM FULL COURSE",
    price: "Rs. 3600/-",
    Validity: "180 Days",
  },
  {
    image: Courseimg1,
    Heading: "COMPUTER ENGG. 4TH SEM FULL COURSE",
    price: "Rs. 4000/-",
    Validity: "180 Days",
  },
  {
    image: Courseimg1,
    Heading: "INFORMATION TECHNOLOGY 2ND SEM COURSE",
    price: "Rs. 3200/-",
    Validity: "183 Days",
  },
  {
    image: Courseimg1,
    Heading: "INFORMATION TECHNOLOGY 3RD SEM COURSE",
    price: "Rs. 3500/-",
    Validity: "180 Days",
  },
  {
    image: Courseimg1,
    Heading: "INFORMATION TECHNOLOGY 4TH SEM COURSE",
    price: "Rs. 3900/-",
    Validity: "180 Days",
  },
  {
    image: Courseimg1,
    Heading: "ELECTRONICS ENGG. 2ND SEM FULL COURSE",
    price: "Rs. 3100/-",
    Validity: "183 Days",
  },
  {
    image: Courseimg1,
    Heading: "ELECTRONICS ENGG. 3RD SEM FULL COURSE",
    price: "Rs. 3500/-",
    Validity: "180 Days",
  },
  {
    image: Courseimg1,
    Heading: "AUTOMOBILE ENGG. 2ND SEM FULL COURSE",
    price: "Rs. 3000/-",
    Validity: "183 Days",
  },
  {
    image: Courseimg1,
    Heading: "AUTOMOBILE ENGG. 3RD SEM FULL COURSE",
    price: "Rs. 3500/-",
    Validity: "180 Days",
  },
  {
    image: Courseimg1,
    Heading: "MECHANICAL ENGG. 3RD SEM COMPLETE COURSE",
    price: "Rs. 3500/-",
    Validity: "180 Days",
  },
  {
    image: Courseimg1,
    Heading: "MECHANICAL ENGG. 4TH SEM COMPLETE COURSE",
    price: "Rs. 3800/-",
    Validity: "180 Days",
  },
  {
    image: Courseimg1,
    Heading: "COMPUTER ENGG. 2ND SEM FULL COURSE",
    price: "Rs. 3000/-",
    Validity: "183 Days",
  },
  {
    image: Courseimg1,
    Heading: "COMPUTER ENGG. 3RD SEM FULL COURSE",
    price: "Rs. 3600/-",
    Validity: "180 Days",
  },
  {
    image: Courseimg1,
    Heading: "COMPUTER ENGG. 4TH SEM FULL COURSE",
    price: "Rs. 4000/-",
    Validity: "180 Days",
  },
  {
    image: Courseimg1,
    Heading: "INFORMATION TECHNOLOGY 2ND SEM COURSE",
    price: "Rs. 3200/-",
    Validity: "183 Days",
  },
  {
    image: Courseimg1,
    Heading: "INFORMATION TECHNOLOGY 2ND SEM COURSE",
    price: "Rs. 3200/-",
    Validity: "183 Days",
  },
  {
    image: Courseimg1,
    Heading: "INFORMATION TECHNOLOGY 3RD SEM COURSE",
    price: "Rs. 3500/-",
    Validity: "180 Days",
  },
  {
    image: Courseimg1,
    Heading: "INFORMATION TECHNOLOGY 4TH SEM COURSE",
    price: "Rs. 3900/-",
    Validity: "180 Days",
  },
  {
    image: Courseimg1,
    Heading: "ELECTRONICS ENGG. 2ND SEM FULL COURSE",
    price: "Rs. 3100/-",
    Validity: "183 Days",
  },
  {
    image: Courseimg1,
    Heading: "ELECTRONICS ENGG. 3RD SEM FULL COURSE",
    price: "Rs. 3500/-",
    Validity: "180 Days",
  },
  {
    image: Courseimg1,
    Heading: "AUTOMOBILE ENGG. 2ND SEM FULL COURSE",
    price: "Rs. 3000/-",
    Validity: "183 Days",
  },
  {
    image: Courseimg1,
    Heading: "AUTOMOBILE ENGG. 3RD SEM FULL COURSE",
    price: "Rs. 3500/-",
    Validity: "180 Days",
  },
  {
    image: Courseimg1,
    Heading: "DIPLOMA ENGINEERING COMPLETE PREPARATION COURSE",
    price: "Rs. 4500/-",
    Validity: "365 Days",
  },
];
  return (
    <>
      <TopContactBar />
      <Navbar />
      <Login />
      <img src={Homeimg} alt="" className='mt-30' />

      <div className='h-auto w-[95%] flex flex-wrap items-center justify-center mt-20 mx-auto gap-10 max-[1000px]:mt-8'>

        {
          CourseCardData.map((item) => (
            <div className='h-105 w-85 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.12)] hover:shadow-[0_2px_10px_rgba(0,0,0,0.2)] hover:translate-y-[-10px] transition-all duration-300'>
              <img src={item.image} alt="" className='h-46 rounded-t-2xl' />
              <div className='px-3 mt-4 font-semibold'>
                <p>{item.Heading}</p>
                <p>{item.price}</p>

                <div className='h-15 w-[90%] border-t border-gray-500 border-b border-gray-500 mt-3 mx-auto flex items-center'>Validity : {item.Validity}</div>
              </div>

              <div className='flex justify-between w-[90%]'>
                <button className='bg-black text-white px-3 py-3 mt-3 ml-5 rounded-[6px] font-bold'>view details</button>
                <button className='bg-green-600 text-white px-3 py-3 mt-3 ml-5 rounded-[6px] font-bold'>Purchess</button>
              </div>
            </div>
          ))
        }
      </div>

      <Footer/>
    </>
  )
}

export default Courses