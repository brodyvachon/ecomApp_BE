import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import RelatedProducts from '../components/RelatedProducts';

const Product = () => {
  const { productId } = useParams();
  const { products, currency, convertPrice, selectedCurrency, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState('');
  const [is_available, setIsAvailable] = useState(false);
  const [showSideScreen, setShowSideScreen] = useState(false);
  const [activeTab, setActiveTab] = useState('description');

  const fetchProductData = async () => {
    const product = products.find((item) => item._id === productId);
    if (product) {
      setProductData(product);
      setImage(product.image[0]); // Set the first image as default
      setIsAvailable(product.is_available || false); // Access the first variant's is_available
    }
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  return productData ? (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
      {/* Product Data */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
        {/* Product Images */}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {productData.image.map((item, index) => (
              <img
                onClick={() => setImage(item)}
                src={item}
                key={index}
                className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer'
                alt={`Product ${index}`}
              />
            ))}
          </div>
          <div className='w-full sm:w-[80%]'>
            <img className='w-full h-auto' src={image} alt='Selected Product' />
          </div>
        </div>

        {/* Product Information */}
        <div className='flex-1'>
          <h1 className='font-semibold text-lg mt-2'>{productData.name}</h1>
          <p className='mt-5 text-md font-semibold'>
            {currency}{convertPrice(productData.price)} <span className='text-xs'>({selectedCurrency})</span>
          </p>
          <p className='mt-5 text-gray-500 text-sm md:w-4/5'>
            {productData.description
              .split(/(?:<br>)/)
              .flatMap(line => line.split(/(?=\.:)/))
              .filter(line => line.trim().startsWith('.:'))
              .map((line, index) => {
                const content = line.replace(/^\.:\s*/, '• ');
                return (
                  <span key={index}>
                    {content}
                    <br />
                  </span>
                );
              })}
          </p>

          <div className='flex flex-col gap-4 my-8'>
            {is_available ? (
              <p className='text-green-600 font-medium'>In Stock</p>
            ) : (
              <p className='text-red-600 font-medium'>Out of Stock</p>
            )}
          </div>

          <button
            onClick={() =>
              is_available &&
              addToCart(
                productData._id,
                "default",
                productData.sku,
                productData.productId,
                productData.print_provider_id,
                productData.variantId
              )
            }
            className={`px-8 py-3 text-sm rounded-full font-semibold ${is_available
              ? "bg-black text-white active:bg-gray-700"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            disabled={!is_available}
          >
            {is_available ? "ADD TO CART" : "OUT OF STOCK"}
          </button>

          {/* Product Description and Ingredients */}
          {productData.category === 'Accessories' ? (
            // Show only the description for Accessories
            <>
              <hr className='mt-8 sm:w-3/5' />
              <div
                className='text-sm text-black mt-5 flex flex-col items-center gap-1 sm:w-3/5 cursor-pointer'
                onClick={() => { setShowSideScreen(true); setActiveTab('description') }} // Show side screen on click
              >
                <div className='flex justify-between items-center w-full'>
                  <p className='font-semibold'>DESCRIPTION</p>
                  <p className='font-bold'>&gt;</p>
                </div>
              </div>
            </>
          ) : (
            // Show both description and ingredients for other categories
            <>
              <hr className='mt-8 sm:w-3/5' />
              <div
                className='text-sm text-black mt-5 flex flex-col items-center gap-1 sm:w-3/5 cursor-pointer'
                onClick={() => { setShowSideScreen(true); setActiveTab('description') }} // Show side screen on click
              >
                <div className='flex justify-between items-center w-full'>
                  <p className='font-semibold'>DESCRIPTION</p>
                  <p className='font-bold'>&gt;</p>
                </div>
              </div>
              <div
                className='text-sm text-black mt-5 flex flex-col items-center gap-1 sm:w-3/5 cursor-pointer'
                onClick={() => { setShowSideScreen(true); setActiveTab('ingredients') }} // Show side screen on click
              >
                <div className='flex justify-between items-center w-full'>
                  <p className='font-semibold'>INGREDIENTS</p>
                  <p className='font-bold'>&gt;</p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Side Screen */}
      {showSideScreen && (
        <div className='fixed top-0 right-0 w-3/4 sm:w-1/3 h-full bg-white shadow-lg z-50 p-5'>
          <button
            className='text-black font-bold mb-4'
            onClick={() => setShowSideScreen(false)} // Close side screen
          >
            Close
          </button>
          {/* Tab Title */}
          <h2 className='text-lg font-semibold mb-4 capitalize'>
            {activeTab}
          </h2>

          {/* Conditional Rendering */}
          {activeTab === 'description' && (
            <ul className='list-disc list-inside text-sm text-gray-500 space-y-3'>
              {productData.description
                .split('<br>')
                .slice(1)
                .join('<br>')
                .split('Ingredients:')[0]
                .split('<br>')
                .map(line => line.trim())
                .filter(line => line.length)
                .map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
            </ul>
          )}

          {activeTab === 'ingredients' && (
            <ul className='list-inside text-sm text-gray-500 space-y-1'>
              {productData.description
                .split('Ingredients:')[1]
                ?.split('<br>')
                .map(line => line.trim())
                .filter(line => line.length)
                .map((item, idx) => (
                  <li key={idx}>{item}</li>
                )) || <li>No ingredients listed.</li>}
            </ul>
          )}
        </div>

      )}

      {/* Display Related Products */}
      <RelatedProducts category={productData.category} subCategory={productData.subCategory} />
    </div>
  ) : (
    <div className='opacity-0' />
  );
};

export default Product;