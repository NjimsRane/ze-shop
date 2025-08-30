import React, { useState } from "react";
import Logo from "../utilities/Logo";
import NavBar from "../navigation/NavBar";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [cartItems] = useState(0); // Mock cart item count (replace with real data)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleCategorySelect = (category) => {
    setSearchValue(category);
    setIsSearchFocused(false);
  };

  // Framer Motion variants for placeholder animation
  const placeholderVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeInOut" },
    },
  };

  // Framer Motion variants for icon hover
  const iconVariants = {
    hover: { scale: 1.2, transition: { duration: 0.2 } },
  };

  return (
    <header className="bg-gradient-to-r from-[#1C2526] to-[#2D3A3C] p-4 shadow-lg sticky top-0 z-50 font-poppins">
      <div className="container mx-auto">
        {/* Desktop: Single Row with Logo, Search Bar, Cart, Profile */}
        <div className="hidden md:flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Logo />
          </div>

          {/* Search Bar */}
          <div className="flex-grow max-w-lg mx-4 relative">
            <div className="relative shadow-sm rounded-full">
              <motion.input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Vêtements, chaussures, sacs, accessoires"
                className="w-full p-2 rounded-full bg-[#F5E8C7] text-[#1C2526] focus:outline-none focus:ring-4 focus:ring-[#d4b874]/50 border border-[#F5E8C7] transition-all duration-200"
                aria-label="Rechercher vêtements, chaussures, sacs, accessoires"
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                initial="hidden"
                animate="visible"
                variants={placeholderVariants}
              />
              <svg
                className="w-5 h-5 absolute right-3 top-1/2 transform -translate-y-1/2 text-[#1C2526]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              {/* Category Suggestions Dropdown */}
              {isSearchFocused && (
                <motion.div
                  className="absolute top-full left-0 w-full bg-[#F5E8C7] text-[#1C2526] rounded-b-lg shadow-md mt-1 z-10"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <ul className="py-2">
                    {["Vêtements", "Chaussures", "Sacs", "Accessoires"].map(
                      (category) => (
                        <li
                          key={category}
                          className="px-4 py-1 hover:bg-[#d4b874] hover:text-[#1C2526] cursor-pointer"
                          onMouseDown={() => handleCategorySelect(category)}
                          role="option"
                          aria-selected={searchValue === category}
                        >
                          {category}
                        </li>
                      )
                    )}
                  </ul>
                </motion.div>
              )}
            </div>
          </div>

          {/* Cart and Profile */}
          <div className="flex items-center space-x-4">
            <motion.div whileHover="hover" variants={iconVariants}>
              <Link
                to="/cart"
                className="text-[#d4b874] hover:text-[#cbac5f] transition relative"
                aria-label={`Panier avec ${cartItems} articles`}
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
                    d="M16 11V7a4 4 0 00-8 0v4M5 7h14l1 12H4L5 7z"
                  />
                </svg>
                {cartItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#cbac5f] text-[#1C2526] text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItems}
                  </span>
                )}
              </Link>
            </motion.div>
            <motion.div whileHover="hover" variants={iconVariants}>
              <Link
                to="/profile"
                className="text-[#d4b874] hover:text-[#cbac5f] transition"
                aria-label="Profil utilisateur"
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
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Mobile/Tablet: Two Sections */}
        <div className="md:hidden">
          {/* Top Section: Logo (left), Cart and Profile (right) */}
          <div className="flex items-center justify-between">
            <Logo />
            <div className="flex items-center space-x-4">
              <motion.div whileHover="hover" variants={iconVariants}>
                <Link
                  to="/cart"
                  className="text-[#d4b874] hover:text-[#cbac5f] transition relative"
                  aria-label={`Panier avec ${cartItems} articles`}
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
                      d="M16 11V7a4 4 0 00-8 0v4M5 7h14l1 12H4L5 7z"
                    />
                  </svg>
                  {cartItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-[#cbac5f] text-[#1C2526] text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {cartItems}
                    </span>
                  )}
                </Link>
              </motion.div>
              <motion.div whileHover="hover" variants={iconVariants}>
                <Link
                  to="/profile"
                  className="text-[#d4b874] hover:text-[#cbac5f] transition"
                  aria-label="Profil utilisateur"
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
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Bottom Section: Hamburger Menu and Search Bar */}
          <div className="mt-4 flex items-center justify-between">
            <motion.button
              className="text-[#d4b874] hover:text-[#cbac5f] focus:outline-none cursor-pointer transition duration-200"
              onClick={toggleMenu}
              aria-label={
                isMenuOpen
                  ? "Fermer le menu de navigation"
                  : "Ouvrir le menu de navigation"
              }
              aria-expanded={isMenuOpen}
              animate={{ rotate: isMenuOpen ? 90 : 0 }}
              transition={{ duration: 0.3 }}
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
                  d={
                    isMenuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16m-7 6h7"
                  }
                />
              </svg>
            </motion.button>
            <div className="flex-grow max-w-lg mx-4 relative">
              <div className="relative shadow-sm rounded-full">
                <motion.input
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder="Vêtements, chaussures, sacs, accessoires"
                  className="w-full p-2 rounded-full bg-[#F5E8C7] text-[#1C2526] focus:outline-none focus:ring-4 focus:ring-[#d4b874]/50 border border-[#F5E8C7] transition-all duration-200"
                  aria-label="Rechercher vêtements, chaussures,sacs, accessoires"
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() =>
                    setTimeout(() => setIsSearchFocused(false), 200)
                  }
                  initial="hidden"
                  animate="visible"
                  variants={placeholderVariants}
                />
                <svg
                  className="w-5 h-5 absolute right-3 top-1/2 transform -translate-y-1/2 text-[#1C2526]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                {/* Category Suggestions Dropdown */}
                {isSearchFocused && (
                  <motion.div
                    className="absolute top-full left-0 w-full bg-[#F5E8C7] text-[#1C2526] rounded-b-lg shadow-md mt-1 z-10"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ul className="py-2">
                      {["Vêtements", "Chaussures", "Sacs", "Accessoires"].map(
                        (category) => (
                          <li
                            key={category}
                            className="px-4 py-1 hover:bg-[#d4b874] hover:text-[#1C2526] cursor-pointer"
                            onMouseDown={() => handleCategorySelect(category)}
                            role="option"
                            aria-selected={searchValue === category}
                          >
                            {category}
                          </li>
                        )
                      )}
                    </ul>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <NavBar isMenuOpen={isMenuOpen} toggleMenu={toggleMenu} />
      </div>
    </header>
  );
}

export default Header;
