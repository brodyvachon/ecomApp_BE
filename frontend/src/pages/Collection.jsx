import React, { useContext, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom'; // Import useLocation
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState([]);
  const location = useLocation(); // Get the current location

  // Extract the query parameter
  const queryParams = new URLSearchParams(location.search);
  const currentCategory = queryParams.get('Category'); // Get the "Category" query parameter

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setSubCategory((prev) => [...prev, e.target.value]);
    }
  };

  const applyFilter = () => {
    let productsCopy = products.slice();

    if (showSearch && search) {
      productsCopy = productsCopy.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter((item) => category.includes(item.category));
    }

    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter((item) => subCategory.includes(item.subCategory));
    }

    // Apply sorting
    if (sortType === "low-high") {
      productsCopy.sort((a, b) => a.price - b.price); // Sort by price ascending
    } else if (sortType === "high-low") {
      productsCopy.sort((a, b) => b.price - a.price); // Sort by price descending
    }

    setFilterProducts(productsCopy);
  };

  useEffect(() => {
    applyFilter();
  }, [category, subCategory, search, showSearch, products, sortType]);

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const initialSubCategory = queryParams.get('Category');
    if (initialSubCategory) {
      setCategory([initialSubCategory]);
    }
  }, [location.search]);

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
      {/* Filter Options */}
      <div className='min-w-60'>
        <p
          onClick={() => setShowFilter(!showFilter)}
          className='my-2 text-xl flex items-center cursor-pointer gap-2'
        >
          FILTERS
          <img
            className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`}
            src={assets.dropdown_icon}
          />
        </p>
        {/* SubCategory Filter */}
        <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>Product Type</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            {/* Conditionally render filter options based on the query parameter */}
            {currentCategory === 'Haircare' && (
              <p className='flex gap-2'>
                <input
                  className='w-3'
                  type='checkbox'
                  value={'Hair and Scalp Treatments'}
                  onChange={toggleSubCategory}
                />{' '}
                Hair and Scalp Treatments
              </p>
            )}
            {currentCategory === 'Skincare' && (
              <>
                <p className='flex gap-2'>
                  <input
                    className='w-3'
                    type='checkbox'
                    value={'Serums'}
                    onChange={toggleSubCategory}
                  />{' '}
                  Serums
                </p>
                <p className='flex gap-2'>
                  <input
                    className='w-3'
                    type='checkbox'
                    value={'Moisturizers'}
                    onChange={toggleSubCategory}
                  />{' '}
                  Moisturizers
                </p>
                <p className='flex gap-2'>
                  <input
                    className='w-3'
                    type='checkbox'
                    value={'Cleansers'}
                    onChange={toggleSubCategory}
                  />{' '}
                  Cleansers
                </p>
                <p className='flex gap-2'>
                  <input
                    className='w-3'
                    type='checkbox'
                    value={'Toners'}
                    onChange={toggleSubCategory}
                  />{' '}
                  Toners
                </p>
              </>
            )}
            {currentCategory === null && (
              <>
                <p className='flex gap-2'>
                  <input
                    className='w-3'
                    type='checkbox'
                    value={'Hair and Scalp Treatments'}
                    onChange={toggleSubCategory}
                  />{' '}
                  Hair and Scalp Treatments
                </p>
                <p className='flex gap-2'>
                  <input
                    className='w-3'
                    type='checkbox'
                    value={'Serums'}
                    onChange={toggleSubCategory}
                  />{' '}
                  Serums
                </p>
                <p className='flex gap-2'>
                  <input
                    className='w-3'
                    type='checkbox'
                    value={'Moisturizers'}
                    onChange={toggleSubCategory}
                  />{' '}
                  Moisturizers
                </p>
                <p className='flex gap-2'>
                  <input
                    className='w-3'
                    type='checkbox'
                    value={'Cleansers'}
                    onChange={toggleSubCategory}
                  />{' '}
                  Cleansers
                </p>
                <p className='flex gap-2'>
                  <input
                    className='w-3'
                    type='checkbox'
                    value={'Toners'}
                    onChange={toggleSubCategory}
                  />{' '}
                  Toners
                </p>
                <p className='flex gap-2'>
                  <input
                    className='w-3'
                    type='checkbox'
                    value={'Bag'}
                    onChange={toggleSubCategory}
                  />{' '}
                  Bags
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title text1={'ALL'} text2={'PRODUCTS'} />
          {/* Product Sort */}
          <select
            onChange={(e) => setSortType(e.target.value)}
            className='border-2 border-gray-300 text-sm px-2'
          >
            <option value='relavent'>Sort By: Relavent</option>
            <option value='low-high'>Sort By: Low-High</option>
            <option value='high-low'>Sort By: High-Low</option>
          </select>
        </div>

        {/* Map Products */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 gap-y-6'>
          {filterProducts.map((item, index) => (
            <ProductItem key={index} name={item.name} id={item._id} price={item.price} image={item.image} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collection;