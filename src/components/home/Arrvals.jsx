'use client'
import { arrivals } from '@/coman/Helper';
import { LikeIcon } from '@/coman/icon';
import Image from 'next/image';
import React,{useState} from 'react';

const Arrvals = () => {
    const[liked,setliked] = useState({});
    return (
        <>
            <section className='max-w-330 mx-auto px-4 xl:px-0'>

                <div className='w-full flex flex-col sm:flex-row justify-between items-center py-8 xl:py-17.5'>
                    <h1 className='text-3xl md:text-4xl xl:text-15 font-regular text-center sm:text-left'>NEW ARRIVALS</h1>
                    <h3 className='text-base xl:text-5 font-bold underline mt-2 sm:mt-0'>See all items</h3>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:flex gap-6 xl:gap-12.25'>
                    {arrivals.map((items, index) => (
                        <div key={index}>
                            <div className='bg-[#F6F6F6] h-[300px] w-[293px]'>
                                <div className='relative'>
                                    <button className={`absolute right-2 top-3 rounded-full bg-white p-2 group`}
                                    onClick = {() => setliked(prev => ({...prev, [index]: !prev[index]}))}>
                                        <LikeIcon  isbuttonclick ={!!liked[index]}/>
                                    </button>
                                    <Image src={items.image} width={239} height={147} alt="no img" className='mx-auto pt-20' />
                                </div> 
                            </div>
                                <h1 className='text-[18px] italic  pt-3 font-semibold'>{items.title}</h1>
                                <p className='text-[20px] font-normal italic  text-gray-500'>{items.description}</p>
                                <div className='flex gap-3'>
                                <p className='font-bold text-[20px]'>₹{items.price}</p>
                                <p className='mt-1 font-normal  line-through text-gray-500 '>₹{items.oldprice}</p>
                                <p className='text-[#388E3C] mt-1 text-[16px] font-bold'>{items.discount}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section >
        </>
    )
}

export default Arrvals;