import React from 'react';
import { assets } from '../assets/assets';

const Integrity = () => {
    return (
        <div className="relative w-screen min-h-[50vh] md:min-h-[70vh] overflow-hidden -mx-4 sm:-mx-[3vw] md:-mx-[5vw] lg:-mx-[7vw] bg-black">
            <div className="flex flex-col sm:flex-row h-full items-center sm:items-stretch mx-5 sm:mx-5 md:mx-2">
                <div className="w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0 mx-5 md:mx-20">
                    <div className="">
                        <h1 className="prata-regular text-xl sm:py-3 md:text-xl lg:text-3xl leading-relaxed text-gray-200">
                            Belle Écorce—where nature’s elegance meets modern skincare.
                        </h1>
                        <p className='text-white mt-2 sm:mt-3 md:mt-4 lg:mt-5'>We believe beauty should never come at the cost of your values. That’s why our products are 100% vegan, cruelty-free, and never tested on animals.</p>
                    </div>
                </div>
                <div className="w-full sm:w-1/2 flex items-center justify-center">
                    <div className="flex flex-col sm:flex-row items-center sm:items-center min-h-[auto] sm:min-h-[50vh] md:min-h-[70vh] py-4 sm:py-0 md:py-2">
                        <img
                            className="max-h-[325px] object-contain"
                            src={assets.integrity_img}
                            alt=""
                        />
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Integrity;