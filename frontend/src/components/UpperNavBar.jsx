import React from 'react';
import { assets } from '../assets/assets';

const UpperNavBar = () => {
  return (
    <div className='hidden md:block -mx-4 sm:-mx-[3vw] md:-mx-[5vw] lg:-mx-[7vw] w-screen bg-gray-100 py-2 text-sm text-gray-500'>
      <div className='max-w-7xl mx-auto flex justify-end items-center text-left'>
        <div className='flex items-center gap-2.5 px-10'>
          {/* Vertically centered icon */}
          <img className='w-3 h-3 cursor-pointer' src={assets.profile_icon} alt="" />
          <p className='cursor-pointer'>Account</p>
          <div className='self-stretch w-px bg-gray-400' />
          <p>Help</p>
          <div className='self-stretch w-px bg-gray-400' />
          <p>Email Sign Up</p>
          <div className='self-stretch w-px bg-gray-400' />
          <p>Blog</p>
        </div>
      </div>
    </div>
  );
};

export default UpperNavBar;
