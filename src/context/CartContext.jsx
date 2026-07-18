import { useContext, createContext, useState } from "react";
import { foodList } from "../data/foodData";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [promoDiscount, setPromoDiscount] = useState(0); // Mock discount percentage (0 to 1)

  const addtoCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
  };

  const removefromCart = (itemId) => {
    setCartItems((prev) => {
      const updated = { ...prev };
      if (updated[itemId] > 1) {
        updated[itemId] -= 1;
      } else {
        delete updated[itemId];
      }
      return updated;
    });
  };

  const updateQuantity = (itemId, amount) => {
    setCartItems((prev) => {
      const updated = { ...prev };
      const current = updated[itemId] || 0;
      const next = current + amount;
      if (next <= 0) {
        delete updated[itemId];
      } else {
        updated[itemId] = next;
      }
      return updated;
    });
  };

  const clearCart = () => {
    setCartItems({});
    setPromoDiscount(0);
  };

  const getSubtotal = () => {
    let total = 0;
    for (const key in cartItems) {
      if (cartItems[key] > 0) {
        const itemInfo = foodList.find((product) => String(product.id) === String(key));
        if (itemInfo) {
          total += itemInfo.price * cartItems[key];
        }
      }
    }
    return total;
  };

  const getCartCount = () => {
    return Object.values(cartItems).reduce((sum, qty) => sum + qty, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addtoCart,
        removefromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        getSubtotal,
        getCartCount,
        promoDiscount,
        setPromoDiscount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  return useContext(CartContext);
};
