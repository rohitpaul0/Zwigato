import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-400 pt-16 pb-8 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-1.5 select-none">
              <span className="text-2xl font-black bg-gradient-to-r from-red-500 to-rose-500 bg-clip-text text-transparent">
                Zwigato
              </span>
              <span className="h-2 w-2 rounded-full bg-red-500"></span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Savor the taste of fresh, local delicacies made by passionate chefs and delivered piping hot straight to your doorstep.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-gray-900 hover:bg-red-650 hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-gray-900 hover:bg-red-650 hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-gray-900 hover:bg-red-650 hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-red-500 transition-colors">
                  Home Page
                </Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-red-500 transition-colors">
                  Our Menu
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-red-500 transition-colors">
                  About Story
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-red-500 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                <span>128 Foodie Boulevard, Gourmet District, NY 10001</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4.5 w-4.5 text-red-500 flex-shrink-0" />
                <span>+1 (800) 555-ZWIG</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4.5 w-4.5 text-red-500 flex-shrink-0" />
                <span>hello@zwigato-eats.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Opening Hours */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">Operating Hours</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Clock className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-300">Monday - Friday</p>
                  <p className="text-xs text-gray-500">10:00 AM - 11:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-300">Saturday - Sunday</p>
                  <p className="text-xs text-gray-500">09:00 AM - 12:00 AM</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-8 border-t border-gray-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <p>© {new Date().getFullYear()} Zwigato Eats. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-red-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-red-500 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
