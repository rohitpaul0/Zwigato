import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Truck, UtensilsCrossed, ChevronRight, Award } from "lucide-react";
import Hero from "../Components/Hero";
import MenuList from "../Components/MenuList";
import FoodCard from "../Components/FoodCard";
import Testimonials from "../Components/Testimonials";
import { foodList } from "../data/foodData";

function Home() {
  const [category, setCategory] = useState("All");

  // Filter food items based on the active category
  // If 'All' is selected, show a curated segment of 8 dishes to avoid cluttering the landing page
  const filteredDishes = foodList.filter(
    (dish) => category === "All" || dish.category === category
  );

  const displayedDishes = category === "All" ? filteredDishes.slice(0, 8) : filteredDishes;

  return (
    <div className="bg-white">
      
      {/* 1. Hero Welcome Section */}
      <Hero />

      {/* 2. Horizontal Categories Strip */}
      <MenuList category={category} setCategory={setCategory} />

      {/* 3. Featured Dishes Grid */}
      <main id="popular-menu" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div className="space-y-2">
            <span className="text-xs font-black uppercase text-red-500 tracking-wider">Top Offerings</span>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-950">
              {category === "All" ? "Popular Dishes Near You" : `Mouthwatering ${category}`}
            </h2>
          </div>
          {category === "All" && (
            <Link 
              to="/menu"
              className="flex items-center gap-1.5 text-sm font-bold text-red-650 hover:text-red-750 transition-colors w-max group"
            >
              View Full Cooking Catalog
              <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {displayedDishes.map((food) => (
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

        {/* Empty Search/Filter State representation */}
        {displayedDishes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-sm">No dishes found in this category.</p>
          </div>
        )}
      </main>

      {/* 4. Value Proposition - "Why Choose Us" */}
      <section className="py-20 bg-gray-50/50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-black uppercase text-red-500 tracking-wider">Our Standards</span>
            <h2 className="text-3xl font-extrabold text-gray-950 sm:text-4xl">What Makes Us Stand Out</h2>
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
              We leverage direct partnerships and green routing algorithms to deliver fresh food cleanly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Value Card 1 */}
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-md flex flex-col items-center text-center space-y-4 group hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center text-red-650 group-hover:scale-105 transition-transform duration-300">
                <Truck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-950">25 Minute Routing</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Smart dispatch allocation connects riders with local kitchens, guaranteeing your meal arrives warm.
              </p>
            </div>

            {/* Value Card 2 */}
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-md flex flex-col items-center text-center space-y-4 group hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center text-red-650 group-hover:scale-105 transition-transform duration-300">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-950">Insulated Quality</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Specialized double-wall thermal boxes preserve cooking moisture and crispness during routing.
              </p>
            </div>

            {/* Value Card 3 */}
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-md flex flex-col items-center text-center space-y-4 group hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center text-red-650 group-hover:scale-105 transition-transform duration-300">
                <UtensilsCrossed className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-950">Chef-Approved Standards</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Dishes are prepared using premium, direct farmer ingredients with rigorous safety controls.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Customer Testimonials */}
      <Testimonials />

      {/* 6. Promotional Call To Action (CTA) Banner */}
      <section className="bg-gray-950 py-16 text-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-3xl z-0" />
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-6">
          <Award className="h-12 w-12 text-red-500 mx-auto animate-pulse" />
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight max-w-2xl mx-auto">
            Ready to order the delicious meal of your dreams?
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
            Order now and claim our exclusive welcome offer. Fresh food from premium kitchens delivered hot.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link to="/menu">
              <button className="px-8 py-3.5 bg-red-600 hover:bg-red-750 text-white rounded-2xl font-bold shadow-lg shadow-red-500/10 transition-all hover:scale-105 active:scale-95 cursor-pointer">
                Order Food Now
              </button>
            </Link>
            <Link to="/contact">
              <button className="px-8 py-3.5 bg-transparent border border-white/20 hover:border-white text-white rounded-2xl font-semibold transition-all hover:bg-white/5 cursor-pointer">
                Contact Sales
              </button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
