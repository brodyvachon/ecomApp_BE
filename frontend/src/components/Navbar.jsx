import React, { useContext, useState } from 'react';
import { assets } from '../assets/assets';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const location = useLocation(); // Get the current route


  const { setShowSearch, getCartCount, navigate, token, setToken, setCartItems, selectedCurrency, setSelectedCurrency } = useContext(ShopContext);

  const logout = () => {
    navigate('/login');
    localStorage.removeItem('token');
    setToken('');
    setCartItems({});
  };

  // Conditionally apply margin-top based on the current route
  const navbarMargin = location.pathname === '/' ? 'mt-0 md:mt-12' : 'mt-0';

  return (
    <div
      className={`absolute ${navbarMargin} top-0 left-0 w-full z-20 ${location.pathname === '/' ? (hovered ? 'bg-white text-black' : 'md:bg-transparent bg-white text-white') : 'bg-white text-black'
        } transition-all duration-300`}
      onMouseEnter={() => setHovered(true)} // Set hovered to true on hover
      onMouseLeave={() => setHovered(false)} // Set hovered to false when hover ends
    >
      <div className='py-2 text-sm text-gray-500'>
        <div className='hidden sm:flex justify-end items-center text-left mx-2'>
          <div className='flex items-center gap-2.5'>
            <img className='w-3 h-3 cursor-pointer' src={assets.profile_icon} alt="" />
            <Link to='/login'>
              <p className='cursor-pointer'>Account</p>
            </Link>
            <div className='self-stretch w-px bg-gray-400' />
            <Link to='/qualitystatement'>
              <p className='cursor-pointer'>Quality Statement</p>
            </Link>
            <div className='self-stretch w-px bg-gray-400' />
            <p className='cursor-pointer'>Email Sign Up</p>
            <div className='self-stretch w-px bg-gray-400' />
            <select
              value={selectedCurrency}
              onChange={(e) => setSelectedCurrency(e.target.value)}
              className="bg-transparent text-sm outline-none"
            >
              <option value="CAD">CAD</option>
              <option value="USD">USD</option>
            </select>
          </div>
        </div>
      </div>

      <div className='flex items-center justify-between w-full -mx-5 mt-5'>
        {/* Logo in the center */}
        <div className='absolute left-1/2 transform -translate-x-1/2'>
          <Link to='/'>
            {/* Mobile logo: always logo2, visible up to md */}
            <img
              src={assets.logo2}
              className='w-20 min-w-[250px] min-h-[53.5px] md:hidden'
              alt='Logo Mobile'
            />

            {/* Desktop logo: dynamic switching based on path and hover */}
            <img
              src={
                location.pathname === '/'
                  ? hovered
                    ? assets.logo2
                    : assets.logo3
                  : assets.logo2
              }
              className='hidden md:block w-20 min-w-[309px] min-h-[66px]'
              alt='Logo Desktop'
            />
          </Link>
        </div>

        {/* Other elements on the right */}
        <div className='flex items-center justify-end gap-6 ml-auto'>
          {/* Search Icon - Hidden on small screens */}
          {/*<img onClick={() => setShowSearch(true)} src={assets.search_icon} className='hidden sm:block w-5 cursor-pointer' alt='Search' /> */}

          {/* Profile Icon - Hidden on small screens */}
          <div className='hidden sm:block group relative'>
            <img onClick={() => token ? null : navigate('/login')} className='w-5 cursor-pointer' src={assets.profile_icon} alt='' />
            {token && (
              <div className='group-hover:block hidden absolute dropdowm-menu right-0 pt-4'>
                <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded'>
                  <p className='cursor-pointer hover:text-black'>My Profile</p>
                  <p onClick={() => navigate('/orders')} className='cursor-pointer hover:text-black'>Orders</p>
                  <p onClick={logout} className='cursor-pointer hover:text-black'>Logout</p>
                </div>
              </div>
            )}
          </div>

          {/* Cart Icon - Hidden on small screens */}
          <Link to='/cart' className='hidden sm:block relative'>
            <img src={assets.cart_icon} className='w-5 cursor-pointer' alt='' />
            <p className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]'>{getCartCount()}</p>
          </Link>

          {/* Menu Icon - Visible only on small screens */}
          <img onClick={() => setVisible(true)} src={assets.menu_icon} className='block sm:hidden w-5 cursor-pointer' alt='Menu' />
        </div>
      </div>

      {/* Side Screen */}
      {visible && (
        <div className='fixed top-0 right-0 w-64 h-full bg-white shadow-lg z-30 transition-transform transform translate-x-0'>
          <button
            className='absolute top-4 right-4 text-gray-500'
            onClick={() => setVisible(false)}
          >
            ✕
          </button>
          <ul className='flex flex-col gap-4 mt-16 px-6'>
            <li>
              <NavLink to='/collection' className='text-gray-700 hover:text-black' onClick={() => setVisible(false)}>
                Collection
              </NavLink>
            </li>
            <li>
              <NavLink to='/about' className='text-gray-700 hover:text-black' onClick={() => setVisible(false)}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to='/contact' className='text-gray-700 hover:text-black' onClick={() => setVisible(false)}>
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      )}

      <div className='flex items-center justify-center font-medium py-6 mt-5'>
        <ul className='hidden sm:flex gap-5 text-sm'>
          <NavLink to='/collection?Category=Skincare' className='flex flex-col items-center gap-1'>
            <p className='hover:text-gray-500'>SKINCARE</p>
          </NavLink>
          <NavLink to='/collection?Category=Haircare' className='flex flex-col items-center gap-1'>
            <p className='hover:text-gray-500'>HAIR CARE</p>
          </NavLink>
          <NavLink to='/accessories' className='flex flex-col items-center gap-1'>
            <p className='hover:text-gray-500'>ACCESSORIES</p>
          </NavLink>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;