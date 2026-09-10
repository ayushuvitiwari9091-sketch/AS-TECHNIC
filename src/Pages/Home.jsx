import React from 'react'
import TopContactBar from '../Components/TopContactBar'
import Navbar from '../Components/Navbar'
import Carousels from '../Components/Carousels'
import { TiTick } from "react-icons/ti";
import A from '../Images/a.png'
import B from '../Images/b.png'
import C from '../Images/c.png'
import D from '../Images/d.png'
import CourseInfoCard from '../Components/CourseInfoCard'
import Img1 from '../Images/c1.png'
import Img2 from '../Images/c2.jpg'
import Img3 from '../Images/c3.png'
import AshishSahuCard from '../Components/AshishSahuCard'
import { IoMdContact } from "react-icons/io";
import Girlimg1 from '../Images/girlimg1.jpg'
import FeedBackCard from '../Components/FeedBackCard';
import Rimg from '../Images/rimg.png'
import Himg from '../Images/himg.png'
import Footer from '../Components/Footer';
import Login from './Login'

const Home = () => {

  const Course = [
    { courseName: "Polytechnic Entrance Exam" },
    { courseName: "UP Polytechnic" },
    { courseName: "Combo Batch for UPBTE" },
    { courseName: "COMBO BATCH FOR ALL STATES" },
    { courseName: "BIHAR POLYTECHNIC" },
    { courseName: "MP POLYTECHNIC" },
    { courseName: "MAHARASHTRA POLYTECHNIC" },
    { courseName: "Rajasthan POLYTECHNIC" },
    { courseName: "Punjab POLYTECHNIC" },
    { courseName: "Haryana POLYTECHNIC" },
    { courseName: "Delhi POLYTECHNIC" },
    { courseName: "Himachal Pradesh POLYTECHNIC" },
    { courseName: "Jharkhand POLYTECHNIC" },
    { courseName: "Chhattisgarh POLYTECHNIC" },
    { courseName: "UTTARAKHAND POLYTECHNIC" },
    { courseName: "ASSAM POLYTECHNIC" },
    { courseName: "West Bengal POLYTECHNIC" },
    { courseName: "JAMMU AND KASHMIR POLYTECHNIC" },
    { courseName: "ODISHA POLYTECHNIC" },
    { courseName: "OTHER COURSES" }
  ];

  const CourseCardData = [
    {
      id: 1,
      Image: Img1,
      courseName: "Polytechnic entrance exam free course",
      Price: 'Free',
    },
    {
      id: 2,
      Image: Img2,
      courseName: "Mechanical Engineering | UPBTE 5th Semester Full Pack",
      Price: 'Rs. 1320/-',
    },
    {
      id: 3,
      Image: Img3,
      courseName: "Lateral Entry (Computer Science Engineering) Full Pack",
      Price: 'Rs. 1420/-',
    },

  ];

  const AahishSahuCardData = [
    {
      id: 1,
      icons: <IoMdContact />,
      Heading: 'Every Student is Unique',
      text: 'We believe that every student learns differently and we work towards helping them learn better.',
      iconbg: "#25CD71",
      cardbg: "#FFFAE5",
    },
    {
      id: 2,
      icons: <IoMdContact />,
      Heading: 'Learn better with individual learning paths',
      text: 'We provide multiple types of courses according to each students needs, they can choose courses according to his requirment.',
      iconbg: "#FFD42E",
      cardbg: "#FFFAE5",
    },
    {
      id: 3,
      icons: <IoMdContact />,
      Heading: 'They learn with videos, concepts, tests & stories',
      text: 'Whether they want to start a new chapter or revise an old one, students learn at their own pace.',
      iconbg: "#EE6D8F",
      cardbg: "#FDEDF1",
    },
    {
      id: 4,
      icons: <IoMdContact />,
      Heading: 'Students experience all round academic growth',
      text: 'Our four modules work seam-lessly to boost every students all-round academic growth, helping them learn better.',
      iconbg: "#9775FA",
      cardbg: "#F3F0FF",
    },
  ];

  const ClassesData = [
    {
      id: 1,
      text: "Online Classes",
    },
    {
      id: 2,
      text: "Quiz and Test",
    },
    {
      id: 3,
      text: "Book Store",
    },
    {
      id: 4,
      text: "Video Lectures",
    },
    {
      id: 5,
      text: "One Night Series",
    },
    {
      id: 6,
      text: "Authors Team",
    },
    {
      id: 7,
      text: "Refer and earn",
    },
    {
      id: 8,
      text: "Live Feed - Access to Important Videos, trick Questions",
    },
  ];

  const feedbackCardData = [
    {
      image: Rimg,
      Name: "Rishi Pal",
      feedback: "AS Tachinc is the best platform for every study All fucalty staff are well educated. Thanks for AS Technic",
    },
    {
      image: Himg,
      Name: "Himanshu",
      feedback: "Best polytechnic institute app.",
    },
  ];
  return (
    <>
      <TopContactBar />
      <Navbar />

      <div className='relative'>

        <Carousels />

        <Login/>

        <div className='h-30 w-[70%] flex items-center justify-center rounded-[4px] px-4 gap-15 shadow-[0_0_20px_rgba(0,0,0,0.2)] absolute top-140 left-57 z-5 bg-white  max-[1000px]:left-24 max-[850px]:grid grid-cols-2 max-[850px]:h-55 max-[850px]:gap-2 max-[640px]:top-40 max-[850px]:w-full max-[850px]:left-0'>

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

      <div className=' pb-15 w-full bg-[#F6FCFF] pt-40 max-[850px]:mt-45'>

        <h1 className='mx-auto bg-[#F6FCFF] flex justify-center font-semibold text-4xl'>Popular Courses</h1>

        {/* main div */}
        <div className='bg-[#F6FCFF] h-full w-[76%] mx-auto mt-15 flex flex-wrap gap-5 items-center justify-center'>

          {
            Course.map((item) => (
              <button className='bg-white  hover:bg-black hover:text-white transition-all duration-200 text-#0F4C75 rounded-[30px] text-[18px] px-5 py-2 shadow-[0_0_20px_rgba(0,0,0,0.10)]'>{item.courseName}</button>
            ))
          }
        </div>


        {/* Course card  */}
        <div className=' w-[80%] mx-auto mt-25 flex flex-wrap gap-8'>
          {
            CourseCardData.map((item, index) => (
              <CourseInfoCard key={index} image={item.Image} coursename={item.courseName} price={item.Price} />
            ))
          }
        </div>

      </div>

      {/* What ASHISH SAHU */}

      <div className='h-auto w-[80%] flex mx-auto mt-20 max-[1000px]:flex max-[1000px]:flex-col  max-[100px]:w-[100%] max-[1000px]:mt-35'>
        {/* left div */}
        <div className='h-auto w-[40%] max-[1000px]:w-[100%]'>
          <div className='h-30 w-full flex items-center pl-5 text-4xl font-semibold leading-12'><h1>What ASHISH SAHU <br /> TECHNIC PRIVATE <br /> LIMITED Offer?</h1></div>

          <div className='h-auto w-full mt-10 max-[1000px]:mt-28'>
            <div className='h-auto  w-[90%] border-l-5 border-[#D85700] bg-[#F6FCFF] px-4 leading-6 mb-1 py-4 max-[1000px]:w-[100%]'> <span>27+ years of experience in Polytechnic Diploma sector and all Competitive Exams.</span></div>
            <div className='h-auto w-[90%] border-l-5 border-[#D85700] bg-[#F6FCFF] px-4  leading-6 mb-1 py-4 max-[1000px]:w-[100%]'> <span>auto+ Lakh of students have studied here.</span></div>
            <div className='h-auto w-[90%] border-l-5 border-[#D85700] bg-[#F6FCFF] px-4 leading-6 mb-1 py-4 max-[1000px]:w-[100%]'> <span>Have a team of authors and Publishers</span></div>
            <div className='h-auto w-[90%] border-l-5 border-[#D85700] bg-[#F6FCFF] px-4 leading-6 mb-1 py-4 max-[1000px]:w-[100%]'> <span>Seasoned and experienced subject experts.</span></div>
            <div className='h-auto w-[90%] border-l-5 border-[#D85700] bg-[#F6FCFF] px-4 leading-6 mb-1 py-4 max-[1000px]:w-[100%]'> <span>Enriched content which makes your path easier.</span></div>
            <div className='h-auto w-[90%] border-l-5 border-[#D85700] bg-[#F6FCFF] px-4 leading-6 mb-1 py-4 max-[1000px]:w-[100%]'> <span>Thousands of success stories.</span></div>
            <div className='h-auto w-[90%] border-l-5 border-[#D85700] bg-[#F6FCFF] px-4 leading-6 py-4 max-[1000px]:w-[100%]'> <span>Optimum usage of technology.</span></div>
          </div>
        </div>

        {/* right div */}
        <div className='h-auto w-[60%] flex items-start flex-wrap gap-10 max-[1000px]:w-[100%] max-[1000px]:mt-6'>
          {
            AahishSahuCardData.map((item, index) => (
              <AshishSahuCard key={index} icons={item.icons} heading={item.Heading} text={item.text} iconbg={item.iconbg} cardbg={item.cardbg} />
            ))
          }
        </div>
      </div>


      {/* Praivate Limted */}

      <div className='h-auto pb-10 w-full bg-[#F0F8FF] mt-10'>

        <div className='h-full w-[80%] bg-[#F0F8FF] mx-auto flex max-[1000px]:flex-col max-[100px]:w-[100%]'>

          <div className='h-full  w-[60%] max-[1000px]:w-[100%]'>
            <h1 className='text-3xl font-semibold px-4 py-5 leading-12'>What ASHISH SAHU TECHNIC PRIVATE <br /> LIMITED Offers?</h1>

            <p className='px-5 mb-4'>ASHISH SAHU TECHNIC PRIVATE LIMITED is a technology based online learning initiative <br /> by ASHISH SAHU TECHNIC PRIVATE LIMITED. Add Power of Coaching to your Online <br /> learning with ASHISH SAHU TECHNIC PRIVATE LIMITED.</p>

            <div className='flex flex-wrap h-auto items-center justify-around '>
              {
                ClassesData.map((item) => (
                  <div className='h-14 w-82 bg-white rounded-[5px] flex items-center mt-4 shadow-[0_0_20px_rgba(0,0,0,0.1)]'>
                    <div className='h-full w-[15%] bg-black rounded-l-[5px] text-white flex items-center justify-center text-5xl'><TiTick /></div>
                    <span className='pl-4'>{item.text}</span>
                  </div>
                ))
              }
            </div>

          </div>

          <div className='h-128 w-[40%] flex flex-col items-center justify-end max-[1000px]:justify-center max-[400px]:h-70 max-[1000px]:w-[100%]'>
            <img src={Girlimg1} alt="" className='rounded-[10px]' />
          </div>
        </div>
      </div>


      {/* Feedback card */}

      <div className='bg-[#F6FCFF] h-full w-full'>
        <div className='bg-[#F6FCFF] w-[80%] mx-auto flex flex-col items-center justify-center max-[1000px]:w-[100%]'>


          <div className='h-auto w-full flex flex-col items-center justify-center text-center'>
            <p className='text-3xl font-semibold mt-10'>What Student Say About ASHISH SAHU</p>
            <p className='text-3xl font-semibold mt-2 mb-10'> TECHNIC PRIVATE LIMITED</p>
          </div>

          <div className='h-auto w-[90%] flex gap-10 max-[1000px]:w-[100%] max-[1000px]:flex-col max-[1000px]:items-center max-[1000px]:gap-0'>
            {
              feedbackCardData.map((item) => (
                <FeedBackCard image={item.image} name={item.Name} feedback={item.feedback} />
              ))
            }
          </div>


        </div>

      </div>


      <Footer />
    </>
  )
}

export default Home