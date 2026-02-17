import { shopData } from '@/coman/Helper';
import Image from 'next/image';
import React from 'react'

const Shop = () => {
  return (
    <>
   <section className='max-w-330 mx-auto px-4 lg:px-0'>
        <h1 className='text-3xl md:text-4xl lg:text-[60px] lg:leading-auto text-[#151414] py-8 lg:py-17.5 text-center lg:text-left font- bold'>
            SHOP BY COLLECTION
        </h1>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-0'>
        {shopData.map((items,index) => (
            <div key={index} className='relative mx-auto'>
                <Image src={items.image} alt='' width={440} height={618} className=''/>
                <button className='text-black text-[30px] italic  font-font-normal left-25 sm:left-34 lg:left-39 hover:text-blue-300 bg-white px-4 py-1 absolute bottom-15'>{items.title}</button>
            </div>
        ))}
       
    </div>

    </section>
    
    </>
  )
}

export default Shop;