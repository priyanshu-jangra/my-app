import Image from 'next/image';
import React from 'react'
import { footerData, socialData } from './Helper';

const Footer = () => {
  return (
    <>
   <footer className='max-w-full w-full bg-black mt-7.5 md:mt-25 pt-5 md:pt-12.5 px-7.5 md:px-15'>
      <div className='flex flex-col gap-5 lg:flex-row xl:justify-between  text-white border-gray-500 border-b-2 border-t-2'>
        <div className='px-10 py-12.5 md:px-13.75 md:py-17.5 lg:px-2 xl:px-18.75 lg:py-30'>
          <h1 className='text-[26px] sm:text-12.5 md:text-[76px] lg:[30px] xl:text-[96px] font-semibold text-center xl:text-left '>ARE YOU <br />INTERESTED ?</h1>
        </div>
        <div className='max-w-full mx-auto xl:max-w-150  border-t-2 lg:border-l-2 lg:border-t-0 border-gray-500 px-5 py-7.5 md:px-10 lg:px-5 md:py-15'>
          <Image src="/img/logo.png" width="168" height="75" alt="footer logo" className='mx-auto md:mx-0'/>
          <div className='flex flex-col justify-center items-center sm:justify-start md:items-start gap-7.5 sm:flex-row md:justify-between mt-7.5'>
            <div className='flex flex-col px-5'>
              <h1 className='text-[18px] font-semibold mb-5'>Quick Links</h1>
              <ul className='list-disc px-7.5 text-gray-400 flex flex-col gap-2.5'>
                {footerData.map((items,index)=>(
                <a key={index} href={items.link}><li  className=''>{items.title}</li></a>                   
                ))}
              </ul>
            </div>
            <div className='flex flex-col px-5 gap-2.5 text-gray-500'>
              <h1 className='text-[18px] font-semibold text-white'>Contact Info</h1>
              {socialData.map((items,index)=>(
              <div key={index} className='flex gap-1'>
                <a ><img src={items.image}/></a><a href="">{items.title}</a>
              </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <h1 className='text-gray-400 text-[14px] font-light text-center py-4'>&copy; Copyright 2025 ATHLOS | All Rights Reserved</h1>
    </footer>
    </>
  )
}

export default Footer;