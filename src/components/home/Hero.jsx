import React from 'react'
import Image from 'next/image';

const Hero = () => {
  return (
    <section className='bg-[url("/img/bg.png")] bg-cover bg-no-repeat py-8 xl:pt-15 xl:pb-15'>
      <div className='relative max-w-321.25 mx-auto px-4 xl:px-0'>

        <div className='relative w-full aspect-video lg:w-150 xl:w-201.25 lg:h-130 xl:h-175 mx-auto xl:mx-0 mb-6 xl:mb-0'>
          <Image src="/img/bgshoes.png" alt="shoes img" fill className='object-contain'/>
        </div>

        <div className='sm:absolute right-10  sm:top-12.5 lg:top-20 xl:top-0 xl:right-42.5 xl:max-w-188.5 xl:py-8 mb-6 xl:mb-0'>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-12.5 xl:text-[70px] font-bold leading-tight xl:leading-[120%] text-center xl:text-left">
            <div className='flex justify-center xl:justify-start items-center gap-1 mb-2'>
              <span>INTRODUCE</span>
              <Image src="/img/mask.png" width={76} height={78} alt="no img" className='w-10 h-10 xl:w-19 xl:h-19.5'/>
            </div>
            ATHHLOS GEL-FLUX <br />
            <span className="text-black">3 CUSHION</span>
          </h1>
        </div>

        <div className=' space-y-3 mb-6 xl:space-y-0 xl:mb-0'>
          <button className='block sm:absolute sm:top-5 md:top-7.5 xl:top-12.5 sm:left-10 md:left-20 xl:left-25 border border-white text-sm xl:text-[16px] px-4 xl:px-10 py-2 xl:py-3 w-full sm:w-auto hover:bg-gray-400 hover:text-red-500'>GEL Cushioning Systems</button>
          <button className='block sm:absolute sm:top-37.5 md:top-50 xl:top-66.5 sm:left-12.5 xl:left-2.5 border border-white text-sm xl:text-[16px] px-4 xl:px-8 py-2 xl:py-3 w-full sm:w-auto backdrop-blur  hover:bg-gray-400 hover:text-red-500'>Breathable Mesh Upper</button>
          <button className='block sm:absolute sm:top-2.5 md:top-5 xl:top-45 sm:right-12.5 md:right-25 xl:right-50 border border-white text-sm xl:text-[16px] px-4 xl:px-4 py-2 xl:py-3 w-full sm:w-auto backdrop-blur  hover:bg-gray-400 hover:text-red-500'>Stability And Responsive</button>
          <button className='block sm:absolute sm:top-45 lg:top-62.5 xl:top-65 sm:right-25 md:right-42.5 xl:right-107.5 border border-white text-sm xl:text-[16px] px-4 xl:px-4 py-2 xl:py-3 w-full sm:w-auto backdrop-blur hover:bg-gray-400 hover:text-red-500'>Performance Without Distraction</button>
        </div>

        <div className="xl:absolute xl:bottom-22.5 xl:right-30 xl:max-w-126.75 mb-6 xl:mb-5 px-4">
          <h3 className="font-semibold text-lg xl:text-[24px]">Collaboration information</h3>
          <p className="text-sm xl:text-[16px] mt-2 xl:leading-[150%]">Lorem ipsum dolor sit amet consectetur. Integer sem quis felis tempor quisque pellentesque nibh. Aliquam non risus urna purus proin a ornare etiam. Auctor venenatis volutpat ac iaculis consectetur etiam sit vestibulum. Mi adipiscing nulla </p>
        </div>

        <div className='xl:absolute xl:bottom-0'>
          <h1 className='font-medium text-xl sm:text-2xl xl:text-[48px] leading-tight xl:leading-[120%]'>COMFORT & <br />PERFORMANCE</h1>
          <div className='w-full max-w-sm xl:w-145.5 h-2 xl:h-2 bg-blue-700 rounded-full mt-4 xl:mt-12.5'></div>
        </div>

      </div>
    </section>
  )
}

export default Hero