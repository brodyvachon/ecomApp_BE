import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';
import { Link } from 'react-router-dom';
import { assets } from '../assets/assets';

const BestSeller = () => {

    const { products } = useContext(ShopContext);
    const [bestSeller, setBestSeller] = useState([]);

    useEffect(() => {
        const bestProduct = products.filter((item) => (item.bestseller));
        setBestSeller(bestProduct.slice(0, 5))
    }, [products])

    return (
        <div className="my-10 mx-auto w-full max-w-screen-xl">
            <div className="flex text-3xl py-8 justify-center">
                <h1 className="text-xl font-semibold">Discover Belle Écorce</h1>
            </div>

            <div className="grid grid-cols-3 gap-y-0 place-items-center">
                <div className="relative w-[90%]">
                    <Link to='/collection?Category=Skincare'>
                        <img
                            className="w-full h-auto object-cover opacity-90"
                            src={assets.skincare_img}
                            alt="Skin Care"
                        />
                        <button className="absolute inset-0 flex items-center justify-center text-white text-lg font-semibold bg-black bg-opacity-0 hover:bg-opacity-50 transition">
                            Skin Care
                        </button>
                    </Link>
                </div>

                <div className="relative w-[90%]">
                    <Link to='/collection?Category=Haircare'>
                        <img
                            className="w-full h-auto object-cover opacity-90"
                            src={assets.hair_img}
                            alt="Hair"
                        />
                        <button className="absolute inset-0 flex items-center justify-center text-white text-lg font-semibold bg-black bg-opacity-30 hover:bg-opacity-50 transition">
                            Hair
                        </button>
                    </Link>
                </div>

                <div className="relative w-[90%]">
                    <Link to='/accessories'>
                        <img
                            className="w-full h-auto object-cover opacity-90"
                            src={assets.accessories_img}
                            alt="Accessories"
                        />
                        <button className="absolute inset-0 flex items-center justify-center text-white text-lg font-semibold bg-black bg-opacity-30 hover:bg-opacity-50 transition">
                            Accessories
                        </button>
                    </Link>
                </div>
            </div>
        </div>

    )
}

export default BestSeller
