"use client";
import React, { useState } from 'react'
import Image from "next/image";
import { logoImage,Link } from './Helper';
import { CameraIcon, Crossicon, Menuicon, MicIcon, MoonIcon, SearchIcon, Searchicon,  } from './icon';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);



    return (
        <section>
  <div className='relative flex flex-col lg:flex-row w-full justify-between items-center max-w-320.75 mx-auto px-4 lg:px-8 xl:pl-2'>

    <div className='w-full lg:w-auto flex flex-row justify-between items-center mb-4 lg:mb-0'>
      <button className='lg:hidden' onClick={() => setIsMenuOpen(true)}>
        <Menuicon />
      </button>
      <Image
        src="/img/logo.png"
        width={168}
        height={74}
        alt="logo"
        className='w-40 lg:w-42'
      />
    </div>

      <div className="relative w-full lg:max-w-140 lg:w-145 my-4 order-2 lg:order-1">
        <input
          type="search"
          placeholder="Search here..."
          className="w-full pl-10 pr-28 py-2 border outline-none"
        />

        <button className="absolute top-1/2 left-3 -translate-y-1/2">
          <SearchIcon />
        </button>

        <div className="absolute top-1/2 right-3 -translate-y-1/2 flex gap-3">
          <button><MicIcon /></button>
          <button><CameraIcon /></button>
        </div>
      </div>

     

      <div className={` flex flex-col lg:inline-flex lg:flex-row max-lg:bg-gray-500 z-10  max-lg:absolute duration-300 ${isMenuOpen ? "left-0" : "-left-[150%]"} max-lg:h-screen w-75 lg:border-0  justify-center items-center lg:justify-between gap-4 lg:gap-8 lg:w-auto mb-4 lg:mb-0 order-1 lg:order-2`}>
        <button className="lg:hidden" onClick={() => setIsMenuOpen(false)}><Crossicon/></button>
        {logoImage.map((items, index) => (
          <div
            key={index}
            className={`flex gap-1 justify-center items-center ${
              index === 1 ? "border-t-2 border-b-2 w-15  lg:border-l-2 lg:border-t-0 lg:border-b-0 lg:border-r-2 mx-auto lg:w-25" : ""
            }`}
          >
            <button >{items.image}</button>
          
          </div>
          
        ))}
      </div>
      

  </div>


  <div className='bg-[#F8F8F8]'>
    <div className='flex flex-col sm:flex-row justify-between max-w-309.75 w-full mx-auto  py-4 px-4 lg:pl-2'>
      <div className='flex flex-wrap justify-center lg:justify-between gap-3 lg:gap-0 max-w-109.5 w-full mx-auto lg:mx-0 mb-4 lg:mb-0'>
        {Link.map((items, index) => (
          <a
            key={index}
            href=""
            className='text-[14px] lg:text-[16px] hover:text-blue-600 transition-colors'
          >
            {items.link}
          </a>
        ))}
      </div>
      <div className='flex justify-center lg:justify-end items-center w-full lg:max-w-40.75'>
        <a
          href="tel:9053783649"
          className='text-[14px] lg:text-[16px] leading-[120%] hover:text-blue-600 transition-colors'
        >
          📞+91 771 090 5855
        </a>
      </div>
    </div>
  </div>
</section>
    )
}
export default Header