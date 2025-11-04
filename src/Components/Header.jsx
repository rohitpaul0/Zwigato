import React from "react";
import { HeroImg } from "../assets/index";
function Home() {
  return (
    <div
      style={{ backgroundImage: `url(${HeroImg})` }}
      className="relative w-full h-screen overflow-hidden bg-cover bg-center"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/60"></div>

      <div className="relative z-10 flex flex-col justify-center h-full px-6 md:px-20 text-white ml-2">
        <h1 className="text-5xl md:text-7xl font-extrabold leading-22 drop-shadow-lg">
          Order Your <br />
          <span className="text-red-500">Favorite Food</span> <br /> Now!
        </h1>

        <p className="mt-2 text-lg md:text-xl text-gray-200 max-w-2xl leading-relaxed">
          Fresh, fast, and delivered right to your door. Explore top restaurants
          around you and satisfy your cravings anytime.
        </p>

        <div className="mt-8 flex gap-4">
          <button className="px-8 py-3 bg-red-500 hover:bg-red-600 text-white text-lg font-semibold rounded-full shadow-md transition-all duration-300">
            Order Now
          </button>
          <button className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white text-lg font-semibold rounded-full border border-white/40 backdrop-blur-sm transition-all duration-300">
            Explore Menu
          </button>
        </div>
      </div>

      {/* Gradient edge at bottom */}
      <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-black/70 to-transparent"></div>
    </div>
  );
}

export default Home;
