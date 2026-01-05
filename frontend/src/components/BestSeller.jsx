import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';
import { Link } from 'react-router-dom';

const BestSeller = () => {

    const { products } = useContext(ShopContext);
    const [bestSeller, setBestSeller] = useState([]);

    useEffect(() => {
        const bestProduct = products.filter((item) => (item.bestseller));
        setBestSeller(bestProduct.slice(0, 5))
    }, [products])

    return (
        <div className='my-10 mx-auto w-full max-w-screen-xl'>
            <div className='flex text-3xl py-8 justify-between'>
                <h1 className='font-medium'>Bestsellers</h1>
                <Link to="/collection">
                    <p className='text-xs sm:text-sm md:text-base text-gray-600 cursor-pointer'>
                        View All →
                    </p>
                </Link>
            </div>

            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
                {
                    bestSeller.map((item, index) => (
                        <div key={index}>
                            <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default BestSeller
