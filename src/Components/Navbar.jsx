import React from "react";
import { Bell, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
const Navbar = () => {
  const [toggle,setToggle]= React.useState("Home")
  console.log(toggle)
  return (
    <nav className="fixed hidden md:block top-0 left-0 w-full backdrop-blur-sm  py-4 px-8 shadow-md z-50">
      {/* Left: Logo */}
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div className="text-3xl font-bold text-red-700">
          <h1>Zwigato</h1>
        </div>

        {/* Center: Links */}
        <ul className="list-none flex gap-7 ml-4 text-base font-bold">
          <li>
            <Link to="/" onClick={()=>setToggle("Home")} className={`text-gray-400 ${toggle==="Home" ? "text-red-600":""} hover:text-red-600`}>
              Home
            </Link>
          </li>
          <li >
            <Link onClick={()=>setToggle("Menu")} to="/menu" className={`text-gray-400 ${toggle==="Menu" ? "text-red-600":""} hover:text-red-600`}>
              Menu
            </Link>
          </li>
          <li>
            <Link to="/about" onClick={()=>setToggle("About")} className={`text-gray-400 ${toggle==="About" ? "text-red-600":""} hover:text-red-600`}>
              About
            </Link>
          </li>
          <li>
            <Link to="#contact" className={`text-gray-400 ${toggle==="Contact" ? "text-red-600":""} hover:text-red-600`}>
              Contact
            </Link>
          </li>
        </ul>

        {/* Right: Icons + Button */}
        <div className="flex gap-6 items-center text-gray-400">
          <Bell size={24} color="white" />
          <ShoppingCart size={24} color="white" />
          <button className="px-3 py-2 border border-gray-400 rounded-xl text-sm hover:border-red-600">
            Sign in
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
