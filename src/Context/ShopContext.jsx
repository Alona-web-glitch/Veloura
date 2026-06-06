import React, { createContext, useState } from "react";
import all_product from "../assets/all_product";

export const ShopContext = createContext(null);

const getDefaultCart = () => {
  let cart = {};

  all_product.forEach((product) => {
    cart[product.id] = 0;
  });

  return cart;
};

const ShopContextProvider = (props) => {
  const [cartItems, setCartItems] = useState(getDefaultCart());
  const [notification, setNotification] = useState("");

  // ADD
  const addToCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
  };

  // REMOVE ONE
  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: Math.max((prev[itemId] || 0) - 1, 0),
    }));
  };

  // REMOVE COMPLETELY
  const removeItemCompletely = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: 0,
    }));
  };

  // CLEAR CART ✅ FIXED
  const clearCart = () => {
    setCartItems(getDefaultCart());
  };

  // TOTAL ITEMS
  const getTotalCartItems = () => {
    let totalItem = 0;

    for (const item in cartItems) {
      totalItem += cartItems[item];
    }

    return totalItem;
  };

  // TOTAL AMOUNT
  const getTotalCartAmount = () => {
    let totalAmount = 0;

    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        const product = all_product.find(
          (p) => p.id === Number(item)
        );

        if (product) {
          totalAmount += product.new_price * cartItems[item];
        }
      }
    }

    return totalAmount;
  };

  const contextValue = {
    all_product,
    cartItems,
    addToCart,
    removeFromCart,
    removeItemCompletely,
    getTotalCartItems,
    getTotalCartAmount,
    notification,
    setCartItems,
    clearCart, // ✅ NOW WORKS
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;