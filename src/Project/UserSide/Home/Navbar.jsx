import React from "react";
import {
  FaSearch,
  FaUser,
  FaShoppingBag,
  FaHome,
  FaStore,
  FaInfoCircle,
  FaBookOpen,
  FaPhone,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-8 py-4 shadow-sm border-b bg-white sticky top-0 z-50">
      <div className="flex flex-col leading-tight">
        <h1 className="text-xl font-bold tracking-wide">VESTURE</h1>
        <span className="text-sm text-gray-500 tracking-wide -mt-1">
          ONLINE STORE
        </span>
      </div>

      <ul className="flex items-center space-x-6 text-sm font-medium text-gray-700">
        <li className="flex items-center space-x-1 border-b-2 border-black pb-1 cursor-pointer">
          <FaHome className="text-base" />
          <span>Home</span>
        </li>
        <li className="flex items-center space-x-1 hover:text-black hover:border-b pb-1 cursor-pointer">
          <FaStore className="text-base" />
          <span>Shop</span>
        </li>
        <li className="flex items-center space-x-1 hover:text-black hover:border-b pb-1 cursor-pointer">
          <FaInfoCircle className="text-base" />
          <span>About</span>
        </li>
        <li className="flex items-center space-x-1 hover:text-black hover:border-b pb-1 cursor-pointer">
          <FaBookOpen className="text-base" />
          <span>Blog</span>
        </li>
        <li className="flex items-center space-x-1 hover:text-black hover:border-b pb-1 cursor-pointer">
          <FaPhone className="text-base" />
          <span>Contact</span>
        </li>
      </ul>

     
      <div className="flex items-center space-x-6 text-sm text-gray-600">
        <FaSearch className="cursor-pointer text-lg" />
        <Link to={"/loginpage"}  >
          <FaUser className="cursor-pointer text-lg" />
        </Link>
        <FaShoppingBag className="cursor-pointer text-lg" />
      </div>
    </nav>
  );
}

export default Navbar;
