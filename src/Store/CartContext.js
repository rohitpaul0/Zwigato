import { useContext, createContext } from "react";

const [cartItems, setCartItems]= React.useState()

export const CartContext = createContext({
    
});

export const useCart = () => {
  return useContext(CartContext);
};

export const CartProvider = CartContext.Provider;
