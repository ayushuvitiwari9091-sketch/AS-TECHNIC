import React from 'react'
import Navbarlogo from '../Images/logo_header.png'
import { FaChevronRight } from "react-icons/fa";
import { NavLink } from 'react-router-dom';

const Navbar = () => {

  const Loginpage =()=>{
    let overlay = document.querySelector('.loginpage')
    let login = document.querySelector('.loginform')

    overlay.classList.remove('hidden');

    login.classList.remove('translate-y-0')
    login.classList.add('translate-y-full')

    setTimeout(()=>{
      login.classList.add('translate-y-0')
      login.classList.remove('translate-y-full')
    },0)

  };
  return (
    <>
    <div className='h-20 w-full shadow-[0_4px_15px_rgba(0,0,0,0.2)] flex items-center justify-around px-5 max-[640px]:h-30 fixed top-10 left-0 z-100 bg-white max-[640px]:top-6'>

        <img src={Navbarlogo} alt="" className='h-15 max-[640px]:h-10 max-[640px]:mt-[-30px]' />

        <div>
            <ul className=' w-[450px] flex justify-around items-center text-[18px] font-semibold max-[640px]:absolute max-[640px]:top-20 max-[400px]:left-1 max-[640px]:left-6 max-[640px]:w-85 cursor-pointer '>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/book">Books</NavLink>
                <NavLink to="/courses">Courses</NavLink>
            </ul>
        </div>


        <button className='flex items-center text-[18px] gap-2 bg-black text-white px-5 py-2 rounded-[6px] max-[640px]:px-4 max-[640px]:py-2 max-[640px]:mt-[-30px]  cursor-pointer' onClick={Loginpage}>Login<FaChevronRight /></button>


    </div>
    </>
  )
}

export default Navbar