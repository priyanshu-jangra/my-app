import { collectionData } from '@/coman/Helper';
import Image from 'next/image';
import React from 'react'

const Collection = () => {
  return (
    <>
     <section className='max-w-330 mx-auto px-4 lg:px-0'>
        <h1 className='text-3xl md:text-4xl lg:text-[56px] font-bold text-center lg:text-left leading-auto text-[#151414] py-8 lg:py-16'>
            OUR NEW COLLECTION
        </h1>

       <div className='max-w-7xl mx-auto px-4'>
  <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8'>
    {collectionData.map((items, index) => (
      <div
        key={index}
        className={`group relative h-[500px] lg:h-[850px]  hover:shadow-2xl  duration-300 ${index % 2 === 1 ? "lg:mt-12" : "lg:-mt-12"}`}
      >
        <div
          className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
          style={{ backgroundImage: `url(${items.image})` }}
        />

        <div className="absolute inset-0 flex flex-col justify-end py-10 px-12">
          <div className="max-w-lg">
            <h1 className='font-bold text-3xl lg:text-4xl text-white mb-4'>
              {items.title}
            </h1>
            <button className=' text-white font-medium text-lg border-2 border-white px-2 py-2 hover:scale-105 transition-all duration-300'>
              SHOP NOW
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>
    </section>
    </>
  )
}

export default Collection;