import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = "$";
  const [selectedCurrency, setSelectedCurrency] = useState("USD"); // Default is USD
  const [backupCartItems, setBackupCartItems] = useState(null);
  const delivery_fee = 15;
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState({});
  const [products, setProducts] = useState([]);
  const [token, setToken] = useState("");
  const navigate = useNavigate();

  const exchangeRates = {
    CAD: 1,
    USD: 0.72, // Example rate, replace with live rate if needed
  };

  const getCurrencySymbol = (currencyCode) => {
    switch (currencyCode) {
      case "CAD": return "C$";
      case "USD": return "US$";
      default: return "$";
    }
  };

  const currencyAbbreviation = getCurrencySymbol(selectedCurrency);

  const convertPrice = (priceCAD) => {
    return (priceCAD * exchangeRates[selectedCurrency]).toFixed(2);
  };


  const addToCart = async (itemId, size = "default", sku, productId, printProviderId, variantId) => {
    setCartItems((prevCartItems) => {
      if (prevCartItems[itemId]) {
        const existingSizeEntry = prevCartItems[itemId][size];
        return {
          ...prevCartItems,
          [itemId]: {
            ...prevCartItems[itemId],
            [size]: existingSizeEntry
              ? {
                ...existingSizeEntry,
                quantity: existingSizeEntry.quantity + 1,
              }
              : {
                quantity: 1,
                sku,
                productId,
                printProviderId,
                variantId,
              },
          },
        };
      }
      return {
        ...prevCartItems,
        [itemId]: {
          [size]: {
            quantity: 1,
            sku,
            productId,
            printProviderId,
            variantId,
          },
        },
      };
    });

    if (token) {
      try {
        await axios.post(
          backendUrl + "/api/cart/add",
          { userId: localStorage.getItem("userId"), itemId, size, sku, productId, printProviderId, variantId },
          { headers: { token } }
        );
        toast.success("Item added to cart", { autoClose: 1500 });
      } catch (error) {
        console.log(error);
        toast.error(error.message);
      }
    }
  };



  const getCartCount = () => {
    let totalCount = 0;
    for (const itemId in cartItems) {
      for (const size in cartItems[itemId]) {
        try {
          if (cartItems[itemId][size].quantity > 0) {
            totalCount += cartItems[itemId][size].quantity;
          }
        } catch (error) { }
      }
    }
    return totalCount;
  };

  const updateQuantity = async (itemId, size, quantity) => {
    let cartData = structuredClone(cartItems);

    if (cartData[itemId] && cartData[itemId][size]) {
      cartData[itemId][size].quantity = quantity; // Only update quantity, keep sku
    }

    setCartItems(cartData);

    if (token) {
      try {
        await axios.post(
          backendUrl + "/api/cart/update",
          { itemId, size, quantity },
          { headers: { token } }
        );
      } catch (error) {
        console.log(error);
        toast.error(error.message);
      }
    }
  };

  const getCartAmount = () => {
    let totalAmount = 0;
    for (const itemId in cartItems) {
      let itemInfo = products.find((product) => product._id === itemId);
      if (!itemInfo) continue; // Product might not be loaded yet
      for (const size in cartItems[itemId]) {
        try {
          if (cartItems[itemId][size].quantity > 0) {
            totalAmount += itemInfo.price * cartItems[itemId][size].quantity;
          }
        } catch (error) { }
      }
    }
    return totalAmount;
  };

  const getProductsData = async () => {
    try {
      const response = await axios.get(backendUrl + "/api/product/list");
      if (response.data.success) {
        setProducts(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const getUserCart = async (token) => {
    try {
      const response = await axios.post(
        backendUrl + "/api/cart/get",
        {},
        { headers: { token } }
      );
      if (response.data.success) {
        setCartItems(response.data.cartData);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    getProductsData();
  }, []);

  useEffect(() => {
    const localToken = localStorage.getItem("token");

    if (localToken) {
      setToken(localToken);
      getUserCart(localToken);
    }
  }, []);

  const value = {
    products,
    currency,
    currencyAbbreviation,
    convertPrice,
    selectedCurrency,
    setSelectedCurrency,
    setBackupCartItems,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    setCartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    navigate,
    backendUrl,
    setToken,
    token,
  };

  return (
    <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
  );
};

export default ShopContextProvider;
