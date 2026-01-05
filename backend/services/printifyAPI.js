import dotenv from 'dotenv';
import path from 'path';
import { randomUUID } from 'crypto';

dotenv.config({ path: path.resolve('c:/Users/brody/OneDrive/Attachments/Desktop/Programs/ecomApp_BE/backend/.env') });

export const PRINTIFY_CONFIG = {
    BASE_URL: 'https://api.printify.com/v1',
    SHOP_ID: process.env.PRINTIFY_SHOP_ID,
    API_KEY: process.env.PRINTIFY_API_KEY,
    headers: {
        'Authorization': `Bearer ${process.env.PRINTIFY_API_KEY}`,
        "Content-Type": "application/json"
    }
};


// returns all products info
export const productsInfo = async () => {
    try {
        const response = await fetch(`${PRINTIFY_CONFIG.BASE_URL}/shops/${PRINTIFY_CONFIG.SHOP_ID}/products.json`, {
            method: 'GET',
            headers: PRINTIFY_CONFIG.headers
        });

        const data = await response.json();

        const formattedProductData = data.data
            .filter(product => product.variants.some(variant => variant.is_enabled)) // ✅ Keep products with at least one enabled variant
            .map(product => ({
                id: product.id,
                title: product.title,
                description: product.description.replace(/<\/?[^>]+(>|$)/g, ''), // ✅ Remove HTML tags
                variants: product.variants
                    .filter(variant => variant.is_enabled) // ✅ Only keep enabled variants
                    .map(variant => ({
                        id: variant.id,
                        sku: variant.sku,
                        price: variant.price,
                        title: variant.title,
                        is_enabled: variant.is_enabled,
                        is_available: variant.is_available
                    })),
                images: product.images.map(image => ({
                    src: image.src,
                    position: image.position
                })),
                print_provider_id: product.print_provider_id,
            }));


        return formattedProductData;
        //return data;

    } catch (error) {
        console.log(error);
        throw error;
    }
};


// returns a single product info by id
export const singleProductInfo = async (product_id) => {
    try {
        const response = await fetch(`${PRINTIFY_CONFIG.BASE_URL}/shops/${PRINTIFY_CONFIG.SHOP_ID}/products/${product_id}.json`, {
            method: 'GET',
            headers: PRINTIFY_CONFIG.headers
        });

        const data = await response.json();

        // If the product has no enabled variants, return null
        if (!data.variants.some(variant => variant.is_enabled)) {
            return null;
        }

        const formattedProductData = {
            id: data.id,
            title: data.title,
            description: data.description.replace(/<\/?[^>]+(>|$)/g, ''), // ✅ Remove HTML tags
            variants: data.variants
                .filter(variant => variant.is_enabled) // ✅ Only keep enabled variants
                .map(variant => ({
                    id: variant.id,
                    sku: variant.sku,
                    price: variant.price,
                    title: variant.title,
                    is_enabled: variant.is_enabled,
                    is_available: variant.is_available
                })),
            images: data.images.map(image => ({
                src: image.src,
                position: image.position
            }))
        };

        return formattedProductData;

    } catch (error) {
        console.log(error);
        throw error;
    }
};


// returns if a product is in stock or not 
export const checkProductStock = async (product_id) => {
    try {
        const response = await fetch(`${PRINTIFY_CONFIG.BASE_URL}/shops/${PRINTIFY_CONFIG.SHOP_ID}/products/${product_id}.json`, {
            method: 'GET',
            headers: PRINTIFY_CONFIG.headers
        });

        const data = await response.json();

        // Filter only enabled variants
        const stock = {
            variants: data.variants
                .filter(variant => variant.is_enabled)
                .map(variant => ({
                    sku: variant.sku,
                    is_enabled: variant.is_enabled,
                    is_available: variant.is_available,
                    variant_id: variant.id,
                })),
            print_provider_id: data.print_provider_id,
        }
        return stock;

    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const getShopInfo = async () => {
    try {
        const response = await fetch(`${PRINTIFY_CONFIG.BASE_URL}/shops.json`, {
            method: 'GET',
            headers: PRINTIFY_CONFIG.headers
        });

        const data = await response.json();
        return data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}


// ✅ Generate truly unique external ID using UUID
const generateExternalId = (userId) => {
    const id = `user-${userId}-${randomUUID()}`;
    console.log("Generated external_id:", id); // ✅ Log for debugging
    return id;
};

export const createPrintifyOrderBySKU = async ({
    userId,
    line_items,
    address,
    label = '',
    shipping_method = 1,
    send_shipping_notification = true
}) => {
    const external_id = generateExternalId(userId);

    const payload = {
        external_id,
        label,
        shipping_method,
        send_shipping_notification,
        line_items,
        address_to: address
    };

    // ✅ Debugging: log the full payload
    console.log("Final Printify payload:", JSON.stringify(payload, null, 2));

    try {
        const response = await fetch(`${PRINTIFY_CONFIG.BASE_URL}/shops/${PRINTIFY_CONFIG.SHOP_ID}/orders.json`, {
            method: 'POST',
            headers: {
                ...PRINTIFY_CONFIG.headers,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errorDetails = await response.json();
            console.error("❌ Printify order error:", errorDetails); // ✅ detailed error logging
            throw new Error(`Printify order failed: ${response.status} - ${JSON.stringify(errorDetails)}`);
        }

        const data = await response.json();
        console.log("✅ Printify order response:", data); // ✅ log success response
        return data;

    } catch (error) {
        console.error('🚨 Error creating Printify order:', error);
        throw error;
    }
};