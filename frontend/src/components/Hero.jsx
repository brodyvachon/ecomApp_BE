import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div className='relative w-screen min-h-[70vh] md:min-h-[80vh] overflow-hidden -mx-4 sm:-mx-[3vw] md:-mx-[5vw] lg:-mx-[7vw]'>

      {/* Newsbar */}
      <div className='hidden sm:block py-4 text-sm text-white bg-black'>
        <div className='flex justify-center items-center text-left mx-10 gap-20'>
          <p>&lt;</p>
          <p className='underline'>DISCOVER YOUR PERSONALIZED SKINCARE ROUTINE</p>
          <p>&gt;</p>
        </div>
      </div>

      {/* Video Section */}
      <div className="relative w-full h-full min-h-[70vh] md:min-h-[80vh]">
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover -z-10"
          src={assets.heroVideo}
          autoPlay
          loop
          muted
        />

        {/* Dark Tint Overlay */}
        <div className='absolute inset-0 bg-black opacity-60 -z-5'></div>

        {/* Button at bottom center */}
        <div className='absolute text-sm md:text-2xl font-semibold bottom-24 left-1/2 transform -translate-x-1/2 z-10 whitespace-nowrap text-white'>
          <h1>ROOTED IN ELEGANCE, CRAFTED WITH CARE</h1>
        </div>

        <div className='absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10'>
          <Link to='/collection?Category=Skincare'>
            <button className='text-white text-xs bg-black px-12 py-3 hover:bg-zinc-800 transition'>
              SHOP NOW
            </button>
          </Link>
        </div>
      </div>
    </div>


  )
}

export default Hero
