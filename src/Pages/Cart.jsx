import React from "react";
import { useCart } from "../Store/CartContext";
import { FoodList } from "../assets";

function Cart() {
  const { cartItems, removefromCart } = useCart();

  return (
    <div className=" pt-3 md:pt-22 px-3 max-w-7xl mx-auto">
      {/* Header – Desktop only */}
      <div className="hidden md:grid grid-cols-5 text-xs font-semibold border-b pb-2 text-center">
        <p className="text-left">Item</p>
        <p>Name</p>
        <p>Price</p>
        <p>Qty</p>
        <p>Remove</p>
      </div>

      {FoodList.map((item) => {
        if (cartItems[item._id] > 0) {
          return (
            <div key={item._id}>
              {/* Desktop / Tablet */}
              <div className="hidden md:grid grid-cols-5 items-center py-3 border-b text-xs text-center">
                <div className="flex justify-start">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 object-cover rounded"
                  />
                </div>

                <p>{item.name}</p>
                <p>${item.price}</p>
                <p>{cartItems[item._id]}</p>

                <button
                  onClick={() => removefromCart(item._id)}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  ✕
                </button>
              </div>

              {/* Mobile */}
              <div className="md:hidden flex gap-3 py-4 border-b text-xs">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded"
                />

                <div className="flex-1 space-y-1">
                  <p className="font-semibold">{item.name}</p>
                  <p>Price: ${item.price}</p>
                  <p>Qty: {cartItems[item._id]}</p>
                </div>

                <button
                  onClick={() => removefromCart(item._id)}
                  className="text-red-500 text-lg self-start"
                >
                  ✕
                </button>
              </div>
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}

export default Cart;
