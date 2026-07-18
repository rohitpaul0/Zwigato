import React from "react";
import { categories } from "../data/foodData";

function MenuList({ category, setCategory }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pb-6 border-b border-gray-100">
      {/* Title block */}
      <div className="text-center max-w-xl mx-auto mb-10 space-y-3">
        <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-950">
          Explore Our{" "}
          <span className="bg-gradient-to-r from-red-650 to-rose-500 bg-clip-text text-transparent">
            Menu Categories
          </span>
        </h2>
        <p className="text-gray-500 text-xs sm:text-sm">
          Select a category below to filter our freshly prepared gourmet dishes and find exactly what you are craving.
        </p>
      </div>

      {/* Swipeable List Wrapper */}
      <div className="flex items-center gap-6 overflow-x-auto pb-4 pt-2 -mx-4 px-4 scrollbar-none justify-start lg:justify-center">
        {categories.map((item, i) => {
          const isActive = category === item.name;
          return (
            <div
              key={i}
              onClick={() => setCategory(isActive ? "All" : item.name)}
              className="flex flex-col items-center gap-2.5 flex-shrink-0 cursor-pointer select-none group"
            >
              {/* Outer Circular frame */}
              <div
                className={`h-20 w-20 sm:h-24 sm:w-24 rounded-full flex items-center justify-center p-1.5 transition-all duration-300 transform group-hover:scale-105 ${
                  isActive
                    ? "bg-gradient-to-tr from-red-600 to-rose-500 shadow-md shadow-red-200"
                    : "bg-white border border-gray-150 hover:border-red-300 shadow-sm"
                }`}
              >
                {/* Visual Image */}
                <div className="h-full w-full rounded-full overflow-hidden bg-gray-50">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Title Tag */}
              <span
                className={`text-xs sm:text-sm font-bold transition-colors ${
                  isActive ? "text-red-600 font-extrabold" : "text-gray-600 group-hover:text-gray-900"
                }`}
              >
                {item.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MenuList;
