import React from "react";
import { Link } from "react-router-dom";
import Logo from "../utilities/Logo";
import NavBar from "../navigation/NavBar";

function Header() {
  return (
    <header className="bg-[#1C2526] p-4 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <Logo />

        {/* User Actions (e.g., Cart, Profile) - Optional */}
        {/* <div className="flex space-x-4">
          <Link
            to="/cart"
            className="text-[#F5E8C7] hover:text-[#FFD700] transition"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <span className="sr-only">Cart</span>
          </Link>
          <Link
            to="/profile"
            className="text-[#F5E8C7] hover:text-[#FFD700] transition"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="sr-only">Profile</span>
          </Link>
        </div> */}
        <NavBar />
      </div>
    </header>
  );
}

export default Header;
