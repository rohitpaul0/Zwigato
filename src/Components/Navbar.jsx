import React from "react";
import { Bell, ShoppingCart } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
const Navbar = () => {
  const [toggle, setToggle] = React.useState("Home");
  const location = useLocation();
  const isHome = location.pathname === "/";
  const linkColor = isHome ? "text-white" : "text-black";
  const iconColor = isHome ? "white" : "black";

  return (
    <nav className="fixed hidden md:block top-0 left-0 w-full backdrop-blur-sm  py-4 px-8 shadow-md z-50">
      {/* Left: Logo */}
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div className="text-3xl font-bold text-red-700">
          <Link to="/">
            <h1>Zwigato</h1>
          </Link>
        </div>

        {/* Center: Links */}
        <ul className="list-none flex gap-7 ml-4 text-base font-bold">
          <li>
            <Link
              to="/"
              onClick={() => setToggle("Home")}
              className={`${linkColor} ${
                toggle === "Home" ? "text-red-600" : ""
              } hover:text-red-600`}
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/menu"
              onClick={() => setToggle("Menu")}
              className={`${linkColor} ${
                toggle === "Menu" ? "text-red-600" : ""
              } hover:text-red-600`}
            >
              Menu
            </Link>
          </li>

          <li>
            <Link
              to="/about"
              onClick={() => setToggle("About")}
              className={`${linkColor} ${
                toggle === "About" ? "text-red-600" : ""
              } hover:text-red-600`}
            >
              About
            </Link>
          </li>
        </ul>

        {/* Right: Icons + Button */}
        <div className="flex gap-6 items-center text-gray-400">
          <Bell size={24} color={iconColor} />
          <Link to="/cart">
            {" "}
            <ShoppingCart size={24} color={iconColor} />
          </Link>
          <button
            className={`px-3 py-2 border rounded-xl text-sm hover:border-red-600
            ${isHome ? "text-white border-white" : "text-black border-black"}`}
          >
            Sign in
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
