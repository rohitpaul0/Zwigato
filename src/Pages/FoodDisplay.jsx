import React, { useState } from "react";
import FoodCard from "../Components/FoodCard";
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

export default function FoodDisplay({ catagory }) {
  const FoodList = [
    {
      _id: 1,
      image: Food1,
      name: "Greek Salad",
      price: 20,
      description:
        "A refreshing mix of lettuce, cucumbers, olives, and feta cheese.",
      catagory: "Salad",
    },
    {
      _id: 2,
      image: Food2,
      name: "Veg Salad",
      price: 18,
      description:
        "A healthy blend of fresh tomatoes, cucumbers, onions, and greens.",
      catagory: "Salad",
    },
    {
      _id: 3,
      image: Food3,
      name: "Clover Salad",
      price: 22,
      description:
        "Fresh greens topped with avocado, herbs, and light seasoning.",
      catagory: "Salad",
    },
    {
      _id: 4,
      image: Food4,
      name: "Chicken Salad",
      price: 25,
      description:
        "Grilled chicken tossed with mixed greens and a tangy dressing.",
      catagory: "Salad",
    },
    {
      _id: 5,
      image: Food5,
      name: "Lasagna Rolls",
      price: 28,
      description: "Soft pasta rolls stuffed with cheese and savory sauce.",
      catagory: "Rolls",
    },
    {
      _id: 6,
      image: Food6,
      name: "Peri Peri Rolls",
      price: 30,
      description:
        "Spicy peri peri-flavored rolls filled with veggies or chicken.",
      catagory: "Rolls",
    },
    {
      _id: 7,
      image: Food7,
      name: "Chicken Roll",
      price: 26,
      description:
        "A soft roll stuffed with juicy grilled chicken and veggies.",
      catagory: "Rolls",
    },
    {
      _id: 8,
      image: Food8,
      name: "Veg Rolls",
      price: 24,
      description:
        "Crispy rolls filled with fresh vegetables and light spices.",
      catagory: "Rolls",
    },
    {
      _id: 9,
      image: Food9,
      name: "Ripple Ice Cream",
      price: 23,
      description: "Creamy ice cream blended with ripple-flavored swirls.",
      catagory: "Dessert",
    },
    {
      _id: 10,
      image: Food10,
      name: "Fruit Ice Cream",
      price: 20,
      description:
        "Ice cream made with real blended fruits for natural sweetness.",
      catagory: "Dessert",
    },
    {
      _id: 11,
      image: Food11,
      name: "Jar Ice Cream",
      price: 32,
      description: "Layered ice cream served in a jar with toppings.",
      catagory: "Dessert",
    },
    {
      _id: 12,
      image: Food12,
      name: "Classic Ice Cream",
      price: 18,
      description: "Smooth, creamy ice cream served in a cup or cone.",
      catagory: "Dessert",
    },
    {
      _id: 13,
      image: Food13,
      name: "Chicken Sandwich",
      price: 20,
      description:
        "Grilled chicken with lettuce, tomato, and mayo in soft bread.",
      catagory: "Sandwich",
    },
    {
      _id: 14,
      image: Food14,
      name: "Vegan Sandwich",
      price: 15,
      description: "A plant-based sandwich with fresh vegetables and sauces.",
      catagory: "Sandwich",
    },
    {
      _id: 15,
      image: Food15,
      name: "Grilled Sandwich",
      price: 12,
      description: "A hot grilled sandwich with cheese and toasted bread.",
      catagory: "Sandwich",
    },
    {
      _id: 16,
      image: Food16,
      name: "Spaghetti",
      price: 27,
      description: "Classic spaghetti served with marinara sauce and cheese.",
      catagory: "Sandwich",
    },
    {
      _id: 17,
      image: Food17,
      name: "Cup Cake",
      price: 26,
      description: "Soft and fluffy cupcake topped with sweet frosting.",
      catagory: "Cake",
    },
    {
      _id: 18,
      image: Food18,
      name: "Vegan Cake",
      price: 25,
      description:
        "Egg-free, dairy-free cake made with plant-based ingredients.",
      catagory: "Cake",
    },
    {
      _id: 19,
      image: Food19,
      name: "Butterscotch Cake",
      price: 22,
      description: "Rich butterscotch-flavored cake with creamy layers.",
      catagory: "Cake",
    },
    {
      _id: 20,
      image: Food20,
      name: "Sliced Cake",
      price: 10,
      description: "Soft sliced cake perfect for tea-time snacks.",
      catagory: "Cake",
    },
    {
      _id: 21,
      image: Food21,
      name: "Clasic Dessert",
      price: 14,
      description: "",
      catagory: "Dessert",
    },
    {
      _id: 22,
      image: Food22,
      name: "Dessert",
      price: 12,
      description: "Freshly blended watermelon juice served chilled.",
      catagory: "Dessert",
    },
    {
      _id: 23,
      image: Food23,
      name: "Dessert",
      price: 15,
      description: "A healthy blend of spinach, cucumber, apple, and lemon.",
      catagory: "Dessert",
    },
    {
      _id: 24,
      image: Food24,
      name: "Grilled Chicken Sandwich",
      price: 22,
      description: "Grilled chicken inside toasted bread with veggies.",
      catagory: "Sandwich",
    },
    {
      _id: 25,
      image: Food25,
      name: "Creamy Pasta",
      price: 24,
      description: "Pasta cooked in rich creamy white sauce.",
      catagory: "Pasta",
    },
    {
      _id: 26,
      image: Food26,
      name: "Spicy Pasta",
      price: 18,
      description: "Hot and spicy pasta cooked with herbs and chili flakes.",
      catagory: "Pasta",
    },
    {
      _id: 27,
      image: Food27,
      name: "Sausage Pasta",
      price: 23,
      description: "Pasta mixed with juicy sausages and tomato sauce.",
      catagory: "Pasta",
    },
    {
      _id: 28,
      image: Food28,
      name: "Noodles Classic",
      price: 12,
      description: "Stir-fried noodles with veggies and light seasoning.",
      catagory: "Noodles",
    },
    {
      _id: 29,
      image: Food29,
      name: "Veg Noodles",
      price: 10,
      description: "Simple noodles cooked with mixed vegetables.",
      catagory: "Noodles",
    },
    {
      _id: 30,
      image: Food30,
      name: "Spicy Noodles",
      price: 14,
      description: "Hot and spicy noodles with chili and herbs.",
      catagory: "Noodles",
    },
    {
      _id: 31,
      image: Food31,
      name: "Chicken Noodles",
      price: 16,
      description: "Noodles stir-fried with tender chicken pieces.",
      catagory: "Noodles",
    },
    {
      _id: 32,
      image: Food32,
      name: "Fruit Salad",
      price: 20,
      description: "A refreshing bowl of seasonal fruits with honey.",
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
        {FoodList.map((food, index) => {
          if (catagory === "All" || catagory === food.catagory) {
            return (
              <FoodCard
                key={index}
                id={food._id}
                name={food.name}
                price={food.price}
                description={food.description}
                image={food.image}
              />
            );
          }
        })}
      </div>
    </main>
  );
}
