import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/assets';
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {

  const [currentState, setCurrentState] = useState('LOGIN');
  const { token, setToken, navigate, backendUrl } = useContext(ShopContext);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      if (currentState === 'SIGNUP') {

        const response = await axios.post(backendUrl + '/api/user/register', { name, email, password });
        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem('token', response.data.token);


          // Ensure Client-Side Execution
          if (typeof window !== "undefined") {
            localStorage.setItem('token', response.data.token);
          }
        } else {
          toast.error(response.data.message);

        }
      } else {

        const response = await axios.post(backendUrl + '/api/user/login', { email, password });
        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem('token', response.data.token);

          // Ensure Client-Side Execution
          if (typeof window !== "undefined") {
            localStorage.setItem('token', response.data.token);
          }
        } else {
          toast.error(response.data.message);
        }
      }

    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (token) {
      navigate('/');
      if (currentState === 'SIGNUP') {
        toast.success('Successfully Registered', { autoClose: 1000 })
      }
      else {
        toast.success('Successfully Logged In', { autoClose: 1000 });
      }
    }
  }, [token])

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
      <div className='flex flex-col items-center gap-2 mb-2 mt-2'>
        <p className='text-2xl font-semibold'>{currentState}</p>
        <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
        <div>
          {currentState === 'SIGNUP' ? '' : <p className='text-center text-sm text-gray-500'>Shop your styles, save top picks to your wishlist,<br /> track those orders & train with us.</p>}
          {currentState === 'LOGIN' ? '' : <p className='text-center text-sm text-gray-500'>One account, across all apps, just to make things a <br /> little easier.</p>}
        </div>
      </div>
      {currentState === 'LOGIN' ? '' : <input onChange={(e) => setName(e.target.value)} value={name} type='text' className='w-[80%] px-3 py-2 border border-gray-800' placeholder='Name' required />}
      <input onChange={(e) => setEmail(e.target.value)} value={email} type='email' className='w-[80%] px-3 py-2 border border-gray-800' placeholder='Email' required />
      <input onChange={(e) => setPassword(e.target.value)} value={password} type='password' className='w-[80%] px-3 py-2 border border-gray-800' placeholder='Password' required />
      {
        currentState === 'LOGIN' ? '' : <div className='w-[80%] text-sm text-gray-600 border-gray-600 border py-3 px-5'>
          <p className='mb-2'>Password Must Contain:</p>
          <p className='mb-2'> •  At Least Eight Characters</p>
          <p className='mb-2'> •  Numbers (0-9)</p>
          <p className='mb-2'> •  Lower Case Letters (a-z) </p>
          <p className='mb-2'> •  Upper Case Letters (A-Z)</p>
        </div>
      }
      <div className='w-full flex flex-col items-center justify-between text-sm mt-[-8px]'>
        <p className='cursor-pointer my-2 font-semibold underline'>Forgot Your Password?</p>
        <button className='bg-black text-white font-semibold text-lg px-20 py-3 mt-3 rounded-full'>{currentState === 'LOGIN' ? 'LOG IN' : 'SIGN UP'}</button>
        <div className='inline-flex items-center gap-2 my-4'>
          {currentState === 'SIGNUP' ? '' : <p>Don't Have An Account?</p>}
          {currentState === 'LOGIN' ? '' : <p>Already Have An Account?</p>}
          {
            currentState === 'LOGIN' ? <p onClick={() => setCurrentState('SIGNUP')} className='cursor-pointer font-semibold underline'>Sign Up</p> : <p onClick={() => setCurrentState('LOGIN')} className='cursor-pointer font-semibold underline'>Login</p>
          }
        </div>
      </div>
    </form>
  )
}

export default Login
