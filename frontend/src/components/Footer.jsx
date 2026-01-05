import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr_3fr] gap-14 my-10 mt-40 text-sm'>

        {/* Gray Line */}
        <div className='col-span-full border-t border-gray-300 my-3'></div>

        <div className="flex flex-col sm:flex-row justify-between gap-16">
          <div>
            <p className="text-base font-semibold mb-5 whitespace-nowrap">HELP</p>
            <ul className="flex flex-col gap-1 text-gray-600">
              <Link to='/FAQ'>
                <li className="whitespace-nowrap">FAQ</li>
              </Link>
              <Link to='/FAQ'>
                <li className="whitespace-nowrap">Delivery Information</li>
              </Link>
            </ul>
          </div>


          <div>
            <p className="text-base font-semibold mb-5 whitespace-nowrap">MY ACCOUNT</p>
            <ul className="flex flex-col gap-1 text-gray-600">
              <Link to='/login'>
                <li className="whitespace-nowrap">Login</li>
              </Link>
              <Link to='/login'>
                <li className="whitespace-nowrap">Register</li>
              </Link>
            </ul>
          </div>

          <div>
            <p className="text-base font-semibold mb-5 whitespace-nowrap">PAGES</p>
            <ul className="flex flex-col gap-1 text-gray-600">
              <Link to='/'>
                <li className="whitespace-nowrap">Home</li>
              </Link>
              <Link to='/about'>
                <li className="whitespace-nowrap">About Us</li>
              </Link>
              <Link to='/privacypolicy'>
                <li className="whitespace-nowrap">Privacy Policy</li>
              </Link>
            </ul>
          </div>

        </div>

      </div>

      <div>
        <hr />
        <p className='py-5 text-sm text-center'>© 2025 Belle Écroce. Rooted in elegance, crafted with care.</p>
      </div>
    </div>
  )
}

export default Footer
