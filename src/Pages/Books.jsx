import React from 'react'
import Navbar from '../Components/Navbar'
import TopContactBar from '../Components/TopContactBar'
import Bookhome from '../Images/Bookhome.png'
import BookCard from '../Components/BookCard'
import Footer from '../Components/Footer'
import Book1 from '../Images/b1.webp'
import Book2 from '../Images/b2.webp'
import Book3 from '../Images/b3.webp'
import Book4 from '../Images/b4.webp'
import Book5 from '../Images/b5.webp'
import Book6 from '../Images/b16.webp'
import Book7 from '../Images/b7.webp'
import Book8 from '../Images/b8.webp'
import Book9 from '../Images/b9.webp'
import Book10 from '../Images/b10.webp'
import Book11 from '../Images/b11.webp'
import Book12 from '../Images/b12.webp'
import Book13 from '../Images/b13.webp'
import Book14 from '../Images/b14.webp'
import Book15 from '../Images/b5.webp'
import Book16 from '../Images/b16.webp'
import Book17 from '../Images/b17.webp'
import Book18 from '../Images/b18.webp'
import Book19 from '../Images/b19.webp'
import Book20 from '../Images/b20.webp'
import Login from './Login'

const Books = () => {

  const BookCardData = [
    {
      image: Book1,
      span: "Complete JavaScript Guide for Beginners",
      Price: "₹399",
      MRP: "₹699",
      offer: "(43% OFF)",
    },
    {
      image: Book2,
      span: "HTML & CSS Web Development Masterclass",
      Price: "₹349",
      MRP: "₹599",
      offer: "(42% OFF)",
    },
    {
      image: Book3,
      span: "React JS from Beginner to Advanced",
      Price: "₹499",
      MRP: "₹899",
      offer: "(44% OFF)",
    },
    {
      image: Book4,
      span: "Python Programming for Beginners",
      Price: "₹299",
      MRP: "₹549",
      offer: "(46% OFF)",
    },
    {
      image: Book5,
      span: "C Programming Complete Course Book",
      Price: "₹249",
      MRP: "₹499",
      offer: "(50% OFF)",
    },
    {
      image: Book6,
      span: "C++ Programming with Practical Examples",
      Price: "₹399",
      MRP: "₹749",
      offer: "(47% OFF)",
    },
    {
      image: Book7,
      span: "Data Structures & Algorithms Made Easy",
      Price: "₹449",
      MRP: "₹799",
      offer: "(44% OFF)",
    },
    {
      image: Book8,
      span: "Node.js & Express.js Development Guide",
      Price: "₹499",
      MRP: "₹899",
      offer: "(44% OFF)",
    },
    {
      image: Book9,
      span: "MongoDB Complete Developer Handbook",
      Price: "₹379",
      MRP: "₹699",
      offer: "(46% OFF)",
    },
    {
      image: Book10,
      span: "MERN Stack Development Complete Guide",
      Price: "₹599",
      MRP: "₹999",
      offer: "(40% OFF)",
    },
    {
      image: Book11,
      span: "Java Programming for College Students",
      Price: "₹429",
      MRP: "₹799",
      offer: "(46% OFF)",
    },
    {
      image: Book12,
      span: "Computer Fundamentals & IT Basics",
      Price: "₹199",
      MRP: "₹399",
      offer: "(50% OFF)",
    },
    {
      image: Book13,
      span: "SQL & Database Management System",
      Price: "₹299",
      MRP: "₹549",
      offer: "(46% OFF)",
    },
    {
      image: Book14,
      span: "Git & GitHub for Developers",
      Price: "₹249",
      MRP: "₹499",
      offer: "(50% OFF)",
    },
    {
      image: Book15,
      span: "Tailwind CSS Modern Web Design",
      Price: "₹349",
      MRP: "₹649",
      offer: "(46% OFF)",
    },
    {
      image: Book16,
      span: "Full Stack Web Development Handbook",
      Price: "₹549",
      MRP: "₹999",
      offer: "(45% OFF)",
    },
    {
      image: Book17,
      span: "Frontend Development with React",
      Price: "₹449",
      MRP: "₹799",
      offer: "(44% OFF)",
    },
    {
      image: Book18,
      span: "Backend Development with Node.js",
      Price: "₹399",
      MRP: "₹749",
      offer: "(47% OFF)",
    },
    {
      image: Book19,
      span: "Web Development Projects for Students",
      Price: "₹499",
      MRP: "₹899",
      offer: "(44% OFF)",
    },
    {
      image: Book20,
      span: "Programming Logic & Problem Solving",
      Price: "₹279",
      MRP: "₹499",
      offer: "(44% OFF)",
    },
    {
      image: Book1,
      span: "Complete JavaScript Guide for Beginners",
      Price: "₹399",
      MRP: "₹699",
      offer: "(43% OFF)",
    },
    {
      image: Book2,
      span: "HTML & CSS Web Development Masterclass",
      Price: "₹349",
      MRP: "₹599",
      offer: "(42% OFF)",
    },
    {
      image: Book3,
      span: "React JS from Beginner to Advanced",
      Price: "₹499",
      MRP: "₹899",
      offer: "(44% OFF)",
    },
    {
      image: Book16,
      span: "Full Stack Web Development Handbook",
      Price: "₹549",
      MRP: "₹999",
      offer: "(45% OFF)",
    },
  ];

  return (
    <>
      <TopContactBar />
      <Navbar />
      <Login/>

      <img src={Bookhome} alt="" className='mt-30' />

      <div className='h-auto w-[85%] mx-auto mt-20 mb-20 flex flex-wrap gap-6 max-[1000px]:w-[100%] max-[1000px]:items-center max-[1000px]:justify-center'>
        {
          BookCardData.map((item) => (
            <BookCard image={item.image} span={item.span} Price={item.Price} MRP={item.MRP} offer={item.offer} />
          ))
        }
      </div>


      <Footer />
    </>
  )
}

export default Books