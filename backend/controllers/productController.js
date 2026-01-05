import { v2 as cloudinary } from "cloudinary"
import productModel from "../models/productModel.js"
import { getStock } from "../services/printifyController.js"

// function for add product
const addProduct = async (req, res) => {
    try {

        const { productId, name, description, price, category, subCategory, sizes, variants, bestseller } = req.body

        const image1 = req.files.image1 && req.files.image1[0]
        const image2 = req.files.image2 && req.files.image2[0]
        const image3 = req.files.image3 && req.files.image3[0]
        const image4 = req.files.image4 && req.files.image4[0]

        const images = [image1, image2, image3, image4].filter((item) => item !== undefined)

        let imagesUrl = await Promise.all(
            images.map(async (item) => {
                let result = await cloudinary.uploader.upload(item.path, { resource_type: 'image' });
                return result.secure_url
            })
        )

        const productData = {
            productId,
            name,
            description,
            price: Number(price),
            category,
            subCategory,
            bestseller: bestseller === "true" ? true : false,
            sizes: JSON.parse(sizes),
            variants: JSON.parse(variants),
            image: imagesUrl,
            date: Date.now()
        }

        console.log(productData)

        const product = new productModel(productData);
        await product.save()

        res.json({ success: true, message: "Product Added" })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })

    }
}

// function for list product
const listProduct = async (req, res) => {
    try {
        const products = await productModel.find({});

        const productWithStock = await Promise.all(
            products.map(async (product) => {
                try {
                    const stock = await getStock(product.productId); // Fetch stock data

                    // Check if any variant is available
                    const isAvailable = stock.variants.some(variant => variant.is_available);


                    // Extract SKU(s) from the variants
                    const sku = stock.variants.map(variant => variant.sku);

                    // Extract variant IDs from the variants
                    const variantId = stock.variants.map(variant => variant.variant_id);

                    // Extract print provider ID from the stock data
                    const print_provider_id = stock.print_provider_id;

                    return {
                        ...product._doc, // Spread the existing product data
                        sku: sku,
                        is_available: isAvailable, // Assign the availability status
                        variantId: variantId,
                        print_provider_id: print_provider_id, // Assign the print provider ID
                    };
                } catch (error) {
                    console.error(`Error fetching stock for product ${product.productId}:`, error);
                    return {
                        ...product._doc, // Spread the existing product data
                        sku: sku,
                        is_available: false, // Default to false if there's an error
                    };
                }
            })
        );

        res.json({ success: true, products: productWithStock });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// function for remove product
const removeProduct = async (req, res) => {

    try {

        await productModel.findByIdAndDelete(req.body.id)
        res.json({ success: true, message: "Product Deleted" })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }

}

// function for single product info
const singleProduct = async (req, res) => {
    try {

        const { productId } = req.body
        const product = await productModel.findById(productId)
        res.json({ success: true, product })

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }

}



export { addProduct, listProduct, removeProduct, singleProduct }