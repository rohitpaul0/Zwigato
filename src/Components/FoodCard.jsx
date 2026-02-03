import { Rating, AddGreen, Remove, AddWhite } from "../assets/index";
import { useCart } from "../Store/CartContext";

export default function FoodCard({ id, name, price, description, image }) {
  const { cartItems, addtoCart, removefromCart } = useCart();
  return (
    <div className="relative bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-2xl overflow-hidden group">
      <div className="relative w-full h-56 overflow-hidden">
        <img
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          src={image}
          alt={name}
        />

        <div className="absolute right-3 bottom-3 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-md">
          {!cartItems[id] ? (
            <img
              onClick={() => addtoCart(id)}
              className="w-7 cursor-pointer hover:scale-110 transition-transform"
              src={AddWhite}
              alt="add"
            />
          ) : (
            <div className="flex items-center gap-2">
              <img
                src={Remove}
                onClick={() => removefromCart(id)}
                className="w-7 cursor-pointer hover:scale-110 transition-transform"
                alt="remove"
              />
              <p className="font-semibold text-sm text-gray-700">
                {cartItems[id]}
              </p>
              <img
                src={AddGreen}
                onClick={() => addtoCart(id)}
                className="w-7 cursor-pointer hover:scale-110 transition-transform"
                alt="add"
              />
            </div>
          )}
        </div>
      </div>

      <div className="p-4 space-y-2">
        <div className="flex justify-between items-center">
          <h2 className="font-semibold text-lg text-gray-800 truncate">
            {name}
          </h2>
          <img src={Rating} alt="rating" className="h-4" />
        </div>
        <p className="text-gray-500 text-sm line-clamp-2">{description}</p>
        <h3 className="text-red-600 font-bold text-lg">${price}</h3>
      </div>
    </div>
  );
}
