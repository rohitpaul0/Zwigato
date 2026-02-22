import { useContext, createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState({});
  // useEffect(() => {
  //   console.log(cartItems);
  // });

  const addtoCart = (itemId) => {
    if (!cartItems[itemId]) {
      setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
  };
  const removefromCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
  };
  return (
    <CartContext.Provider value={{ cartItems, addtoCart, removefromCart }}>
      {children}
    </CartContext.Provider>
  );
};

// Custom Hook for easy use
export const useCart = () => {
  return useContext(CartContext);
};
