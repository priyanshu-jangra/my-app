import { sellerData } from '@/coman/Helper';
import Image from 'next/image';
import React from 'react'

const Seller = () => {
    return (
            <>
           <section className='max-w-330 mx-auto'>
            <h1 className='text-3xl md:text-4xl xl:text-[60px] font-bold text-center lg:text-left font-regular leading-auto text-[#151414] py-17.5'>BEST SELLERS</h1>
            <div className='w-full flex flex-col lg:flex-row gap-5 xl:justify-between'>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-x-5 xl:gap-x-13 gap-y-4'>
                    {sellerData.slice(1).map((items,index)=>(
                    <div key={index} className={`max-w-79.75 mx-auto `}>
                        <Image src={items.image} width="319" height="295" alt="shoes 1" className='w-75 h-62.5 sm:w-79.75 sm:h-73.75 hover:scale-105 duration-150'/>
                        <h2 className='text-[18px] sm:text-5 md:text-[22px] lg:text-6 font-semibold text-[#000000] mt-5'>{items.title}</h2>
                        <h2><span className='text-[16px] md:text-[18px] lg:text-5 font-regular line-through'>₹ {items.price}</span><span className='text-[12px] md:text-[15px] lg:text-[18px] font-semibold'>  ₹ {items.oldprice}</span></h2>
                    </div>
                    ))}
                </div>
                <div>
                    {sellerData.slice(0,1).map((items,index) => (
                    <div key={index} className='max-w-79.75 lg:max-w-full mx-auto '>
                        <Image src={items.image} width="577" height="693" alt="shoes 1" className='w-75 h-65.5 lg:w-144.25 lg:h-173.25  hover:scale-105 duration-150' />
                        <h2 className='text-[18px] sm:text-5 md:text-[22px] lg:text-6 font-semibold text-[#000000] mt-6'>{items.title}</h2>
                        <h2><span className='text-[16px] md:text-[18px] lg:text-5 font-regular line-through'>₹ {items.price}</span><span className='text-[12px] md:text-[15px] lg:text-[18px] font-semibold'>  ₹ {items.oldprice}</span></h2>
                    </div>
                    ))}
                </div>
            </div>
        </section>
        </>
    )
} 
export default Seller;