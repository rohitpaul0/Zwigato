import React, { useState } from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import FoodCard from "../Components/FoodCard";
import { foodList, categories } from "../data/foodData";

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter food items based on category and search query
  const filteredDishes = foodList.filter((dish) => {
    const matchesCategory =
      selectedCategory === "All" || dish.category === selectedCategory;
    const matchesSearch =
      dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dish.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleResetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
  };

  return (
    <main className="min-h-screen bg-gray-50/30 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Banner/Header Block */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-950 sm:text-5xl">
            Explore Our <span className="bg-gradient-to-r from-red-650 to-rose-500 bg-clip-text text-transparent">Gourmet Catalog</span>
          </h1>
          <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
            Freshly prepared, locally sourced ingredients transformed into delicious dishes by top chefs. Find your next favorite meal below.
          </p>
        </div>

        {/* Filter & Search Bar Wrapper */}
        <div className="bg-white rounded-3xl p-6 shadow-xl shadow-gray-100/50 border border-gray-100/60 flex flex-col md:flex-row items-center gap-4 justify-between">
          
          {/* Search Box input */}
          <div className="relative w-full md:max-w-md group">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-red-500 transition-colors">
              <Search className="h-5 w-5" />
            </span>
            <input
              type="text"
              placeholder="Search dishes, descriptions, categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50/80 rounded-2xl pl-12 pr-10 py-3.5 border border-gray-150 focus:border-red-400 focus:bg-white outline-none text-sm text-gray-800 placeholder-gray-450 transition-all shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-450 hover:text-gray-900 rounded-md transition-colors"
                aria-label="Clear search"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            )}
          </div>

          {/* Active Category Display badge */}
          <div className="flex items-center gap-2 text-xs font-bold text-gray-400 w-full md:w-auto justify-start md:justify-end select-none">
            <SlidersHorizontal className="h-4 w-4" />
            <span>FILTER:</span>
            <span className="bg-red-50 text-red-650 px-3 py-1 rounded-full border border-red-100 font-extrabold uppercase">
              {selectedCategory}
            </span>
            {searchQuery && (
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full font-extrabold">
                SEARCH: "{searchQuery}"
              </span>
            )}
          </div>
        </div>

        {/* Filter chips strip */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none select-none">
          <button
            onClick={() => setSelectedCategory("All")}
            className={`px-5 py-2.5 rounded-2xl text-xs font-extrabold shadow-sm transition-all border duration-200 cursor-pointer flex-shrink-0 ${
              selectedCategory === "All"
                ? "bg-red-600 border-red-600 text-white shadow-md shadow-red-200"
                : "bg-white border-gray-150 hover:border-red-300 text-gray-650 hover:text-gray-900"
            }`}
          >
            All Dishes
          </button>
          
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`px-5 py-2.5 rounded-2xl text-xs font-extrabold shadow-sm transition-all border duration-200 cursor-pointer flex-shrink-0 ${
                  isActive
                    ? "bg-red-600 border-red-600 text-white shadow-md shadow-red-200"
                    : "bg-white border-gray-150 hover:border-red-300 text-gray-650 hover:text-gray-900"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredDishes.map((food) => (
            <FoodCard
              key={food.id}
              id={food.id}
              name={food.name}
              price={food.price}
              description={food.description}
              image={food.image}
              category={food.category}
            />
          ))}
        </div>

        {/* Empty State Banner */}
        {filteredDishes.length === 0 && (
          <div className="bg-white rounded-3xl p-16 text-center border border-gray-100 shadow-xl max-w-xl mx-auto flex flex-col items-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center text-red-500 mb-2">
              <Search className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">No dishes match your choice</h3>
            <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
              We couldn't find any meals matching your current filters or keywords. Try checking spelling or resetting chips.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-6 py-2.5 bg-red-600 text-white text-sm font-bold rounded-xl hover:bg-red-700 transition shadow-md shadow-red-100 cursor-pointer"
            >
              Reset Filters & Search
            </button>
          </div>
        )}

      </div>
    </main>
  );
}
