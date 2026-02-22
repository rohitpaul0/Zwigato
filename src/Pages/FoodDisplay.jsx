import React, { useState } from "react";
import FoodCard from "../Components/FoodCard";
import { FoodList } from "../assets";

export default function FoodDisplay({ catagory }) {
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
