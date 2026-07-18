import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Menu, X, User } from "lucide-react";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { getCartCount, setIsCartOpen } = useCart();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const totalItems = getCartCount();

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 z-40 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center gap-1.5 group select-none">
              <span className="text-2xl font-black bg-gradient-to-r from-red-600 to-rose-500 bg-clip-text text-transparent transform group-hover:scale-105 transition-transform duration-300">
                Zwigato
              </span>
              <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse mt-3"></span>
            </Link>
          </div>

          {/* Center Links - Desktop Only */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-semibold transition-all duration-200 relative py-1 hover:text-red-600 ${
                    isActive ? "text-red-600" : "text-gray-600"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-600 rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-gray-700 hover:text-red-600 rounded-full hover:bg-gray-50 transition-all cursor-pointer group"
              aria-label="Open cart"
            >
              <ShoppingCart className="h-6 w-6 transition-transform group-hover:scale-110" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-5 w-5 bg-red-600 text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white animate-bounce-short">
                  {totalItems}
                </span>
              )}
            </button>

            {/* User Account / Sign In - Desktop Only */}
            <div className="hidden md:block">
              <Link to="/signin">
                <button className="px-5 py-2 rounded-xl text-sm font-bold text-gray-700 border border-gray-200 hover:border-red-500 hover:text-red-600 flex items-center gap-2 transition-all cursor-pointer">
                  <User className="h-4.5 w-4.5" />
                  Sign In
                </button>
              </Link>
            </div>

            {/* Hamburger Toggle - Mobile Only */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-b border-gray-100 bg-white/95 backdrop-blur-md px-4 py-4 space-y-3 transition-all duration-300">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={handleLinkClick}
                  className={`block px-4 py-2.5 rounded-xl text-base font-bold transition-all ${
                    isActive
                      ? "bg-red-50 text-red-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-2 border-t border-gray-100">
              <Link to="/signin" onClick={handleLinkClick}>
                <button className="w-full py-3 bg-red-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-red-700 shadow-md shadow-red-500/10 cursor-pointer">
                  <User className="h-4.5 w-4.5" />
                  Sign In
                </button>
              </Link>
            </div>
          </div>
        )}
      </nav>
      {/* Spacer to shift page contents below fixed navbar */}
      <div className="h-18" />
    </>
  );
};

export default Navbar;
