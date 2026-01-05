import { checkProductStock, productsInfo, singleProductInfo, getShopInfo } from './printifyAPI.js';

// Retrieves all products and logs them to the console
export const getPrintifyProducts = async () => {
    try {
        const products = await productsInfo();
        console.log('Fetched products:', JSON.stringify(products, null, 2));
    } catch (error) {
        console.error('Error fetching products:', error);
    }
};
//getPrintifyProducts();


// Retrieves a single printify product by ID
export const getPrintifyProductById = async (product_id) => {
    try {
        const products = await singleProductInfo(product_id);
        console.log('Fetched product:', JSON.stringify(products, null, 2));
    } catch (error) {
        console.error('Error fetching products:', error);
    }
};
//getPrintifyProductById('67fc1f3fe96d0240270fcba1');


export const getStock = async (product_id) => {
    try {
        const stock = await checkProductStock(product_id);
        return stock;
    } catch (error) {
        console.error('Error fetching stock:', error);
        throw error;
    }
};
//getStock('67fda82ccbb50c39b703645d');


export const getShop = async () => {
    try {
        const shopInfo = await getShopInfo();
        console.log('Fetched shop info:', JSON.stringify(shopInfo, null, 2));
    } catch (error) {
        console.error('Error fetching shop info:', error);
    }
}
//getShop();