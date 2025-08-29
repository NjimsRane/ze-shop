import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#1C2526] p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        {/* Hamburger Icon for Mobile */}
        <div className="sm:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-[#FFD700] focus:outline-none cursor-pointer"
            aria-label="Toggle menu"
          >
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
              />
            </svg>
          </button>
        </div>

        {/* Full Nav for Desktop */}
        <div className="hidden sm:flex space-x-6">
          <Link
            to="/"
            className="text-[#F5E8C7] hover:text-[#D2691E] transition"
          >
            Accueil
          </Link>
          <Link
            to="/products"
            className="text-[#F5E8C7] hover:text-[#D2691E] transition"
          >
            Produits
          </Link>
          <Link
            to="/cart"
            className="text-[#F5E8C7] hover:text-[#D2691E] transition"
          >
            Panier
          </Link>
          <Link
            to="/profile"
            className="text-[#F5E8C7] hover:text-[#D2691E] transition"
          >
            Profil
          </Link>
        </div>

        {/* Mobile Menu */}
        <div
          className={`${
            isOpen ? "translate-x-0" : "-translate-x-full"
          } sm:hidden fixed top-0 left-0 w-full h-1/2 bg-[#1C2526] text-[#F5E8C7] p-6 transform transition-transform duration-300 ease-in-out z-40`}
        >
          <button
            onClick={() => setIsOpen(false)}
            className="text-[#FFD700] mb-6 focus:outline-none cursor-pointer"
            aria-label="Close menu"
          >
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
          <nav className="flex flex-col justify-center items-center space-y-4">
            <Link
              to="/"
              className="text-[#FFD700] hover:text-terracotta-clay transition"
              onClick={() => setIsOpen(false)}
            >
              Accueil
            </Link>
            <Link
              to="/products"
              className="text-[#FFD700] hover:text-terracotta-clay transition"
              onClick={() => setIsOpen(false)}
            >
              Produits
            </Link>
            <Link
              to="/cart"
              className="text-[#FFD700] hover:text-terracotta-clay transition"
              onClick={() => setIsOpen(false)}
            >
              Panier
            </Link>
            <Link
              to="/profile"
              className="text-[#FFD700] hover:text-terracotta-clay transition"
              onClick={() => setIsOpen(false)}
            >
              Profil
            </Link>
          </nav>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
