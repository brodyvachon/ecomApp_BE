import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Collection from './pages/Collection'
import About from './pages/About'
import Contact from './pages/Contact'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Login from './pages/Login'
import PlaceOrder from './pages/PlaceOrder'
import Orders from './pages/Orders'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SearchBar from './components/SearchBar'
import Accessories from './pages/Accessories'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Verify from './pages/Verify'
import QualityStatement from './pages/QualityStatement'
import FAQ from './pages/FAQ'
import PrivacyPolicy from './pages/PrivacyPolicy'

const App = () => {
  return (
    <div className='px-4 sm:px-[3vw] md:px-[5vw] lg:px-[7vw]'>

      <ToastContainer />
      <Navbar />
      <SearchBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/collection' element={<div className="mt-20 sm:mt-[20vh] md:mt-[20vh] lg:mt-[25vh]"><Collection /></div>} />
        <Route path="/accessories" element={<div className="mt-20 sm:mt-[20vh] md:mt-[20vh] lg:mt-[25vh]"><Accessories /></div>} />
        <Route path="/qualitystatement" element={<div className="mt-20 sm:mt-[20vh] md:mt-[20vh] lg:mt-[25vh]"><QualityStatement /></div>} />
        <Route path="/about" element={<div className="mt-20 sm:mt-[20vh] md:mt-[20vh] lg:mt-[25vh]"><About /></div>} />
        <Route path="/contact" element={<div className="mt-20 sm:mt-[20vh] md:mt-[20vh] lg:mt-[25vh]"><Contact /></div>} />
        <Route path="/FAQ" element={<div className="mt-20 sm:mt-[20vh] md:mt-[20vh] lg:mt-[25vh]"><FAQ /></div>} />
        <Route path="/privacypolicy" element={<div className="mt-20 sm:mt-[20vh] md:mt-[20vh] lg:mt-[25vh]"><PrivacyPolicy /></div>} />
        <Route path="/product/:productId" element={<div className="mt-20 sm:mt-[20vh] md:mt-[20vh] lg:mt-[25vh]"><Product /></div>} />
        <Route path="/cart" element={<div className="mt-20 sm:mt-[20vh] md:mt-[20vh] lg:mt-[25vh]"><Cart /></div>} />
        <Route path="/login" element={<div className="mt-20 sm:mt-[20vh] md:mt-[20vh] lg:mt-[25vh]"><Login /></div>} />
        <Route path="/place-order" element={<div className="mt-20 sm:mt-[20vh] md:mt-[20vh] lg:mt-[25vh]"><PlaceOrder /></div>} />
        <Route path="/orders" element={<div className="mt-20 sm:mt-[20vh] md:mt-[20vh] lg:mt-[25vh]"><Orders /></div>} />
        <Route path="/verify" element={<div className="mt-20 sm:mt-[20vh] md:mt-[20vh] lg:mt-[25vh]"><Verify /></div>} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App

