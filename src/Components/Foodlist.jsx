import React, { useState } from "react";
import { Rating, AddGreen, Remove, AddWhite } from "../assets/index";
import {
  Food1,
  Food2,
  Food3,
  Food4,
  Food5,
  Food6,
  Food7,
  Food8,
  Food9,
  Food10,
  Food11,
  Food12,
  Food13,
  Food14,
  Food15,
  Food16,
  Food17,
  Food18,
  Food19,
  Food20,
  Food21,
  Food22,
  Food23,
  Food24,
  Food25,
  Food26,
  Food27,
  Food28,
  Food29,
  Food30,
  Food31,
  Food32,
} from "../assets/index";
function Foodlist() {
  const FoodList = [
    {
      _id: 1,
      image: Food1,
      name: "Caesar Salad",
      price: 20,
      description:
        "Fresh romaine lettuce tossed with Caesar dressing, croutons.",
      catagory: "Salad",
    },
    {
      _id: 2,
      image: Food2,
      name: "Greek Salad",
      price: 18,
      description:
        "A colorful mix of tomatoes, cucumbers, onions, feta cheese, and olives.",
      catagory: "Salad",
    },
    {
      _id: 3,
      image: Food3,
      name: "Chicken Avocado Salad",
      price: 22,
      description: "Grilled chicken with creamy avocado and fresh greens.",
      catagory: "Salad",
    },
    {
      _id: 4,
      image: Food4,
      name: "Margherita Pizza",
      price: 25,
      description:
        "Classic pizza topped with fresh mozzarella, basil, and tomato sauce.",
      catagory: "Pizza",
    },
    {
      _id: 5,
      image: Food5,
      name: "Pepperoni Pizza",
      price: 28,
      description: "Loaded with spicy pepperoni slices and melted cheese.",
      catagory: "Pizza",
    },
    {
      _id: 6,
      image: Food6,
      name: "BBQ Chicken Pizza",
      price: 30,
      description:
        "Smoky BBQ chicken, red onions, and mozzarella on a crispy crust.",
      catagory: "Pizza",
    },
    {
      _id: 7,
      image: Food7,
      name: "Veggie Supreme Pizza",
      price: 26,
      description: "Topped with bell peppers, olives, mushrooms, and onions.",
      catagory: "Pizza",
    },
    {
      _id: 8,
      image: Food8,
      name: "Classic Cheeseburger",
      price: 24,
      description:
        "Juicy beef patty with cheese, lettuce, tomato, and signature sauce.",
      catagory: "Burger",
    },
    {
      _id: 9,
      image: Food9,
      name: "Chicken Burger",
      price: 23,
      description: "Crispy chicken fillet with mayo, lettuce, and cheese.",
      catagory: "Burger",
    },
    {
      _id: 10,
      image: Food10,
      name: "Veggie Burger",
      price: 20,
      description: "Healthy vegetarian burger with grilled veggies and sauce.",
      catagory: "Burger",
    },
    {
      _id: 11,
      image: Food11,
      name: "Double Beef Burger",
      price: 32,
      description: "Two beef patties stacked with cheese and smoky sauce.",
      catagory: "Burger",
    },
    {
      _id: 12,
      image: Food12,
      name: "Chocolate Lava Cake",
      price: 18,
      description: "Warm chocolate cake with a gooey molten center.",
      catagory: "Dessert",
    },
    {
      _id: 13,
      image: Food13,
      name: "Strawberry Cheesecake",
      price: 20,
      description: "Creamy cheesecake topped with fresh strawberry sauce.",
      catagory: "Dessert",
    },
    {
      _id: 14,
      image: Food14,
      name: "Ice Cream Sundae",
      price: 15,
      description: "Vanilla ice cream topped with chocolate syrup and nuts.",
      catagory: "Dessert",
    },
    {
      _id: 15,
      image: Food15,
      name: "Blueberry Muffin",
      price: 12,
      description: "Soft muffin baked with fresh blueberries.",
      catagory: "Dessert",
    },
    {
      _id: 16,
      image: Food16,
      name: "Spaghetti Bolognese",
      price: 27,
      description: "Traditional Italian pasta with rich meat sauce.",
      catagory: "Pasta",
    },
    {
      _id: 17,
      image: Food17,
      name: "Penne Alfredo",
      price: 26,
      description: "Creamy white sauce pasta with parmesan cheese.",
      catagory: "Pasta",
    },
    {
      _id: 18,
      image: Food18,
      name: "Pesto Pasta",
      price: 25,
      description: "Basil pesto sauce tossed with penne and parmesan.",
      catagory: "Pasta",
    },
    {
      _id: 19,
      image: Food19,
      name: "Mac and Cheese",
      price: 22,
      description: "Creamy cheesy pasta baked to perfection.",
      catagory: "Pasta",
    },
    {
      _id: 20,
      image: Food20,
      name: "Orange Juice",
      price: 10,
      description: "Freshly squeezed orange juice packed with vitamin C.",
      catagory: "Juice",
    },
    {
      _id: 21,
      image: Food21,
      name: "Mango Smoothie",
      price: 14,
      description: "Refreshing mango blend with yogurt and honey.",
      catagory: "Juice",
    },
    {
      _id: 22,
      image: Food22,
      name: "Watermelon Juice",
      price: 12,
      description: "Chilled watermelon juice perfect for summer.",
      catagory: "Juice",
    },
    {
      _id: 23,
      image: Food23,
      name: "Green Detox Juice",
      price: 15,
      description:
        "A mix of spinach, apple, cucumber, and lemon for a healthy boost.",
      catagory: "Juice",
    },
    {
      _id: 24,
      image: Food24,
      name: "Grilled Chicken Sandwich",
      price: 22,
      description:
        "Grilled chicken breast with lettuce, tomato, and mayo in soft bread.",
      catagory: "Sandwich",
    },
    {
      _id: 25,
      image: Food25,
      name: "Club Sandwich",
      price: 24,
      description:
        "Triple-layer sandwich with chicken, bacon, lettuce, and tomato.",
      catagory: "Sandwich",
    },
    {
      _id: 26,
      image: Food26,
      name: "Veg Sandwich",
      price: 18,
      description: "Healthy sandwich filled with fresh veggies and cheese.",
      catagory: "Sandwich",
    },
    {
      _id: 27,
      image: Food27,
      name: "Tuna Sandwich",
      price: 23,
      description: "Tuna spread with mayo and lettuce on toasted bread.",
      catagory: "Sandwich",
    },
    {
      _id: 28,
      image: Food28,
      name: "French Fries",
      price: 12,
      description: "Crispy golden fries served with ketchup.",
      catagory: "Sides",
    },
    {
      _id: 29,
      image: Food29,
      name: "Garlic Bread",
      price: 10,
      description: "Toasted bread with garlic butter and herbs.",
      catagory: "Sides",
    },
    {
      _id: 30,
      image: Food30,
      name: "Onion Rings",
      price: 14,
      description: "Crispy onion rings fried to golden perfection.",
      catagory: "Sides",
    },
    {
      _id: 31,
      image: Food31,
      name: "Chicken Nuggets",
      price: 16,
      description: "Crispy chicken nuggets served with dip.",
      catagory: "Sides",
    },
    {
      _id: 32,
      image: Food32,
      name: "Fruit Bowl",
      price: 20,
      description: "A refreshing mix of seasonal fruits with honey drizzle.",
      catagory: "Salad",
    },
  ];

  return (
    <main className="max-w-[1350px] mx-auto mt-10 md:mt-20 px-5">
      <div className="text-center">
        <h1 className="font-bold text-3xl md:text-5xl py-6 bg-gradient-to-r from-red-700 via-red-500/90 to-orange-300 bg-clip-text text-transparent">
          Your Choiseable Foods
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-6">
        {FoodList.map((food, index) => (
          <FoodCard
            key={index}
            id={food._id}
            name={food.name}
            price={food.price}
            description={food.description}
            image={food.image}
          />
        ))}
      </div>
    </main>
  );
}

export default Foodlist;

function FoodCard({ id, name, price, description, image }) {
  const [itemCount, setItemCount] = useState(0);

  return (
    <div className="relative bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-2xl overflow-hidden group">
      
      <div className="relative w-full h-56 overflow-hidden">
        <img
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          src={image}
          alt={name}
        />

        <div className="absolute right-3 bottom-3 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-md">
          {!itemCount ? (
            <img
              onClick={() => setItemCount((prev) => prev + 1)}
              className="w-7 cursor-pointer hover:scale-110 transition-transform"
              src={AddWhite}
              alt="add"
            />
          ) : (
            <div className="flex items-center gap-2">
              <img
                src={Remove}
                onClick={() => setItemCount((prev) => Math.max(prev - 1, 0))}
                className="w-7 cursor-pointer hover:scale-110 transition-transform"
                alt="remove"
              />
              <p className="font-semibold text-sm text-gray-700">{itemCount}</p>
              <img
                src={AddGreen}
                onClick={() => setItemCount((prev) => prev + 1)}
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

// export default FoodCard;
