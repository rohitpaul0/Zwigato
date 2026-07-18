import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import CartDrawer from "./Components/CartDrawer";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Menu from "./Pages/Menu";
import Contact from "./Pages/Contact";
import SignIn from "./Pages/SignIn";

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-white text-gray-800">
        {/* Navigation Glass Header */}
        <Navbar />

        {/* Global Slide-in Cart Sidebar */}
        <CartDrawer />

        {/* Core Page Router Content Area */}
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/signin" element={<SignIn />} />
          </Routes>
        </div>

        {/* Brand Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
