import React from "react";
import { Star, Plus, Minus, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function FoodCard({ id, name, price, description, image, category }) {
  const { cartItems, addtoCart, removefromCart, updateQuantity } = useCart();
  const quantity = cartItems[id] || 0;

  // Let's generate a mock rating for each dish based on its ID to make the app look mature
  const mockRating = (4.0 + (id % 10) * 0.1).toFixed(1);

  return (
    <div className="relative bg-white rounded-3xl border border-gray-150/40 hover:border-red-100 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-350 overflow-hidden flex flex-col group select-none">
      
      {/* Top Media block */}
      <div className="relative aspect-video w-full overflow-hidden bg-gray-100 flex-shrink-0">
        <img
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          src={image}
          alt={name}
          loading="lazy"
        />

        {/* Category Pill Tag */}
        {category && (
          <span className="absolute top-3.5 left-3.5 bg-gray-950/80 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
            {category}
          </span>
        )}

        {/* Ratings Indicator */}
        <div className="absolute top-3.5 right-3.5 bg-white/95 backdrop-blur-sm text-gray-900 text-xs font-black min-w-12 h-6 rounded-full flex items-center justify-center gap-1 shadow-sm px-2">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400 flex-shrink-0" />
          <span>{mockRating}</span>
        </div>
      </div>

      {/* Card Info details */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex justify-between items-start gap-1">
            <h3 className="font-extrabold text-gray-950 text-base line-clamp-1 group-hover:text-red-600 transition-colors">
              {name}
            </h3>
          </div>
          <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
            {description}
          </p>
        </div>

        <div className="flex items-center justify-between pt-1 gap-2">
          {/* Price */}
          <span className="text-red-650 font-black text-lg sm:text-xl">
            ${price.toFixed(2)}
          </span>

          {/* Action Trigger */}
          <div className="flex-shrink-0">
            {quantity === 0 ? (
              <button
                onClick={() => addtoCart(id)}
                className="px-3.5 py-2.5 bg-white hover:bg-red-50 text-red-650 border border-red-200 hover:border-red-400 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all hover:scale-103 active:scale-97 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5 text-current" />
                Add to Cart
              </button>
            ) : (
              <div className="flex items-center bg-red-600 rounded-xl p-0.5 shadow-md shadow-red-500/10">
                <button
                  onClick={() => removefromCart(id)}
                  className="p-2 hover:bg-red-700 text-white rounded-lg transition-colors cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="px-3.5 text-xs font-extrabold text-white min-w-5 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => addtoCart(id)}
                  className="p-2 hover:bg-red-700 text-white rounded-lg transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
