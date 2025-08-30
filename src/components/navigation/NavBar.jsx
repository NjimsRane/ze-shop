import React from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

function NavBar({ isMenuOpen, toggleMenu }) {
  const items = [
    { id: 1, name: "FEMME", link: "/femmes" },
    { id: 2, name: "HOMME", link: "/hommes" },
    { id: 3, name: "TEEN", link: "/teen" },
    { id: 4, name: "ENFANTS", link: "/enfants" },
    { id: 5, name: "HOME", link: "/" },
  ];

  // Framer Motion variants for the mobile menu
  const menuVariants = {
    open: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: "spring", stiffness: 100, damping: 20 },
        opacity: { duration: 0.3 },
      },
    },
    closed: {
      x: "-100%",
      opacity: 0,
      transition: {
        x: { type: "spring", stiffness: 100, damping: 20 },
        opacity: { duration: 0.3 },
      },
    },
  };

  return (
    <nav className="font-poppins">
      <div className="container mx-auto">
        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 justify-center py-4">
          {items.map((item) => (
            <li key={item.id} className="text-base">
              <NavLink
                to={item.link}
                className={({ isActive }) =>
                  isActive
                    ? "text-[#cbac5f] font-bold"
                    : "text-[#F5E8C7] hover:text-[#d4b874] transition duration-200"
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile/Tablet Menu with Framer Motion */}
        <motion.div
          className="md:hidden fixed top-0 left-0 w-full h-full bg-[#1C2526] text-[#F5E8C7] p-6 z-40"
          initial="closed"
          animate={isMenuOpen ? "open" : "closed"}
          variants={menuVariants}
        >
          {/* Hamburger Menu Button */}
          <motion.button
            className="absolute top-4 left-4 text-[#F5E8C7] hover:text-[#d4b874] focus:outline-none cursor-pointer"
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
                  isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"
                }
              />
            </svg>
          </motion.button>

          <ul className="flex flex-col justify-center items-center space-y-6 mt-16">
            {items.map((item) => (
              <li key={item.id} className="text-lg">
                <NavLink
                  to={item.link}
                  className={({ isActive }) =>
                    isActive
                      ? "text-[#cbac5f] font-bold"
                      : "text-[#F5E8C7] hover:text-[#d4b874] transition duration-200"
                  }
                  onClick={toggleMenu}
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </nav>
  );
}

export default NavBar;
