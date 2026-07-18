import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Utensils, Zap } from "lucide-react";
import { HeroImg } from "../assets";

const Hero = () => {
  // If the 15MB local HeroImg takes long to load, we have a fast Unsplash backup to ensure high performance
  const bgImage = HeroImg || "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80";

  return (
    <div className="relative w-full h-[85vh] min-h-[500px] bg-gray-900 overflow-hidden select-none">
      {/* Background Image with elegant gradient overlays */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-10000 ease-out scale-105"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-900/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950/40 via-transparent to-transparent" />

      {/* Hero Inner Box */}
      <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="max-w-2xl space-y-6">
          
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold w-max uppercase tracking-wider animate-pulse">
            <Sparkles className="h-3.5 w-3.5 text-red-500" />
            Satisfy Your Cravings
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white leading-tight">
            Order Your <br />
            <span className="bg-gradient-to-r from-red-500 via-rose-455 to-orange-400 bg-clip-text text-transparent">
              Favorite Dishes
            </span> <br />
            Delivered Warm.
          </h1>

          <p className="text-gray-300 text-sm sm:text-lg max-w-lg leading-relaxed font-medium">
            Explore locally crafted gourmet meals from top-rated restaurants surrounding your neighborhood. Quick order, fast routes, eco-insulated packaging.
          </p>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link to="/menu">
              <button className="px-8 py-4 bg-red-650 hover:bg-red-750 text-white rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-red-500/25 hover:shadow-red-500/35 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer">
                Order Food Now
                <ArrowRight className="h-5 w-5" />
              </button>
            </Link>
            <a href="#popular-menu">
              <button className="px-6 py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-bold border border-white/20 backdrop-blur-sm transition-all hover:bg-white/15 cursor-pointer">
                Explore Menu list
              </button>
            </a>
          </div>

          {/* Quick stats highlights */}
          <div className="grid grid-cols-3 gap-6 pt-10 border-t border-white/10 max-w-md text-white">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-red-400">
                <Utensils className="h-4.5 w-4.5" />
                <span className="text-lg font-black sm:text-2xl">500+</span>
              </div>
              <p className="text-2-xs sm:text-xs text-gray-400 font-bold uppercase tracking-wider">Kitchen Partners</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-red-400">
                <Zap className="h-4.5 w-4.5" />
                <span className="text-lg font-black sm:text-2xl">25 Min</span>
              </div>
              <p className="text-2-xs sm:text-xs text-gray-400 font-bold uppercase tracking-wider">Avg Route Speed</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-red-400">
                <span className="text-lg font-black sm:text-2xl">4.9</span>
              </div>
              <p className="text-2-xs sm:text-xs text-gray-400 font-bold uppercase tracking-wider">Service Trust</p>
            </div>
          </div>

        </div>
      </div>

      {/* Floating Offer Card */}
      <div className="absolute right-8 bottom-8 z-10 hidden lg:block bg-white/95 backdrop-blur-sm border border-gray-150 shadow-2xl rounded-2xl p-4 max-w-xs animate-bounce-short">
        <p className="text-xs text-red-500 font-extrabold uppercase tracking-wide">First Order discount</p>
        <h4 className="text-sm font-bold text-gray-900 mt-1">Get 20% off with coupon:</h4>
        <div className="mt-2.5 bg-gray-950 text-white font-mono text-center text-sm font-bold py-1.5 rounded-lg border border-gray-800 tracking-wider">
          ZWI20
        </div>
      </div>
    </div>
  );
};

export default Hero;
