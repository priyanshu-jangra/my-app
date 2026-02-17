import Image from 'next/image';
import React from 'react'

const Ready = () => {
    return (
        <>
           <section className='relative bg-[url("/img/blue.png")] bg-cover xl:bg-contain bg-no-repeat 
                        max-w-[1320px] mx-auto min-h-[300px] sm:min-h-[400px] xl:min-h-[600px] 
                        pb-8 xl:pb-[80px] mt-16 xl:mt-[205px] px-4 xl:px-0'>

            <Image
                src="/img/shoes.png"
                width={680}
                height={509}
                alt="athlos shoes"
                className='absolute -top-12 sm:-top-20 xl:-top-26 left-0 w-48 sm:w-96 xl:w-[680px]'
            />

            <div className='absolute top-22 px-2 sm:top-12 xl:top-22 right-4 sm:right-8 lg:right-32 xl:right-23 
                         max-w-full sm:max-w-[400px] xl:max-w-[499px] w-full 
                         flex flex-col gap-4 sm:gap-6 xl:gap-[30px] text-white text-center xl:text-left'>
                <h1 className='font-semibold text-2xl px-2 sm:text-3xl md:text-4xl xl:text-[58px] leading-tight xl:leading-[110%]'>
                    Are you ready to lead the way
                </h1>
                <p className='text-base  px-2 sm:text-lg xl:text-[24px] font-medium'>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do.
                </p>
                <button className='bg-white px-4 py-2 text-[#FF0000] text-base sm:text-lg xl:text-[24px] 
                                font-bold w-32 sm:w-40 xl:w-[150px] mx-auto xl:mx-0 hover:bg-blue-300 '>
                    Explore
                </button>
            </div>
        </section>

        </>
    )
}

export default Ready;